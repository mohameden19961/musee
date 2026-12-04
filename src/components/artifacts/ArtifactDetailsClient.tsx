"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import { ArrowLeft, Sparkles, Landmark } from "lucide-react";
import { useMuseum } from "@/components/providers/MuseumProvider";
import { ARTIFACTS } from "@/data/artifacts";
import { getExhibitionBySlug } from "@/data/exhibitions";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Container } from "@/components/layout/Container";
import { ImagePlaceholder } from "@/components/ui/ImagePlaceholder";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { ClassificationBadge } from "@/components/ui/Badge";
import { MemoryChip } from "@/components/experience/Memory";
import { OriginBadge } from "@/components/experience/OriginBadge";
import { ReadAloudButton } from "@/components/experience/ReadAloudButton";
import { FUTURE_MEMORY_SLUGS, reviveMemory, useRevivedMemories } from "@/lib/memories";
import { getOrigin } from "@/lib/constants";
import type { Artifact } from "@/types/museum";

export function ArtifactDetailsClient({ artifact }: { artifact: Artifact }) {
  const { locale } = useMuseum();
  const exhibition = getExhibitionBySlug(artifact.exhibitionSlug);
  const relatedArtifacts = artifact.relatedSlugs
    .map((slug) => ARTIFACTS.find((a) => a.slug === slug))
    .filter((a): a is Artifact => Boolean(a));

  const yearLabel = artifact.yearDisplay
    ? artifact.yearDisplay[locale]
    : String(artifact.year);
  const isFictional = artifact.type === "fictional";
  const revived = useRevivedMemories();
  const revivedCount = revived.filter((s) => FUTURE_MEMORY_SLUGS.includes(s)).length;
  const origin = getOrigin(artifact.origin);

  // Opening an imagined exhibit brings its memory back from the future.
  useEffect(() => {
    if (artifact.type === "fictional") reviveMemory(artifact.slug);
  }, [artifact.slug, artifact.type]);

  const spokenLabel = [
    artifact.name[locale],
    yearLabel,
    artifact.subtitle[locale],
    `${locale === "fr" ? "Contexte" : "Context"}. ${artifact.context[locale]}`,
    `${locale === "fr" ? "Problème" : "The challenge"}. ${artifact.problem[locale]}`,
    `${locale === "fr" ? "Innovation" : "Innovation"}. ${artifact.innovation[locale]}`,
    `${locale === "fr" ? "Impact" : "Impact"}. ${artifact.impact[locale]}`,
    isFictional
      ? locale === "fr"
        ? "Cet objet est une invention imaginée."
        : "This exhibit is an imagined invention."
      : "",
  ].join(". ");

  return (
    <div className="flex min-h-screen flex-col bg-[#101827] text-white">
      <Header tone="dark" />

      <main className="flex-1">
        {/* Top Dark Detail Split — matches 04-artifact-detail.svg & 08d-mobile-objet.svg */}
        <section className="py-8 lg:py-12">
          <Container>
            <Breadcrumbs
              items={[
                {
                  label: locale === "fr" ? "Explorer" : "Explore",
                  href: "/explorer",
                },
                {
                  label: artifact.categoryLabel[locale],
                  href: exhibition
                    ? `/exhibitions/${exhibition.slug}`
                    : "/explorer",
                },
                { label: artifact.name[locale] },
              ]}
            />

            <div className="mt-8 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
              {/* Left Visual Column */}
              <div className="lg:col-span-6">
                <div className="relative overflow-hidden rounded-[4px] border border-[#27364B]">
                  <ImagePlaceholder
                    imageId={artifact.imageId}
                    className="h-[320px] sm:h-[460px] lg:h-[680px] w-full"
                  />
                  <div className="absolute left-5 top-5 z-10">
                    <ClassificationBadge type={artifact.type} withTooltip />
                  </div>
                  <div className="absolute bottom-5 left-5 z-10">
                    <MemoryChip artifact={artifact} />
                  </div>
                </div>
              </div>

              {/* Right Details Column */}
              <div className="lg:col-span-6">
                <p
                  className="text-[12px] font-bold uppercase tracking-[0.2em] sm:text-[13px]"
                  style={{ color: isFictional ? "#8EDCE8" : "#D9B66F" }}
                >
                  {isFictional
                    ? locale === "fr"
                      ? `EXPOSITION FICTIVE · ${yearLabel}`
                      : `IMAGINED EXHIBITION · ${yearLabel}`
                    : locale === "fr"
                    ? `RÉALISATION HISTORIQUE · ${yearLabel}`
                    : `HISTORICAL ACHIEVEMENT · ${yearLabel}`}
                </p>

                <h1 className="mt-3 font-heading text-[38px] font-semibold leading-[1.05] tracking-[-0.02em] text-white sm:text-[54px] lg:text-[64px]">
                  {artifact.name[locale]}
                </h1>
                <p className="mt-3 text-[18px] leading-[1.5] text-[#DDE3EA] sm:text-[20px]">
                  {artifact.subtitle[locale]}
                </p>

                <div className="mt-5 flex flex-wrap items-center gap-3">
                  <ReadAloudButton text={spokenLabel} />
                  <Link
                    href={`/croupier?objet=${artifact.slug}`}
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[#D9B66F]/70 px-4 text-[13px] font-semibold text-[#D9B66F] transition-colors hover:bg-[#D9B66F] hover:text-[#101827]"
                  >
                    <span aria-hidden="true">🎲</span>
                    {locale === "fr" ? "Défier le croupier sur cet objet" : "Challenge the croupier on this exhibit"}
                  </Link>
                </div>

                {isFictional && (
                  <p
                    role="status"
                    className="mt-5 flex items-start gap-2 rounded-[4px] border border-[#8EDCE8]/50 bg-[#8EDCE8]/10 p-3 text-[14px] text-[#8EDCE8]"
                  >
                    <Sparkles className="mt-1 h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>
                      {locale === "fr"
                        ? `Souvenir du futur ravivé ! Vous en avez sauvé ${revivedCount} sur ${FUTURE_MEMORY_SLUGS.length} avant qu’ils ne s’effacent.`
                        : `Memory of the future revived! You have saved ${revivedCount} of ${FUTURE_MEMORY_SLUGS.length} before they fade away.`}{" "}
                      <Link href="/passport#souvenirs" className="font-semibold underline underline-offset-2">
                        {locale === "fr" ? "Voir mon carnet" : "See my journal"}
                      </Link>
                    </span>
                  </p>
                )}

                {/* Metadata Grid: Year / Category / Type */}
                <div className="mt-8 grid grid-cols-2 gap-4 border-b border-[#4A5A72] pb-6 sm:grid-cols-4">
                  <div>
                    <p className="text-[12px] font-bold uppercase tracking-[0.16em] text-[#D9B66F]">
                      {locale === "fr" ? "ANNÉE" : "YEAR"}
                    </p>
                    <p className="mt-2 text-[16px] font-semibold text-white">
                      {yearLabel}
                    </p>
                  </div>
                  <div>
                    <p className="text-[12px] font-bold uppercase tracking-[0.16em] text-[#D9B66F]">
                      {locale === "fr" ? "CATÉGORIE" : "CATEGORY"}
                    </p>
                    <p className="mt-2 text-[16px] font-semibold text-white">
                      {artifact.categoryLabel[locale]}
                    </p>
                  </div>
                  <div>
                    <p className="text-[12px] font-bold uppercase tracking-[0.16em] text-[#D9B66F]">
                      {locale === "fr" ? "TYPE" : "TYPE"}
                    </p>
                    <p className="mt-2 text-[16px] font-semibold text-white">
                      {isFictional
                        ? locale === "fr"
                          ? "Futur imaginé"
                          : "Imagined future"
                        : locale === "fr"
                        ? "Historique"
                        : "Historical"}
                    </p>
                  </div>
                  <div>
                    <p className="text-[12px] font-bold uppercase tracking-[0.16em] text-[#D9B66F]">
                      {locale === "fr" ? "ORIGINE" : "ORIGIN"}
                    </p>
                    <p className="mt-2" title={origin.description[locale]}>
                      <OriginBadge
                        origin={artifact.origin}
                        className="text-[16px] font-semibold text-white"
                      />
                    </p>
                  </div>
                </div>

                {/* Narrative Breakdown: Context / Problem / Innovation / Impact */}
                <div className="mt-7 space-y-6">
                  <div>
                    <h2 className="text-[12px] font-bold uppercase tracking-[0.16em] text-[#D9B66F]">
                      {locale === "fr"
                        ? "CONTEXTE ET ORIGINE"
                        : "CONTEXT & ORIGIN"}
                    </h2>
                    <p className="mt-2 text-[16px] leading-[1.6] text-white sm:text-[17px]">
                      {artifact.context[locale]}
                    </p>
                  </div>

                  <div>
                    <h2 className="text-[12px] font-bold uppercase tracking-[0.16em] text-[#D9B66F]">
                      {locale === "fr" ? "PROBLÈME" : "THE CHALLENGE"}
                    </h2>
                    <p className="mt-2 text-[16px] leading-[1.6] text-white sm:text-[17px]">
                      {artifact.problem[locale]}
                    </p>
                  </div>

                  <div>
                    <h2 className="text-[12px] font-bold uppercase tracking-[0.16em] text-[#D9B66F]">
                      {locale === "fr" ? "INNOVATION" : "INNOVATION"}
                    </h2>
                    <p className="mt-2 text-[16px] leading-[1.6] text-white sm:text-[17px]">
                      {artifact.innovation[locale]}
                    </p>
                  </div>

                  <div>
                    <h2 className="text-[12px] font-bold uppercase tracking-[0.16em] text-[#D9B66F]">
                      {locale === "fr"
                        ? "IMPACT SUR L’HUMANITÉ"
                        : "HUMAN IMPACT"}
                    </h2>
                    <p className="mt-2 text-[16px] leading-[1.6] text-white sm:text-[17px]">
                      {artifact.impact[locale]}
                    </p>
                  </div>
                </div>

                {/* Explicit Fictional or Historical Verification Box */}
                {isFictional ? (
                  <div className="mt-8 flex items-start gap-3 rounded-[4px] border border-dashed border-[#8EDCE8] bg-[#0A101B] p-4 text-[14px] font-semibold text-[#8EDCE8]">
                    <Sparkles className="mt-1 h-4 w-4 shrink-0" aria-hidden="true" />
                    <p>
                      {locale === "fr"
                        ? "Cet objet est une invention imaginée (2027–2046), pas un fait historique."
                        : "This exhibit is an imagined future invention (2027–2046), not a historical fact."}
                    </p>
                  </div>
                ) : (
                  <div className="mt-8 flex items-start gap-3 rounded-[4px] border border-[#D9B66F]/50 bg-[#0A101B] p-4 text-[14px] font-medium text-[#D9B66F]">
                    <Landmark className="mt-1 h-4 w-4 shrink-0" aria-hidden="true" />
                    <p>
                      {locale === "fr"
                        ? "Réalisation historique documentée de la période 2006–2026."
                        : "Documented historical achievement from the 2006–2026 era."}
                    </p>
                  </div>
                )}

                {exhibition && (
                  <div className="mt-7">
                    <Link
                      href={`/exhibitions/${exhibition.slug}`}
                      className="inline-flex min-h-[44px] items-center gap-2 text-[14px] font-semibold text-[#DDE3EA] hover:text-[#D9B66F]"
                    >
                      <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                      <span>
                        {locale === "fr"
                          ? `Retour à la salle : ${exhibition.title.fr}`
                          : `Back to room: ${exhibition.title.en}`}
                      </span>
                    </Link>
                  </div>
                )}
              </div>
            </div>
          </Container>
        </section>

        {/* Bottom Warm Ivory Related Artifacts — matches 04-artifact-detail.svg */}
        {relatedArtifacts.length > 0 && (
          <section className="bg-[#F3F0E8] py-14 text-[#101827] lg:py-16">
            <Container>
              <h2 className="font-heading text-[28px] font-semibold tracking-[-0.02em] text-[#101827] sm:text-[34px]">
                {locale === "fr"
                  ? "Réalisations liées"
                  : "Related achievements"}
              </h2>

              <div className="mt-7 grid grid-cols-1 gap-6 md:grid-cols-3">
                {relatedArtifacts.map((rel) => (
                  <Link
                    key={rel.id}
                    href={`/artifacts/${rel.slug}`}
                    className="group block"
                  >
                    <div className="relative overflow-hidden rounded-[4px]">
                      <ImagePlaceholder
                        imageId={rel.imageId}
                        fading={rel.type === "fictional" && !revived.includes(rel.slug)}
                        sizes="(min-width: 1024px) 33vw, 100vw"
                        className="h-[200px] w-full transition-transform duration-300 group-hover:scale-[1.02]"
                      />
                      <div className="absolute left-4 top-4 z-10">
                        <ClassificationBadge type={rel.type} />
                      </div>
                    </div>
                    <p className="mt-3 text-[16px] font-semibold text-[#101827] group-hover:text-[#7A5C17] transition-colors">
                      {rel.name[locale]} ·{" "}
                      {rel.yearDisplay ? rel.yearDisplay[locale] : rel.year}
                    </p>
                  </Link>
                ))}
              </div>
            </Container>
          </section>
        )}
      </main>

      <Footer />
    </div>
  );
}
