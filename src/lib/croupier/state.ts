"use client";

import { readStoredValue, useStoredValue, writeStoredValue } from "@/lib/store";
import { CATEGORY_SLUGS, initialState, type GameState } from "@/lib/croupier/engine";

/** The croupier's table lives in the visitor's browser only, like the rest of the museum. */
const KEY = "humanity2046-croupier";
const SOUND_KEY = "humanity2046-croupier-sound";

const SERVER_STATE = initialState();

function isCounts(value: unknown): value is { alpha: number; beta: number } {
  if (typeof value !== "object" || value === null) return false;
  const v = value as Record<string, unknown>;
  return typeof v.alpha === "number" && v.alpha >= 1 && typeof v.beta === "number" && v.beta >= 1;
}

function parseState(raw: string | null): GameState {
  const fresh = initialState();
  if (!raw) return fresh;
  try {
    const data = JSON.parse(raw) as Partial<GameState>;
    const arms = { ...fresh.arms };
    for (const slug of CATEGORY_SLUGS) {
      const candidate = data.arms?.[slug];
      if (isCounts(candidate)) arms[slug] = candidate;
    }
    const num = (v: unknown, fallback: number) =>
      typeof v === "number" && Number.isFinite(v) && v >= 0 ? Math.floor(v) : fallback;
    return {
      chips: num(data.chips, fresh.chips),
      arms,
      history: Array.isArray(data.history) ? data.history : [],
      streak: num(data.streak, 0),
      bestStreak: num(data.bestStreak, 0),
      jackpots: num(data.jackpots, 0),
      credits: num(data.credits, 0),
    };
  } catch {
    return fresh;
  }
}

export function useGameState(): GameState {
  return useStoredValue(KEY, parseState, SERVER_STATE);
}

export function readGameState(): GameState {
  return readStoredValue(KEY, parseState);
}

export function saveGameState(state: GameState) {
  writeStoredValue(KEY, state);
}

/** Adds chips from outside the table (easter eggs). */
export function awardChips(amount: number) {
  const state = readGameState();
  saveGameState({ ...state, chips: state.chips + amount });
}

export function resetGame() {
  saveGameState(initialState());
}

function parseSound(raw: string | null): boolean {
  return raw === "true";
}

/** Sounds are off by default: the visitor opts in. */
export function useSoundEnabled(): boolean {
  return useStoredValue(SOUND_KEY, parseSound, false);
}

export function setSoundEnabled(enabled: boolean) {
  writeStoredValue(SOUND_KEY, enabled);
}
