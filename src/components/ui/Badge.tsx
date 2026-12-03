"use client";

import React from "react";
import { Landmark, Sparkles, Clock } from "lucide-react";
import { useMuseum } from "@/components/providers/MuseumProvider";
import { CLASSIFICATION_LABELS } from "@/lib/constants";
import { cn } from "@/lib/utils";
import type { AchievementType, ExhibitionMode } from "@/types/museum";

export function ClassificationBadge({
  type,
  withTooltip = false,
  className,
}: {
  type: AchievementType;
  withTooltip?: boolean;
  className?: string;
}) {
  const { locale } = useMuseum();

  if (type === "historical") {
    return (
      <span
        className={cn(
          "inline-flex items-center gap-1.5 rounded-full bg-[#D9B66F] px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.075em] text-[#101827] shadow-sm",
          className
        )}
      >
        <Landmark className="h-3 w-3 shrink-0" aria-hidden="true" />
        <span>{CLASSIFICATION_LABELS.historical[locale]}</span>
      </span>
    );
  }

  const tooltipText =
    locale === "fr"
      ? "Futur imaginé : cette invention n’existe pas encore (2027–2046)."
      : "Imagined future: this invention does not exist yet (2027–2046).";

  return (
    <span className={cn("group relative inline-flex items-center", className)}>
      <span
        title={withTooltip ? tooltipText : undefined}
        className="inline-flex items-center gap-1.5 rounded-full border-[1.5px] border-dashed border-[#8EDCE8] bg-[#101827] px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.075em] text-[#8EDCE8] shadow-sm"
      >
        <Sparkles className="h-3 w-3 shrink-0" aria-hidden="true" />
        <span>{CLASSIFICATION_LABELS.fictional[locale].replace("✦ ", "")}</span>
      </span>
      {withTooltip && (
        <span
          role="tooltip"
          className="pointer-events-none absolute left-0 top-full z-20 mt-2 hidden w-64 rounded-[6px] bg-[#F3F0E8] p-3 text-left text-[12px] font-normal normal-case tracking-normal text-[#101827] shadow-lg group-hover:block group-focus-within:block"
        >
          <strong className="font-semibold">
            {locale === "fr" ? "Futur imaginé :" : "Imagined future:"}
          </strong>{" "}
          {locale === "fr"
            ? "cette invention n’existe pas encore."
            : "this invention does not exist yet."}
        </span>
      )}
    </span>
  );
}

export function ExhibitionModeBadge({
  mode,
  className,
}: {
  mode: ExhibitionMode;
  className?: string;
}) {
  const { locale } = useMuseum();

  if (mode === "permanent") {
    return (
      <span
        className={cn(
          "inline-flex items-center gap-1.5 rounded-full border-[1.5px] border-[#D9B66F] bg-[#27364B] px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.075em] text-[#D9B66F]",
          className
        )}
      >
        <span>{CLASSIFICATION_LABELS.permanent[locale]}</span>
      </span>
    );
  }

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full bg-[#F3F0E8] px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.075em] text-[#101827]",
        className
      )}
    >
      <Clock className="h-3 w-3 shrink-0" aria-hidden="true" />
      <span>{CLASSIFICATION_LABELS.ephemeral[locale].replace("⏱ ", "")}</span>
    </span>
  );
}
