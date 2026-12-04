/**
 * Game engine of « Le Bluff du Croupier 2046 ».
 *
 * Pure functions only (no React, no storage, no network) so that the same rules
 * run in the browser and in the API route, and stay easy to read and test.
 *
 * One round:
 * 1. the croupier picks an exhibit (Thompson sampling, see probability.ts);
 * 2. it decides — heads or tails — whether its claim about that exhibit is true
 *    or a bluff, and builds the claim from the museum's own data (year, origin,
 *    real vs imagined). The ground truth therefore never depends on the AI;
 *    the AI only phrases the claim, explains it and reads the player's style;
 * 3. the visitor answers « Vrai » or « Bluff » and stakes 1–3 memory chips
 *    to say how sure they are.
 */

import { ARTIFACTS } from "@/data/artifacts";
import { CATEGORIES, getOrigin, ORIGINS } from "@/lib/constants";
import type { Artifact, BilingualText, CategorySlug, InnovationOrigin, Locale } from "@/types/museum";
import {
  betaMean,
  brier,
  pickWeakestArm,
  PRIOR,
  STAKE_CONFIDENCE,
  updateBeta,
  type BetaCounts,
  type Random,
} from "@/lib/croupier/probability";

export const FIRST_IMAGINED_YEAR = 2027;
export const MIN_YEAR = 2006;
export const MAX_YEAR = 2046;

export const STARTING_CHIPS = 10;
/** Chips lent by the house when the visitor runs out (no real money, ever). */
export const HOUSE_CREDIT = 5;
export const JACKPOT_STREAK = 3;
export const JACKPOT_BONUS = 5;

export type ClaimKind = "year" | "origin" | "classification" | "fact";
export type Difficulty = 1 | 2 | 3;
export type Stake = 1 | 2 | 3;
export type Answer = "truth" | "bluff";

/** What the croupier asserts, decided by the engine before any AI call. */
export type RoundSpec = {
  slug: string;
  kind: ClaimKind;
  bluff: boolean;
  difficulty: Difficulty;
  /** Value stated in the claim (year, origin slug or type); null for "fact". */
  shownValue: string | number | null;
};

/** How the round is presented to the visitor. */
export type RoundText = {
  claim: string;
  /** Revealed after the answer: the true fact. */
  explanation: string;
  /** Revealed after the answer: the clue that could expose the bluff. */
  tell: string;
  /** The croupier's personal remark, adapted to the player's style. */
  croupierLine: string;
  /** Who wrote it: Claude through the AI Gateway, or the local rules. */
  source: "ai" | "local";
  /** Name of the language model, when source is "ai". */
  model?: string;
};

export type PlayRecord = {
  slug: string;
  category: CategorySlug;
  kind: ClaimKind;
  bluff: boolean;
  answer: Answer;
  stake: Stake;
  correct: boolean;
  at: number;
};

export type PlayerProfile = {
  rounds: number;
  accuracy: number;
  /** Share of « Vrai » answers over recent rounds (0.5 = balanced). */
  credulity: number;
  style: "credulous" | "skeptical" | "balanced" | "newcomer";
  streak: number;
  /** Mean Brier score of recent answers (lower = better calibrated). */
  calibration: number | null;
};

export type GameState = {
  chips: number;
  arms: Record<CategorySlug, BetaCounts>;
  history: PlayRecord[];
  streak: number;
  bestStreak: number;
  jackpots: number;
  credits: number;
};

const HISTORY_LIMIT = 60;
const RECENT_WINDOW = 10;

export const CATEGORY_SLUGS = CATEGORIES.map((c) => c.slug);

export function initialState(): GameState {
  return {
    chips: STARTING_CHIPS,
    arms: Object.fromEntries(CATEGORY_SLUGS.map((c) => [c, PRIOR])) as Record<
      CategorySlug,
      BetaCounts
    >,
    history: [],
    streak: 0,
    bestStreak: 0,
    jackpots: 0,
    credits: 0,
  };
}

/* ───────────────────────── Player model ───────────────────────── */

