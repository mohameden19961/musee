import React from "react";
import { cn } from "@/lib/utils";

export type CroupierMood = "neutral" | "smug" | "impressed" | "thinking";

/**
 * The 2046 Croupier: a casino chip with a face. Pure SVG, decorative
 * (the croupier's words are always written next to it).
 */
export function CroupierAvatar({ mood = "neutral", className }: { mood?: CroupierMood; className?: string }) {
  const mouth = {
    neutral: "M38 64 Q50 68 62 64",
    smug: "M38 62 Q54 72 64 60",
    impressed: "M42 62 Q50 74 58 62 Z",
    thinking: "M40 66 L60 64",
  }[mood];

  return (
    <svg viewBox="0 0 100 100" aria-hidden="true" className={cn("shrink-0", className)}>
      <circle cx="50" cy="50" r="48" fill="#D9B66F" />
      {/* Chip edge inserts */}
      {Array.from({ length: 8 }, (_, i) => (
        <rect
          key={i}
          x="46"
          y="2"
          width="8"
          height="14"
          rx="2"
          fill="#101827"
          transform={`rotate(${i * 45} 50 50)`}
        />
      ))}
      <circle cx="50" cy="50" r="34" fill="#101827" stroke="#F3F0E8" strokeWidth="2" strokeDasharray="4 4" />
      {/* Bow tie of the croupier */}
      <path d="M38 80 L50 74 L62 80 L62 72 L50 76 L38 72 Z" fill="#8EDCE8" />
      {/* Eyes */}
      {mood === "smug" ? (
        <>
          <path d="M34 44 Q40 40 46 44" stroke="#F3F0E8" strokeWidth="3" fill="none" strokeLinecap="round" />
          <circle cx="62" cy="44" r="4" fill="#F3F0E8" />
        </>
      ) : (
        <>
          <circle cx="40" cy="44" r={mood === "impressed" ? 5 : 4} fill="#F3F0E8" />
          <circle cx="62" cy="44" r={mood === "impressed" ? 5 : 4} fill="#F3F0E8" />
        </>
      )}
      <path
        d={mouth}
        stroke="#F3F0E8"
        strokeWidth="3"
        fill={mood === "impressed" ? "#F3F0E8" : "none"}
        strokeLinecap="round"
      />
    </svg>
  );
}
