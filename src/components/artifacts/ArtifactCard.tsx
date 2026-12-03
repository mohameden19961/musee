"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useMuseum } from "@/components/providers/MuseumProvider";
import { ImagePlaceholder } from "@/components/ui/ImagePlaceholder";
import { ClassificationBadge } from "@/components/ui/Badge";
import { MemoryChip, useIsFading } from "@/components/experience/Memory";
import { OriginBadge } from "@/components/experience/OriginBadge";
import { cn } from "@/lib/utils";
import type { Artifact } from "@/types/museum";

export function ArtifactCard({
  artifact,
  surface = "dark",
  showDescription = true,
  className,
}: {
  artifact: Artifact;
  surface?: "dark" | "ivory";
  showDescription?: boolean;
  className?: string;
}) {
  const { locale } = useMuseum();
  const yearLabel = artifact.yearDisplay
    ? artifact.yearDisplay[locale]
    : String(artifact.year);

  const isDark = surface === "dark";
  const fading = useIsFading(artifact);

  return (
    <Link
      href={`/artifacts/${artifact.slug}`}
      className={cn(
        "group flex flex-col overflow-hidden rounded-[4px] transition-transform duration-300 hover:-translate-y-1",
        isDark
          ? "border border-[#27364B] bg-[#27364B]/45 hover:border-[#D9B66F]/60"
          : "border border-[#D9D2C0] bg-white hover:border-[#8A6A1F]",
        className
      )}
    >
      <div className="relative">
        <ImagePlaceholder
          imageId={artifact.imageId}
          className="h-[220px] w-full sm:h-[240px]"
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          fading={fading}
        />
        <div className="absolute left-4 top-4 z-10">
          <ClassificationBadge type={artifact.type} />
        </div>
        <div className="absolute bottom-3 left-4 z-10">
          <MemoryChip artifact={artifact} />
        </div>
      </div>

      <div className="flex flex-1 flex-col justify-between p-5">
        <div>
          <h3
            className={cn(
              "font-heading text-[20px] font-semibold leading-snug tracking-[-0.015em] sm:text-[22px]",
              isDark ? "text-white" : "text-[#101827]"
            )}
          >
            {artifact.name[locale]}
          </h3>
          <p
            className={cn(
              "mt-1.5 text-[13px] font-semibold",
              isDark ? "text-[#D9B66F]" : "text-[#44505F]"
            )}
          >
            {yearLabel} · {artifact.categoryLabel[locale]}
          </p>
          <OriginBadge
            origin={artifact.origin}
            surface={surface}
            className="mt-1.5 text-[12px]"
          />
          {showDescription && (
            <p
              className={cn(
                "mt-2.5 text-[14px] leading-[1.55]",
                isDark ? "text-[#DDE3EA]" : "text-[#44505F]"
              )}
            >
              {artifact.shortDescription[locale]}
            </p>
          )}
        </div>

        <span
          className={cn(
            "mt-4 inline-flex items-center gap-1.5 text-[13px] font-bold transition-transform duration-200 group-hover:translate-x-1",
            isDark ? "text-[#D9B66F]" : "text-[#8A6A1F]"
          )}
        >
          <span>{locale === "fr" ? "Voir l’objet" : "View artifact"}</span>
          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
        </span>
      </div>
    </Link>
  );
}