export function profileOf(state: GameState): PlayerProfile {
  const recent = state.history.slice(-RECENT_WINDOW);
  const rounds = state.history.length;
  const accuracy = rounds ? state.history.filter((h) => h.correct).length / rounds : 0;
  const credulity = recent.length
    ? recent.filter((h) => h.answer === "truth").length / recent.length
    : 0.5;
  const calibration = recent.length
    ? recent.reduce((sum, h) => sum + brier(STAKE_CONFIDENCE[h.stake], h.correct), 0) /
      recent.length
    : null;

  let style: PlayerProfile["style"] = "balanced";
  if (recent.length < 4) style = "newcomer";
  else if (credulity >= 0.75) style = "credulous";
  else if (credulity <= 0.25) style = "skeptical";

  return { rounds, accuracy, credulity, style, streak: state.streak, calibration };
}

/** Difficulty follows the visitor: obvious bluffs first, subtle ones for experts. */
export function difficultyFor(state: GameState): Difficulty {
  const recent = state.history.slice(-RECENT_WINDOW);
  if (recent.length < 3) return 1;
  const rate = recent.filter((h) => h.correct).length / recent.length;
  if (rate >= 0.8) return 3;
  if (rate >= 0.55) return 2;
  return 1;
}

/* ───────────────────────── Dealing ───────────────────────── */

function pick<T>(items: readonly T[], random: Random): T {
  return items[Math.floor(random() * items.length)];
}

/**
 * Chooses the next exhibit: Thompson sampling picks the theme, then imagined
 * exhibits whose memory is still fading are favoured, because winning on them
 * revives their picture across the whole museum.
 */
export function pickArtifact(
  state: GameState,
  revived: string[],
  random: Random = Math.random
): Artifact {
  const category = pickWeakestArm(state.arms, random);
  const recentSlugs = new Set(state.history.slice(-6).map((h) => h.slug));
  const inTheme = ARTIFACTS.filter((a) => a.category === category);
  const fresh = inTheme.filter((a) => !recentSlugs.has(a.slug));
  const pool = fresh.length ? fresh : inTheme;
  const weighted = pool.flatMap((a) =>
    a.type === "fictional" && !revived.includes(a.slug) ? [a, a] : [a]
  );
  return pick(weighted.length ? weighted : ARTIFACTS, random);
}

const KINDS_BY_DIFFICULTY: Record<Difficulty, ClaimKind[]> = {
  1: ["classification", "year"],
  2: ["year", "origin", "classification"],
  3: ["origin", "year", "fact"],
};

function falseYear(artifact: Artifact, difficulty: Difficulty, random: Random): number {
  const real = artifact.year;
  const clamp = (y: number) => Math.min(MAX_YEAR, Math.max(MIN_YEAR, y));
  let candidate = real;
  for (let attempt = 0; attempt < 20 && candidate === real; attempt++) {
    if (difficulty === 1) {
      // Cross the 2026/2027 border: the museum's labels give it away.
      candidate =
        artifact.type === "historical"
          ? FIRST_IMAGINED_YEAR + 2 + Math.floor(random() * 18)
          : MIN_YEAR + Math.floor(random() * 18);
    } else {
      const spread = difficulty === 2 ? 8 : 3;
      const offset = 1 + Math.floor(random() * spread);
      candidate = clamp(real + (random() < 0.5 ? -offset : offset));
      // At level 3, stay on the same side of the border so labels don't help.
      if (difficulty === 3 && (candidate >= FIRST_IMAGINED_YEAR) !== (real >= FIRST_IMAGINED_YEAR)) {
        candidate = real;
      }
    }
  }
  return candidate === real ? clamp(real + (real < MAX_YEAR ? 1 : -1)) : candidate;
}

function falseOrigin(origin: InnovationOrigin, random: Random): InnovationOrigin {
  return pick(
    ORIGINS.map((o) => o.slug).filter((o) => o !== origin),
    random
  );
}

/**
 * Builds the round: kind of claim, truth or bluff (fair coin), and the value
 * the croupier will state. `allowFact` is true only when the AI is reachable,
 * since only a language model can alter a free-text fact convincingly.
 */
