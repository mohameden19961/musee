import { generateText, Output, type LanguageModel } from "ai";
import { anthropic } from "@ai-sdk/anthropic";
import { google } from "@ai-sdk/google";
import { z } from "zod";
import { ARTIFACTS } from "@/data/artifacts";
import { getOrigin, ORIGINS } from "@/lib/constants";
import { localRoundText, type PlayerProfile, type RoundSpec } from "@/lib/croupier/engine";

/**
 * POST /api/croupier — the AI voice of the 2046 Croupier.
 *
 * The engine (src/lib/croupier/engine.ts) has already decided, in the browser,
 * which exhibit is played, which fact is claimed and whether it is a bluff.
 * This route only asks the language model (Gemini or Claude, see pickModel) to:
 *  - phrase the claim like a casino croupier, without changing the stated value;
 *  - for "fact" rounds (expert level), subtly alter one detail when bluffing;
 *  - explain the truth and the clue that could expose the bluff;
 *  - comment on the player's style (credulous, skeptical…) to teach critical thinking.
 * Exhibit texts are read from the museum's data on the server: the browser only
 * sends a slug, so no free text from the visitor ever reaches the prompt.
 * Any failure returns 503 and the browser falls back to the local croupier.
 */

/**
 * Optional language model for the croupier's voice, first match wins:
 * 1. GOOGLE_GENERATIVE_AI_API_KEY → Google Gemini (GEMINI_MODEL overrides the id);
 * 2. ANTHROPIC_API_KEY → Claude Haiku 5.5, Anthropic API;
 * 3. AI_GATEWAY_API_KEY → Claude Haiku 5.5 through the Vercel AI Gateway.
 * With none of them, the route answers 503 (ai_not_configured) at once and the
 * browser keeps the local algorithmic croupier for the whole session.
 */
function pickModel(): { model: LanguageModel; name: string } | null {
  if (process.env.GOOGLE_GENERATIVE_AI_API_KEY) {
    const id = process.env.GEMINI_MODEL ?? "gemini-3.5-flash-lite";
    return { model: google(id), name: `Google ${id}` };
  }
  if (process.env.ANTHROPIC_API_KEY) {
    return { model: anthropic("claude-haiku-5-5"), name: "Claude Haiku 5.5" };
  }
  if (process.env.AI_GATEWAY_API_KEY) {
    return { model: "anthropic/claude-haiku-5.5", name: "Claude Haiku 5.5" };
  }
  return null;
}

const languageModel = pickModel();

const ORIGIN_SLUGS = ORIGINS.map((o) => o.slug) as [string, ...string[]];

const requestSchema = z.object({
  locale: z.enum(["fr", "en"]),
  spec: z.object({
    slug: z.string().max(80),
    kind: z.enum(["year", "origin", "classification", "fact"]),
    bluff: z.boolean(),
    difficulty: z.union([z.literal(1), z.literal(2), z.literal(3)]),
    shownValue: z.union([
      z.number().int().min(2006).max(2046),
      z.enum(ORIGIN_SLUGS),
      z.enum(["historical", "fictional"]),
      z.null(),
    ]),
  }),
  profile: z.object({
    rounds: z.number().int().min(0).max(10_000),
    accuracy: z.number().min(0).max(1),
    credulity: z.number().min(0).max(1),
    style: z.enum(["credulous", "skeptical", "balanced", "newcomer"]),
    streak: z.number().int().min(0).max(10_000),
    calibration: z.number().min(0).max(1).nullable(),
  }),
});

const outputSchema = z.object({
  claim: z.string().min(10).max(320),
  explanation: z.string().min(10).max(420),
  tell: z.string().min(10).max(260),
  croupierLine: z.string().min(5).max(200),
});

