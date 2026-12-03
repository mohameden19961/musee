"use client";

import React from "react";
import Link from "next/link";
import { Hourglass, Sparkles } from "lucide-react";
import { useMuseum } from "@/components/providers/MuseumProvider";
import { FUTURE_MEMORY_SLUGS, useRevivedMemories } from "@/lib/memories";
import { cn } from "@/lib/utils";
import type { Artifact } from "@/types/museum";

/** Whether this exhibit's picture should take part in the fading effect. */
export function useIsFading(artifact: Pick<Artifact, "slug" | "type">): boolean {
  const revived = useRevivedMemories();
  return artifact.type === "fictional" && !revived.includes(artifact.slug);
}

/** Small chip shown on imagined exhibits: fading or revived. */
export function MemoryChip({ artifact }: { artifact: Pick<Artifact, "slug" | "type"> }) {
  const { locale } = useMuseum();
  const fading = useIsFading(artifact);
  if (artifact.type !== "fictional") return null;
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-bold uppercase tracking-[0.08em]",
        fading
          ? "border border-[#B8C0CC]/60 bg-[#101827]/85 text-[#DDE3EA]"
          : "bg-[#8EDCE8] text-[#101827]"
      )}
    >
      {fading ? (
        <Hourglass className="h-3 w-3" aria-hidden="true" />
      ) : (
        <Sparkles className="h-3 w-3" aria-hidden="true" />
      )}
      {fading
        ? locale === "fr"
          ? "Souvenir qui s’efface"
          : "Fading memory"
        : locale === "fr"
        ? "Souvenir ravivé"
        : "Memory revived"}
    </span>
  );
}

/** Header counter linking to the memory journal on the passport page. */
export function MemoryGauge({ tone = "dark" }: { tone?: "dark" | "ivory" }) {
  const { locale } = useMuseum();
  const revived = useRevivedMemories().filter((s) => FUTURE_MEMORY_SLUGS.includes(s));
  const total = FUTURE_MEMORY_SLUGS.length;
  const pct = Math.round((revived.length / total) * 100);

  return (
    <Link
      href="/passport#souvenirs"
      aria-label={
        locale === "fr"
          ? `Souvenirs du futur ravivés : ${revived.length} sur ${total}`
          : `Future memories revived: ${revived.length} of ${total}`
      }
      title={locale === "fr" ? "Vos souvenirs du futur" : "Your memories of the future"}
      className={cn(
        "inline-flex min-h-[44px] items-center gap-2 rounded-full border px-3 text-[13px] font-semibold transition-colors",
        tone === "ivory"
          ? "border-[#101827]/30 text-[#101827] hover:border-[#101827]"
          : "border-[#8EDCE8]/50 text-[#8EDCE8] hover:border-[#8EDCE8]"
      )}
    >
      <Hourglass className="h-4 w-4" aria-hidden="true" />
      <span aria-hidden="true">
        {revived.length}/{total}
      </span>
      <span
        aria-hidden="true"
        className="hidden h-1.5 w-12 overflow-hidden rounded-full bg-white/15 xl:inline-block"
      >
        <span className="block h-full bg-[#8EDCE8]" style={{ width: `${pct}%` }} />
      </span>
    </Link>
  );
}
