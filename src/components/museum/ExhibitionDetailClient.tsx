"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { useMuseum } from "@/components/providers/MuseumProvider";
import { EXHIBITIONS } from "@/data/exhibitions";
import { ARTIFACTS } from "@/data/artifacts";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Container } from "@/components/layout/Container";
import { ImagePlaceholder } from "@/components/ui/ImagePlaceholder";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { ExhibitionModeBadge } from "@/components/ui/Badge";
import { ArtifactCard } from "@/components/artifacts/ArtifactCard";
import type { Exhibition } from "@/types/museum";

export function ExhibitionDetailClient({
  exhibition,
}: {
  exhibition: Exhibition;
}) {
  const { locale, markRoomVisited } = useMuseum();

  useEffect(() => {
    if (!exhibition.isSpecial) {
      markRoomVisited(exhibition.slug);
    }
  }, [exhibition.slug, exhibition.isSpecial, markRoomVisited]);

  const featuredArtifacts = exhibition.featuredArtifactSlugs
    .map((slug) => ARTIFACTS.find((a) => a.slug === slug))
    .filter((a): a is NonNullable<typeof a> => Boolean(a));

  const allArtifacts = exhibition.artifactSlugs
    .map((slug) => ARTIFACTS.find((a) => a.slug === slug))
    .filter((a): a is NonNullable<typeof a> => Boolean(a));

  const coreIndex = EXHIBITIONS.findIndex((e) => e.slug === exhibition.slug);
  const prevRoom =
    coreIndex >= 0
      ? EXHIBITIONS[(coreIndex - 1 + EXHIBITIONS.length) % EXHIBITIONS.length]
      : EXHIBITIONS[EXHIBITIONS.length - 1];
  const nextRoom =
    coreIndex >= 0
      ? EXHIBITIONS[(coreIndex + 1) % EXHIBITIONS.length]
      : EXHIBITIONS[0];

  const isSpecialDark = Boolean(exhibition.isSpecial);
  const isCyan = exhibition.theme.accentColor === "cyan";

  return (
    <div className="flex min-h-screen flex-col bg-[#101827] text-white">
      {/* Exhibition Hero — matches 03-exhibition-detail.svg & 13-salle-mauritanie.svg */}
      <section className="relative overflow-hidden bg-[#101827]">
        <ImagePlaceholder
          imageId={exhibition.coverImageId}
          preload
          textScrim
          className="min-h-[360px] md:min-h-[520px] lg:min-h-[600px]"
        >
          <div className="relative z-20">
            <Header tone="dark" transparent />
          </div>

          <Container className="relative z-10 flex flex-col justify-between pb-12 pt-4 lg:pb-16">
            <Breadcrumbs
              items={[
                {
                  label: locale === "fr" ? "Explorer" : "Explore",
                  href: "/explorer",
                },
                { label: exhibition.title[locale] },
              ]}
            />

            <div className="mt-16 md:mt-28 lg:mt-36 max-w-4xl">
              <div className="flex flex-wrap items-center gap-3">
                <p
                  className="text-[12px] font-bold uppercase tracking-[0.2em]"
                  style={{ color: isCyan ? "#8EDCE8" : "#D9B66F" }}
                >
                  {exhibition.isSpecial
                    ? locale === "fr"
                      ? "SALLE SPÉCIALE"
                      : "SPECIAL ROOM"
                    : `${locale === "fr" ? "SALLE" : "ROOM"} ${exhibition.number}`}
                </p>
                <ExhibitionModeBadge mode={exhibition.mode} />
              </div>

              <h1 className="mt-3 font-heading text-[32px] font-semibold leading-[1.06] tracking-[-0.02em] text-white sm:text-[48px] lg:text-[68px]">
                {exhibition.title[locale]}
              </h1>
              <p className="mt-4 max-w-2xl text-[16px] leading-[1.6] text-[#DDE3EA] sm:text-[20px]">
                {exhibition.description[locale]}
              </p>
            </div>
          </Container>
        </ImagePlaceholder>
      </section>

      {/* Main Content — Warm Ivory (#F3F0E8) for 03-exhibition-detail, Dark (#101827) for 13-salle-mauritanie */}
      <main
        className={
          isSpecialDark
            ? "flex-1 bg-[#101827] py-14 text-white lg:py-20"
            : "flex-1 bg-[#F3F0E8] py-14 text-[#101827] lg:py-20"
        }
      >
        <Container>
          {/* Intro & Historical Context */}
          <div className="grid grid-cols-1 gap-8 border-b pb-12 lg:grid-cols-12 border-current/15">
            <div className="lg:col-span-6">
              <p
                className={
                  isSpecialDark
                    ? "text-[12px] font-bold uppercase tracking-[0.2em] text-[#D9B66F]"
                    : "text-[12px] font-bold uppercase tracking-[0.2em] text-[#7A5C17]"
                }
              >
                INTRODUCTION
              </p>
              <p
                className={
                  isSpecialDark
                    ? "mt-3 text-[18px] leading-[1.6] text-white sm:text-[20px]"
                    : "mt-3 text-[18px] leading-[1.6] text-[#101827] sm:text-[20px]"
                }
              >
                {exhibition.intro[locale]}
              </p>
            </div>

            <div className="lg:col-span-6">
              <p
                className={
                  isSpecialDark
                    ? "text-[12px] font-bold uppercase tracking-[0.2em] text-[#D9B66F]"
                    : "text-[12px] font-bold uppercase tracking-[0.2em] text-[#7A5C17]"
                }
              >
                {locale === "fr"
                  ? "CONTEXTE HISTORIQUE"
                  : "HISTORICAL CONTEXT"}
              </p>
              <p
                className={
                  isSpecialDark
                    ? "mt-3 text-[16px] leading-[1.65] text-[#DDE3EA] sm:text-[17px]"
                    : "mt-3 text-[16px] leading-[1.65] text-[#44505F] sm:text-[17px]"
                }
              >
                {exhibition.historicalContext[locale]}
              </p>
            </div>
          </div>

          {/* Featured Achievements */}
          <section className="mt-12">
            <h2 className="font-heading text-[28px] font-semibold tracking-[-0.02em] sm:text-[36px]">
              {locale === "fr"
                ? "Réussites à la une"
                : "Featured achievements"}
            </h2>
            <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-3">
              {featuredArtifacts.map((artifact) => (
                <ArtifactCard
                  key={artifact.id}
                  artifact={artifact}
                  surface={isSpecialDark ? "dark" : "ivory"}
                />
              ))}
            </div>
          </section>

          {/* Full Artifact Collection in this room */}
          <section className="mt-14">
            <h2 className="font-heading text-[28px] font-semibold tracking-[-0.02em] sm:text-[36px]">
              {locale === "fr" ? "Collection d’objets" : "Artifact collection"}
            </h2>
            <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
              {allArtifacts.map((artifact) => (
                <Link
                  key={artifact.id}
                  href={`/artifacts/${artifact.slug}`}
                  className={
                    isSpecialDark
                      ? "group flex min-h-[128px] flex-col justify-between rounded-[4px] border border-[#3a465a] bg-[#27364B] p-4 transition-colors hover:border-[#D9B66F]"
                      : "group flex min-h-[128px] flex-col justify-between rounded-[4px] bg-[#27364B] p-4 text-white transition-colors hover:bg-[#1e2a3b]"
                  }
                >
                  <span className="text-[12px] font-bold uppercase tracking-[0.14em] text-[#D9B66F]">
                    {artifact.yearDisplay
                      ? artifact.yearDisplay[locale]
                      : artifact.year}{" "}
                    {artifact.type === "fictional" ? "✦" : ""}
                  </span>
                  <span className="mt-3 font-heading text-[16px] font-semibold text-white group-hover:text-[#D9B66F] transition-colors">
                    {artifact.name[locale]}
                  </span>
                </Link>
              ))}
            </div>
          </section>

          {/* Related Exhibitions / Prev-Next Room Navigation */}
          <section className="mt-16 border-t border-current/15 pt-10">
            <h2 className="font-heading text-[26px] font-semibold tracking-[-0.02em] sm:text-[32px]">
              {locale === "fr" ? "Expositions liées" : "Related exhibitions"}
            </h2>
            <div className="mt-6 flex flex-col justify-between gap-4 sm:flex-row">
              <Link
                href={`/exhibitions/${prevRoom.slug}`}
                className={
                  isSpecialDark
                    ? "inline-flex min-h-[52px] items-center justify-center gap-2 rounded-[2px] border-[1.5px] border-white px-6 text-[13px] font-bold uppercase tracking-[0.09em] text-white hover:bg-white/10"
                    : "inline-flex min-h-[52px] items-center justify-center gap-2 rounded-[2px] border-[1.5px] border-[#101827] px-6 text-[13px] font-bold uppercase tracking-[0.09em] text-[#101827] hover:bg-[#101827]/10"
                }
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                <span>
                  {locale === "fr" ? "SALLE" : "ROOM"} {prevRoom.number} ·{" "}
                  {prevRoom.shortTitle[locale].toUpperCase()}
                </span>
              </Link>

              <Link
                href={`/exhibitions/${nextRoom.slug}`}
                className={
                  isSpecialDark
                    ? "inline-flex min-h-[52px] items-center justify-center gap-2 rounded-[2px] border-[1.5px] border-white px-6 text-[13px] font-bold uppercase tracking-[0.09em] text-white hover:bg-white/10"
                    : "inline-flex min-h-[52px] items-center justify-center gap-2 rounded-[2px] border-[1.5px] border-[#101827] px-6 text-[13px] font-bold uppercase tracking-[0.09em] text-[#101827] hover:bg-[#101827]/10"
                }
              >
                <span>
                  {locale === "fr" ? "SALLE" : "ROOM"} {nextRoom.number} ·{" "}
                  {nextRoom.shortTitle[locale].toUpperCase()}
                </span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </section>
        </Container>
      </main>

      <Footer />
    </div>
  );
}