const SYSTEM = `You are « le Croupier 2046 », the host of a card table inside HUMANITY 2046, an accessible digital museum of human achievements (2006–2046) made for La Nuit de l'Info.
Rule of the museum: 2006–2026 exhibits are real and documented; 2027–2046 exhibits are imagined and always labelled « ✦ FUTUR IMAGINÉ ».
The game: you make one claim about an exhibit; the visitor decides whether it is TRUE or a BLUFF and bets memory chips (never real money).
The goal is educational: help visitors practise critical thinking and calibrate their confidence.
Style: elegant, playful casino croupier, warm and never mocking. Short sentences, plain vocabulary (B1 level), no emoji, no markdown.
Never reveal in the claim whether it is true or a bluff. Use only the exhibit facts you are given; never invent statistics or real people.`;

export async function POST(request: Request) {
  if (!languageModel) return Response.json({ error: "ai_not_configured" }, { status: 503 });
  const { model, name: MODEL_NAME } = languageModel;

  let body: z.infer<typeof requestSchema>;
  try {
    body = requestSchema.parse(await request.json());
  } catch {
    return Response.json({ error: "invalid_request" }, { status: 400 });
  }

  const { locale, profile } = body;
  const spec = body.spec as RoundSpec;
  const artifact = ARTIFACTS.find((a) => a.slug === spec.slug);
  if (!artifact) return Response.json({ error: "unknown_exhibit" }, { status: 400 });

  // The local wording is both the AI's starting point and the safety net.
  const local = localRoundText(spec, profile as PlayerProfile, locale);
  const language = locale === "fr" ? "French" : "English";

  const facts = [
    `Name: ${artifact.name[locale]}`,
    `Year: ${artifact.yearDisplay?.[locale] ?? artifact.year}`,
    `Type: ${artifact.type === "historical" ? "real, documented" : "imagined future"}`,
    `Origin family: ${getOrigin(artifact.origin).label[locale]}`,
    `Context: ${artifact.context[locale]}`,
    `Innovation: ${artifact.innovation[locale]}`,
    `Impact: ${artifact.impact[locale]}`,
  ].join("\n");

  const task =
    spec.kind === "fact"
      ? spec.bluff
        ? `Write a claim that paraphrases the Innovation or Impact BUT subtly alters exactly ONE concrete detail so that it becomes false while staying plausible (difficulty ${spec.difficulty}/3). The explanation must state the true detail; the tell must name what was altered.`
        : `Write a claim that faithfully paraphrases one concrete detail of the Innovation or Impact, without adding anything. The explanation confirms it; the tell says nothing was altered.`
      : `Rephrase this claim in your croupier voice: «${local.claim}». Keep EXACTLY the value it states (year, origin family or real/imagined), even if it contradicts the facts above — never correct it. Base explanation (rephrase, keep facts): «${local.explanation}». Base tell (rephrase, keep facts): «${local.tell}».`;

  const player = `Player style: ${profile.style}; answered « true » in ${Math.round(profile.credulity * 100)}% of recent rounds; accuracy ${Math.round(profile.accuracy * 100)}% over ${profile.rounds} rounds; current streak ${profile.streak}${profile.calibration === null ? "" : `; Brier calibration ${profile.calibration.toFixed(2)} (0 = perfect)`}.
croupierLine: one sentence addressed to the player that reacts to this style (e.g. warn a credulous player, reassure a skeptical one), without hinting at this round's answer.`;

  try {
    const { output } = await generateText({
      model,
      system: SYSTEM,
      prompt: `Write in ${language}.\n\nExhibit facts:\n${facts}\n\nTask: ${task}\n\n${player}`,
      output: Output.object({ schema: outputSchema }),
      temperature: 0.7,
      maxOutputTokens: 600,
      abortSignal: AbortSignal.timeout(9000),
    });

    // Guard the ground truth: a year claim must still state the engine's year.
    if (spec.kind === "year" && !output.claim.includes(String(spec.shownValue))) {
      return Response.json({ ...output, claim: local.claim, source: "ai", model: MODEL_NAME });
    }
    return Response.json({ ...output, source: "ai", model: MODEL_NAME });
  } catch (error) {
    console.error("[croupier] AI unavailable, browser will use the local croupier:", error);
    return Response.json({ error: "ai_unavailable" }, { status: 503 });
  }
}
