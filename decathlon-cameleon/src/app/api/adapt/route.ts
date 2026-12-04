import { generateText, Output } from "ai";
import { z } from "zod";
import { getProduct } from "@/lib/product";
import { DEMO_REVIEWS } from "@/data/extras";
import { LEVEL_LABEL, productContext, ruleBasedAdaptation, ruleBasedReviewOrder } from "@/lib/adapt";
import type { UserLevel } from "@/lib/types";

const Body = z.object({
  slug: z.string(),
  level: z.enum(["debutant", "intermediaire", "expert"]),
  goal: z.string().max(200).default(""),
});

const AdaptSchema = z.object({
  headline: z.string().describe("Titre court adapté au niveau"),
  pitch: z.string().describe("2 phrases max, ton adapté au niveau"),
  keyPoints: z.array(z.object({ title: z.string(), text: z.string() })).min(3).max(6),
  watchOut: z.array(z.string()).max(3).describe("Points de vigilance honnêtes"),
  glossary: z.array(z.object({ term: z.string(), definition: z.string() })).max(5),
  reviewOrder: z.array(z.string()).describe("Identifiants d'avis, du plus pertinent au moins pertinent pour ce profil"),
  reviewInsight: z.string().describe("Une phrase qui résume ce que disent les avis pour ce profil"),
});

const MODEL = process.env.AI_MODEL ?? "anthropic/claude-haiku-5-5";

export async function POST(req: Request) {
  const parsed = Body.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return Response.json({ error: "Requête invalide" }, { status: 400 });
  const { slug, level, goal } = parsed.data;

  const product = getProduct(slug);
  if (!product) return Response.json({ error: "Produit inconnu" }, { status: 404 });
  const reviews = DEMO_REVIEWS[slug] ?? [];

  const fallback = () =>
    Response.json({
      ...ruleBasedAdaptation(product, level as UserLevel, goal),
      reviewOrder: ruleBasedReviewOrder(reviews, level as UserLevel, goal),
      reviewInsight: "",
    });

  // On Vercel the gateway authenticates with the per-request OIDC token; locally it needs a key.
  if (!process.env.AI_GATEWAY_API_KEY && !process.env.VERCEL_OIDC_TOKEN && !process.env.VERCEL) return fallback();

  try {
    const { output } = await generateText({
      model: MODEL,
      abortSignal: AbortSignal.timeout(20_000),
      output: Output.object({ schema: AdaptSchema }),
      system: [
        "Tu es un vendeur-conseil Decathlon passionné. Tu réécris une fiche produit pour UN client précis.",
        "Règles : n'invente AUCUNE caractéristique absente des données ; français ; phrases courtes.",
        "Débutant : zéro jargon, bénéfices concrets, rassurer, expliquer les termes dans le glossaire.",
        "Pratiquant régulier : bénéfices + quelques chiffres utiles pour progresser.",
        "Expert : chiffres précis, cotes, références de composants, limites du produit ; pas de glossaire.",
        "Relie chaque point à l'objectif du client s'il en donne un.",
      ].join("\n"),
      prompt: JSON.stringify({
        niveauClient: LEVEL_LABEL[level as UserLevel],
        objectifClient: goal || "non précisé",
        produit: productContext(product),
        avis: reviews.map((r) => ({ id: r.id, profil: r.profile, note: r.rating, titre: r.title, texte: r.body })),
      }),
    });
    return Response.json({ ...output, source: "ia" });
  } catch (err) {
    console.error("[adapt] LLM failed, using rules", err);
    return fallback();
  }
}
