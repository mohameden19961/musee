"use client";

import { readStoredValue, useStoredValue, writeStoredValue } from "@/lib/store";

export type A11yPrefs = {
  /** 0 = 100 %, 1 = 115 %, 2 = 130 % */
  textSize: 0 | 1 | 2;
  highContrast: boolean;
  /** Wider letter / word / line spacing, helpful for dyslexic readers. */
  readable: boolean;
  reduceMotion: boolean;
  /** Turns off the "fading memories" picture effect. */
  noFade: boolean;
};

export const DEFAULT_A11Y: A11yPrefs = {
  textSize: 0,
  highContrast: false,
  readable: false,
  reduceMotion: false,
  noFade: false,
};

const KEY = "humanity2046-a11y";

function parsePrefs(raw: string | null): A11yPrefs {
  if (!raw) return DEFAULT_A11Y;
  try {
    const p = JSON.parse(raw) as Partial<A11yPrefs>;
    return {
      textSize: p.textSize === 1 || p.textSize === 2 ? p.textSize : 0,
      highContrast: p.highContrast === true,
      readable: p.readable === true,
      reduceMotion: p.reduceMotion === true,
      noFade: p.noFade === true,
    };
  } catch {
    return DEFAULT_A11Y;
  }
}

export function useA11yPrefs(): A11yPrefs {
  return useStoredValue(KEY, parsePrefs, DEFAULT_A11Y);
}

export function updateA11yPrefs(patch: Partial<A11yPrefs>) {
  writeStoredValue(KEY, { ...readStoredValue(KEY, parsePrefs), ...patch });
}

export function resetA11yPrefs() {
  writeStoredValue(KEY, DEFAULT_A11Y);
}

/** Classes applied to <html> for each active preference (styles in globals.css). */
export function a11yClassNames(p: A11yPrefs): string[] {
  const classes: string[] = [];
  if (p.textSize === 1) classes.push("a11y-text-1");
  if (p.textSize === 2) classes.push("a11y-text-2");
  if (p.highContrast) classes.push("a11y-contrast");
  if (p.readable) classes.push("a11y-readable");
  if (p.reduceMotion) classes.push("a11y-reduce-motion");
  if (p.noFade) classes.push("a11y-no-fade");
  return classes;
}

export const ALL_A11Y_CLASSES = [
  "a11y-text-1",
  "a11y-text-2",
  "a11y-contrast",
  "a11y-readable",
  "a11y-reduce-motion",
  "a11y-no-fade",
];
