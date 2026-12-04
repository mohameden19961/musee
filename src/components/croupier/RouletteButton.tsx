"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { ARTIFACTS } from "@/data/artifacts";
import { useMuseum } from "@/components/providers/MuseumProvider";
import { useA11yPrefs } from "@/lib/a11y-prefs";
import { cn } from "@/lib/utils";

/**
 * « Mode aléatoire »: spins a small roulette wheel, then opens a random exhibit.
 * With reduced motion (system or museum setting) it navigates immediately.
 */
export function RouletteButton({ className }: { className?: string }) {
  const { locale } = useMuseum();
  const router = useRouter();
  const { reduceMotion } = useA11yPrefs();
  const [spinning, setSpinning] = useState(false);

  const spin = () => {
    const target = ARTIFACTS[Math.floor(Math.random() * ARTIFACTS.length)];
    const systemReduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion || systemReduce) {
      router.push(`/artifacts/${target.slug}`);
      return;
    }
    setSpinning(true);
    window.setTimeout(() => router.push(`/artifacts/${target.slug}`), 1200);
  };

  return (
    <button
      type="button"
      onClick={spin}
      disabled={spinning}
      className={cn(
        "inline-flex min-h-[48px] cursor-pointer items-center gap-3 rounded-[2px] border border-[#D9B66F] px-6 text-[13px] font-bold uppercase tracking-[0.1em] text-[#D9B66F] hover:bg-[#D9B66F] hover:text-[#101827] disabled:cursor-wait",
        className
      )}
    >
      <svg viewBox="0 0 40 40" aria-hidden="true" className={cn("h-7 w-7", spinning && "croupier-spinning")}>
        <circle cx="20" cy="20" r="19" fill="#101827" stroke="currentColor" strokeWidth="2" />
        {Array.from({ length: 12 }, (_, i) => (
          <path
            key={i}
            d="M20 20 L20 2 A18 18 0 0 1 29 4.4 Z"
            fill={i === 0 ? "#2E7D5B" : i % 2 ? "#B03A3A" : "#101827"}
            transform={`rotate(${i * 30} 20 20)`}
          />
        ))}
        <circle cx="20" cy="20" r="5" fill="currentColor" />
      </svg>
      {spinning
        ? locale === "fr" ? "Rien ne va plus…" : "Rien ne va plus…"
        : locale === "fr" ? "Roulette du musée : objet au hasard" : "Museum roulette: random exhibit"}
    </button>
  );
}