export function dealRound(
  artifact: Artifact,
  difficulty: Difficulty,
  allowFact: boolean,
  random: Random = Math.random
): RoundSpec {
  const kinds = KINDS_BY_DIFFICULTY[difficulty].filter((k) => allowFact || k !== "fact");
  const kind = pick(kinds, random);
  const bluff = random() < 0.5;

  let shownValue: RoundSpec["shownValue"] = null;
  if (kind === "year") shownValue = bluff ? falseYear(artifact, difficulty, random) : artifact.year;
  if (kind === "origin") shownValue = bluff ? falseOrigin(artifact.origin, random) : artifact.origin;
  if (kind === "classification") {
    const other = artifact.type === "historical" ? "fictional" : "historical";
    shownValue = bluff ? other : artifact.type;
  }
  return { slug: artifact.slug, kind, bluff, difficulty, shownValue };
}

/* ───────────────────────── Wording (local croupier) ───────────────────────── */

const TYPE_TEXT: Record<"historical" | "fictional", BilingualText> = {
  historical: {
    fr: "une réalisation réelle, documentée avant 2027",
    en: "a real achievement, documented before 2027",
  },
  fictional: {
    fr: "une invention imaginée, venue de l’après-2026",
    en: "an imagined invention from after 2026",
  },
};

function yearText(artifact: Artifact, locale: Locale): string {
  return artifact.yearDisplay?.[locale] ?? String(artifact.year);
}

/** States a fact in plain words — used for claims and for explanations. */
function statement(artifact: Artifact, kind: ClaimKind, value: RoundSpec["shownValue"], locale: Locale) {
  const name = artifact.name[locale];
  const fr = locale === "fr";
  switch (kind) {
    case "year":
      return fr ? `« ${name} » date de ${value}.` : `“${name}” dates from ${value}.`;
    case "origin": {
      const label = getOrigin(value as InnovationOrigin).label[locale];
      return fr
        ? `« ${name} » est l’œuvre de la famille « ${label} ».`
        : `“${name}” comes from the “${label}” family of achievers.`;
    }
    case "classification":
      return fr
        ? `« ${name} » est ${TYPE_TEXT[value as "historical" | "fictional"].fr}.`
        : `“${name}” is ${TYPE_TEXT[value as "historical" | "fictional"].en}.`;
    case "fact":
      return artifact.innovation[locale];
  }
}

function tellFor(artifact: Artifact, spec: RoundSpec, locale: Locale): string {
  const fr = locale === "fr";
  if (!spec.bluff) {
    return fr
      ? "Aucun piège : tout concordait avec le cartel de l’objet."
      : "No trap: everything matched the exhibit’s label.";
  }
  switch (spec.kind) {
    case "year": {
      const crosses =
        (Number(spec.shownValue) >= FIRST_IMAGINED_YEAR) !== (artifact.year >= FIRST_IMAGINED_YEAR);
      if (crosses) {
        return fr
          ? "La frontière 2026/2027 : un objet de l’autre côté de la ligne ne peut pas avoir cette date."
          : "The 2026/2027 border: an exhibit from the other side of the line cannot have this date.";
      }
      return fr
        ? "Le contexte de l’objet (son époque, ses voisins dans la salle) trahissait la date."
        : "The exhibit’s context (its era, its neighbours in the room) gave the date away.";
    }
    case "origin":
      return fr
        ? `Le cartel raconte une histoire de « ${getOrigin(artifact.origin).label.fr} », pas de « ${getOrigin(spec.shownValue as InnovationOrigin).label.fr} ».`
        : `The label tells a story of “${getOrigin(artifact.origin).label.en}”, not “${getOrigin(spec.shownValue as InnovationOrigin).label.en}”.`;
    case "classification":
      return fr
        ? "Le badge du musée ne ment jamais : HISTORIQUE avant 2027, ✦ FUTUR IMAGINÉ après."
        : "The museum badge never lies: HISTORICAL before 2027, ✦ IMAGINED FUTURE after.";
    case "fact":
      return fr
        ? "Un détail de l’innovation avait été modifié."
        : "One detail of the innovation had been altered.";
  }
}

