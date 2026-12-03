"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useMuseum } from "@/components/providers/MuseumProvider";
import { ImagePlaceholder } from "@/components/ui/ImagePlaceholder";
import { ExhibitionModeBadge } from "@/components/ui/Badge";
import { cn } from "@/lib/utils";
import type { Exhibition } from "@/types/museum";

export function ExhibitionCard({
  exhibition,
  className,
}: {
  exhibition: Exhibition;
  className?: string;
}) {
  const { locale } = useMuseum();
  const isCyan = exhibition.theme.accentColor === "cyan";

  return (
    <Link
      href={`/exhibitions/${exhibition.slug}`}
      className={cn(
        "group relative block overflow-hidden rounded-[4px] border border-[#27364B]/80 transition-transform duration-300 hover:-translate-y-1 focus-visible:outline-none",
        className
      )}
    >
      <ImagePlaceholder
        imageId={exhibition.coverImageId}
        className="h-[290px] sm:h-[320px] w-full"
      >
        <div className="relative z-10 flex h-full flex-col justify-between p-5 sm:p-6">
          <div className="flex items-start justify-between gap-3">
            <span
              className={cn(
                "text-[11px] font-bold uppercase tracking-[0.18em]",
                isCyan ? "text-[#8EDCE8]" : "text-[#D9B66F]"
              )}
            >
              {exhibition.isSpecial
                ? locale === "fr"
                  ? "SALLE SPÉCIALE"
                  : "SPECIAL ROOM"
                : `${locale === "fr" ? "SALLE" : "ROOM"} ${exhibition.number}`}
            </span>
            <ExhibitionModeBadge mode={exhibition.mode} />
          </div>

          <div>
            <h3 className="font-heading text-[22px] font-semibold leading-tight tracking-[-0.02em] text-white sm:text-[24px]">
              {exhibition.title[locale]}
            </h3>
            <p className="mt-2 text-[13px] leading-[1.5] text-[#DDE3EA]">
              {exhibition.description[locale]}
            </p>
            <span
              className={cn(
                "mt-3 inline-flex items-center gap-1.5 text-[13px] font-semibold transition-transform duration-200 group-hover:translate-x-1",
                isCyan ? "text-[#8EDCE8]" : "text-[#D9B66F]"
              )}
            >
              <span>
                {locale === "fr"
                  ? "Entrer dans l’exposition"
                  : "Enter exhibition"}
              </span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </span>
          </div>
        </div>
      </ImagePlaceholder>
    </Link>
  );
}
