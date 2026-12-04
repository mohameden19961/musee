import { generateText, Output } from "ai";
import { z } from "zod";
import { getProduct, listSlugs } from "@/lib/product";
import { productContext } from "@/lib/adapt";
import { ruleBasedRecommend } from "@/lib/compare";

const Body = z.object({ need: z.string().min(3).max(400) });

const MODEL = process.env.AI_MODEL ?? "anthropic/claude-haiku-5-5";

export async function POST(req: Request) {
  const parsed = Body.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return Response.json({ error: "Décrivez votre besoin (3 caractères min.)" }, { status: 400 });
  const { need } = parsed.data;

  const products = listSlugs().map((s) => getProduct(s)!);
  const slugs = products.map((p) => p.slug) as [string, ...string[]];
  const fallback = () => Response.json(ruleBasedRecommend(products, need));

  // On Vercel the gateway authenticates with the per-request OIDC token; locally it needs a key.
  if (!process.env.AI_GATEWAY_API_KEY && !process.env.VERCEL_OIDC_TOKEN && !process.env.VERCEL) return fallback();

  try {
    const { output } = await generateText({
      model: MODEL,
      abortSignal: AbortSignal.timeout(20_000),
      output: Output.object({
        schema: z.object({
          recommended: z.enum(slugs).nullable().describe("slug du produit adapté, ou null si aucun ne convient"),
          verdict: z.string().describe("1 à 2 phrases, tutoiement interdit"),
          reasons: z.array(z.string()).max(4).describe("Raisons tirées des données produit"),
          highlights: z.array(z.string()).max(4).describe("Critères du comparatif les plus importants pour ce besoin"),
        }),
      }),
      system: [
        "Tu es un conseiller Decathlon. Tu compares les produits fournis et recommandes celui qui répond au besoin du sportif.",
        "N'invente aucune caractéristique. Si aucun produit ne convient, recommended = null et explique quoi chercher.",
        "Les produits peuvent être complémentaires (ex. chaussettes pour une autre pratique) : dis-le si c'est utile.",
      ].join("\n"),
      prompt: JSON.stringify({ besoin: need, produits: products.map((p) => ({ slug: p.slug, ...productContext(p) })) }),
    });
    return Response.json({ ...output, source: "ia" });
  } catch (err) {
    console.error("[recommend] LLM failed, using rules", err);
    return fallback();
  }
}