const LINES: Record<PlayerProfile["style"], BilingualText[]> = {
  newcomer: [
    { fr: "Bienvenue à ma table. Ici, on mise des souvenirs, jamais de l’argent.", en: "Welcome to my table. Here we bet memories, never money." },
    { fr: "Faites vos jeux : je dis parfois la vérité… parfois.", en: "Place your bets: I sometimes tell the truth… sometimes." },
  ],
  credulous: [
    { fr: "Vous me croyez presque toujours. Un croupier adore ce genre de joueur…", en: "You almost always believe me. A croupier loves that kind of player…" },
    { fr: "Attention : une affirmation bien dite n’est pas une affirmation vraie.", en: "Careful: a well-told claim is not a true claim." },
  ],
  skeptical: [
    { fr: "Vous voyez des bluffs partout. Parfois, je dis simplement la vérité.", en: "You see bluffs everywhere. Sometimes I simply tell the truth." },
    { fr: "Douter, c’est bien. Vérifier, c’est mieux.", en: "Doubting is good. Checking is better." },
  ],
  balanced: [
    { fr: "Joueur équilibré… je vais devoir être plus subtil.", en: "A balanced player… I’ll have to be subtler." },
    { fr: "Vous lisez bien les cartels. Voyons si vous lisez bien mon visage.", en: "You read labels well. Let’s see if you can read my face." },
  ],
};

/** Local, offline wording of a round. The API route may replace it with AI text. */
export function localRoundText(
  spec: RoundSpec,
  profile: PlayerProfile,
  locale: Locale,
  random: Random = Math.random
): RoundText {
  const artifact = getArtifactOrThrow(spec.slug);
  const trueValue =
    spec.kind === "year" ? yearText(artifact, locale)
    : spec.kind === "origin" ? artifact.origin
    : spec.kind === "classification" ? artifact.type
    : null;
  return {
    claim: statement(artifact, spec.kind, spec.shownValue, locale),
    explanation: statement(artifact, spec.kind, trueValue, locale),
    tell: tellFor(artifact, spec, locale),
    croupierLine: pick(LINES[profile.style], random)[locale],
    source: "local",
  };
}

/* ───────────────────────── Resolving a bet ───────────────────────── */

export type Resolution = {
  correct: boolean;
  delta: number;
  jackpot: boolean;
  /** Chips lent by the house because the visitor hit zero. */
  credit: boolean;
  next: GameState;
};

export function resolveBet(
  state: GameState,
  spec: RoundSpec,
  answer: Answer,
  stake: Stake,
  now: number = Date.now()
): Resolution {
  const artifact = getArtifactOrThrow(spec.slug);
  const correct = (answer === "bluff") === spec.bluff;
  const streak = correct ? state.streak + 1 : 0;
  const jackpot = correct && streak % JACKPOT_STREAK === 0;
  const delta = (correct ? stake : -stake) + (jackpot ? JACKPOT_BONUS : 0);

  let chips = Math.max(0, state.chips + delta);
  const credit = chips === 0;
  if (credit) chips = HOUSE_CREDIT;

  const record: PlayRecord = {
    slug: spec.slug,
    category: artifact.category,
    kind: spec.kind,
    bluff: spec.bluff,
    answer,
    stake,
    correct,
    at: now,
  };

  return {
    correct,
    delta,
    jackpot,
    credit,
    next: {
      chips,
      arms: { ...state.arms, [artifact.category]: updateBeta(state.arms[artifact.category], correct) },
      history: [...state.history, record].slice(-HISTORY_LIMIT),
      streak,
      bestStreak: Math.max(state.bestStreak, streak),
      jackpots: state.jackpots + (jackpot ? 1 : 0),
      credits: state.credits + (credit ? 1 : 0),
    },
  };
}

/** Expected skill per theme, for the "what the croupier knows about you" panel. */
export function skillByCategory(state: GameState): { slug: CategorySlug; mean: number; answers: number }[] {
  return CATEGORY_SLUGS.map((slug) => {
    const arm = state.arms[slug];
    return { slug, mean: betaMean(arm), answers: arm.alpha + arm.beta - 2 };
  });
}

export function getArtifactOrThrow(slug: string): Artifact {
  const artifact = ARTIFACTS.find((a) => a.slug === slug);
  if (!artifact) throw new Error(`Unknown exhibit: ${slug}`);
  return artifact;
}
