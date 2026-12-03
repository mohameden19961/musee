"use client";

import React from "react";
import Link from "next/link";
import { Hourglass, RotateCcw, Sparkles } from "lucide-react";
import { useMuseum } from "@/components/providers/MuseumProvider";
import { ARTIFACTS } from "@/data/artifacts";
import { FUTURE_MEMORY_SLUGS, resetMemories, useRevivedMemories } from "@/lib/memories";
import { ImagePlaceholder } from "@/components/ui/ImagePlaceholder";
import { Container } from "@/components/layout/Container";
import { cn } from "@/lib/utils";

/** Passport section listing every memory of the future and whether it was revived. */
export function MemoryJournal() {
  const { locale } = useMuseum();
  const fr = locale === "fr";
  const revived = useRevivedMemories();
  const memories = FUTURE_MEMORY_SLUGS.map((slug) => ARTIFACTS.find((a) => a.slug === slug)!)
    .filter(Boolean)
    .sort((a, b) => a.year - b.year);
  const count = memories.filter((m) => revived.includes(m.slug)).length;

  return (
    <section id="souvenirs" aria-labelledby="memory-journal-title" className="scroll-mt-24 py-14 lg:py-16">
      <Container>
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-2xl">
            <p className="inline-flex items-center gap-2 text-[12px] font-bold uppercase tracking-[0.2em] text-[#8EDCE8]">
              <Hourglass className="h-4 w-4" aria-hidden="true" />
              {fr ? "Carnet de voyage · 2046" : "Travel journal · 2046"}
            </p>
            <h2
              id="memory-journal-title"
              className="mt-3 font-heading text-[30px] font-semibold tracking-[-0.02em] text-white sm:text-[38px]"
            >
              {fr ? "Mes souvenirs du futur" : "My memories of the future"}
            </h2>
            <p className="mt-3 text-[16px] leading-[1.6] text-[#DDE3EA]">
              {fr
                ? `${count} souvenir${count > 1 ? "s" : ""} ravivé${count > 1 ? "s" : ""} sur ${memories.length}. Ceux qui ne sont pas encore visités pâlissent : ouvrez-les vite !`
                : `${count} of ${memories.length} memories revived. Those not yet visited are fading: open them quickly!`}
            </p>
          </div>
          <button
            type="button"
            onClick={() => resetMemories()}
            className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-full border border-[#8791A0] px-4 text-[13px] font-semibold text-white hover:border-[#8EDCE8]"
          >
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
            {fr ? "Recommencer le voyage" : "Restart the journey"}
          </button>
        </div>

        <ul className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
          {memories.map((m) => {
            const isRevived = revived.includes(m.slug);
            return (
              <li key={m.slug}>
                <Link
                  href={`/artifacts/${m.slug}`}
                  className={cn(
                    "group block overflow-hidden rounded-[4px] border transition-colors",
                    isRevived ? "border-[#8EDCE8]/70" : "border-[#27364B] hover:border-[#8EDCE8]/60"
                  )}
                >
                  <ImagePlaceholder
                    imageId={m.imageId}
                    fading={!isRevived}
                    sizes="(min-width: 1024px) 20vw, 50vw"
                    className="h-[110px] w-full"
                  />
                  <span className="block bg-[#27364B]/50 p-3">
                    <span className="block text-[12px] font-semibold text-[#D9B66F]">{m.year}</span>
                    <span className="mt-0.5 block text-[14px] font-semibold leading-snug text-white">
                      {m.name[locale]}
                    </span>
                    <span
                      className={cn(
                        "mt-2 inline-flex items-center gap-1 text-[12px] font-semibold",
                        isRevived ? "text-[#8EDCE8]" : "text-[#B8C0CC]"
                      )}
                    >
                      {isRevived ? (
                        <Sparkles className="h-3 w-3" aria-hidden="true" />
                      ) : (
                        <Hourglass className="h-3 w-3" aria-hidden="true" />
                      )}
                      {isRevived ? (fr ? "Ravivé" : "Revived") : fr ? "S’efface…" : "Fading…"}
                    </span>
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </Container>
    </section>
  );
}
