"use client";

import { useEffect } from "react";
import { ALL_A11Y_CLASSES, a11yClassNames, useA11yPrefs } from "@/lib/a11y-prefs";
import { computeFade, ensureJourneyStart } from "@/lib/memories";

/**
 * Global side effects, rendered once in the root layout:
 * - applies the visitor's accessibility preferences as classes on <html>;
 * - runs the "fading memories" clock by updating the --memory-fade CSS variable
 *   (no React re-render: only the pictures of un-revived future exhibits react).
 */
export function ExperienceEffects() {
  const prefs = useA11yPrefs();

  useEffect(() => {
    const root = document.documentElement;
    root.classList.remove(...ALL_A11Y_CLASSES);
    root.classList.add(...a11yClassNames(prefs));
  }, [prefs]);

  useEffect(() => {
    const start = ensureJourneyStart();
    const root = document.documentElement;
    const tick = () => {
      root.style.setProperty("--memory-fade", computeFade(start, Date.now()).toFixed(3));
    };
    tick();
    const id = window.setInterval(tick, 15000);
    return () => window.clearInterval(id);
  }, []);

  return null;
}
