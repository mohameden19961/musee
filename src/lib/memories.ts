"use client";

import { ARTIFACTS } from "@/data/artifacts";
import {
  parseStringArray,
  readStoredValue,
  useStoredValue,
  writeStoredValue,
} from "@/lib/store";

/**
 * « Vos souvenirs du futur commencent déjà à s'effacer. Le temps presse. »
 *
 * Every imagined (2027–2046) exhibit is a memory brought back from the future.
 * From the visitor's first page view, the pictures of those memories slowly lose
 * their colour (CSS variable --memory-fade, see globals.css). Opening an exhibit
 * revives its memory for good. Only pictures fade: text never loses contrast,
 * and the effect can be switched off in the accessibility panel.
 */

export const FUTURE_MEMORY_SLUGS: string[] = ARTIFACTS.filter(
  (a) => a.type === "fictional"
).map((a) => a.slug);

/** Minutes after which un-revived memories reach their faintest state. */
export const FADE_MINUTES = 12;

const REVIVED_KEY = "humanity2046-revived-memories";
const START_KEY = "humanity2046-journey-start";

function parseStart(raw: string | null): number | null {
  if (!raw) return null;
  const n = Number(raw);
  return Number.isFinite(n) && n > 0 ? n : null;
}

export function useRevivedMemories(): string[] {
  return useStoredValue(REVIVED_KEY, parseStringArray, []);
}

export function reviveMemory(slug: string) {
  if (!FUTURE_MEMORY_SLUGS.includes(slug)) return;
  const current = readStoredValue(REVIVED_KEY, parseStringArray);
  if (current.includes(slug)) return;
  writeStoredValue(REVIVED_KEY, [...current, slug]);
}

export function ensureJourneyStart(): number {
  const existing = readStoredValue(START_KEY, parseStart);
  if (existing !== null) return existing;
  const now = Date.now();
  writeStoredValue(START_KEY, now);
  return now;
}

/** 0 = vivid, 1 = faintest. */
export function computeFade(start: number, now: number): number {
  const minutes = (now - start) / 60000;
  return Math.min(1, Math.max(0, minutes / FADE_MINUTES));
}

/** Starts a new journey: every memory fades again from full colour. */
export function resetMemories() {
  writeStoredValue(REVIVED_KEY, []);
  writeStoredValue(START_KEY, Date.now());
}

/** Non-reactive read, for event handlers. */
export function readRevivedMemories(): string[] {
  return readStoredValue(REVIVED_KEY, parseStringArray);
}
