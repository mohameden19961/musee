/**
 * Probability toolkit of the 2046 Croupier.
 *
 * The croupier models the visitor's knowledge of each museum theme as a
 * Beta(α, β) distribution over "probability of spotting the truth", and picks
 * the next theme with Thompson sampling — the classic answer to the
 * multi-armed bandit problem (named after the one-armed bandit, the slot
 * machine). Here the bandit is turned upside down: instead of maximising its
 * winnings, the croupier deals where the visitor is most likely to learn.
 */

export type BetaCounts = { alpha: number; beta: number };

/** Uniform prior: no assumption about what the visitor knows. */
export const PRIOR: BetaCounts = { alpha: 1, beta: 1 };

export type Random = () => number;

/** Standard normal sample (Box–Muller). */
function sampleNormal(random: Random): number {
  let u = 0;
  while (u === 0) u = random();
  const v = random();
  return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v);
}

/** Gamma(shape, 1) sample — Marsaglia & Tsang (2000). */
export function sampleGamma(shape: number, random: Random = Math.random): number {
  if (shape < 1) {
    // Boost: Gamma(a) = Gamma(a + 1) · U^(1/a)
    return sampleGamma(shape + 1, random) * Math.pow(random(), 1 / shape);
  }
  const d = shape - 1 / 3;
  const c = 1 / Math.sqrt(9 * d);
  for (;;) {
    let x: number;
    let v: number;
    do {
      x = sampleNormal(random);
      v = 1 + c * x;
    } while (v <= 0);
    v = v * v * v;
    const u = random();
    if (u < 1 - 0.0331 * x ** 4) return d * v;
    if (Math.log(u) < 0.5 * x * x + d * (1 - v + Math.log(v))) return d * v;
  }
}

/** Beta(α, β) sample via two Gamma draws. */
export function sampleBeta({ alpha, beta }: BetaCounts, random: Random = Math.random): number {
  const x = sampleGamma(alpha, random);
  const y = sampleGamma(beta, random);
  return x / (x + y);
}

/** Posterior mean: expected probability that the visitor answers right. */
export function betaMean({ alpha, beta }: BetaCounts): number {
  return alpha / (alpha + beta);
}

/** Bayesian update after one answer. */
export function updateBeta(counts: BetaCounts, correct: boolean): BetaCounts {
  return correct
    ? { alpha: counts.alpha + 1, beta: counts.beta }
    : { alpha: counts.alpha, beta: counts.beta + 1 };
}

/**
 * Thompson sampling, learning edition: draws one plausible skill level per arm
 * and returns the arm whose draw is the LOWEST — the theme where the visitor
 * most probably still has something to learn. Uncertain arms (few answers)
 * produce spread-out draws, so every theme keeps a chance to be explored.
 */
export function pickWeakestArm<K extends string>(
  arms: Record<K, BetaCounts>,
  random: Random = Math.random
): K {
  let best: K | null = null;
  let bestDraw = Infinity;
  for (const key of Object.keys(arms) as K[]) {
    const draw = sampleBeta(arms[key], random);
    if (draw < bestDraw) {
      bestDraw = draw;
      best = key;
    }
  }
  if (best === null) throw new Error("pickWeakestArm needs at least one arm");
  return best;
}

/**
 * Stakes double as a confidence statement: betting 1, 2 or 3 memory chips
 * means "I am 60 %, 75 % or 90 % sure". This lets the museum show visitors how
 * well-calibrated their certainty is — a key skill against misinformation.
 */
export const STAKE_CONFIDENCE: Record<1 | 2 | 3, number> = { 1: 0.6, 2: 0.75, 3: 0.9 };

/** Brier score of one answer: 0 = perfect, 1 = confidently wrong. */
export function brier(confidence: number, correct: boolean): number {
  const outcome = correct ? 1 : 0;
  return (confidence - outcome) ** 2;
}
