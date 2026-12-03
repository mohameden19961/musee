"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useMuseum } from "@/components/providers/MuseumProvider";
import { ALL_EXHIBITIONS, EXHIBITIONS } from "@/data/exhibitions";
import { ARTIFACTS } from "@/data/artifacts";
import { CATEGORIES, ORIGINS } from "@/lib/constants";
import { ORIGIN_ICONS } from "@/components/experience/OriginBadge";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Container } from "@/components/layout/Container";
import { SearchInput } from "@/components/ui/SearchInput";
import { ExhibitionCard } from "@/components/museum/ExhibitionCard";
import { ArtifactCard } from "@/components/artifacts/ArtifactCard";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";
import type { CategorySlug, InnovationOrigin } from "@/types/museum";

type TypeFilter = "all" | "permanent" | "ephemeral" | "unusual";

export function ExplorerClient() {
  const { locale } = useMuseum();
  const [query, setQuery] = useState("");
  const [categoryFilter, setCategoryFilter] = useState<"all" | CategorySlug>("all");
  const [typeFilter, setTypeFilter] = useState<TypeFilter>("all");
  const [originFilter, setOriginFilter] = useState<"all" | InnovationOrigin>("all");

  const normalizedQuery = query.trim().toLowerCase();

  const filteredExhibitions = useMemo(() => {
    // Origins describe individual achievements, not rooms.
    if (typeFilter === "unusual" || originFilter !== "all") return [];
    const baseList = normalizedQuery || categoryFilter !== "all" || typeFilter === "ephemeral"
      ? ALL_EXHIBITIONS
      : EXHIBITIONS;

    return baseList.filter((room) => {
      if (categoryFilter !== "all" && room.category !== categoryFilter) {
        return false;
      }
      if (typeFilter === "permanent" && room.mode !== "permanent") {
        return false;
      }
      if (typeFilter === "ephemeral" && room.mode !== "ephemeral") {
        return false;
      }
      if (!normalizedQuery) return true;

      const haystack = [
        room.title.fr,
        room.title.en,
        room.description.fr,
        room.description.en,
        room.intro.fr,
        room.intro.en,
      ]
        .join(" ")
        .toLowerCase();

      const hasMatchingArtifact = room.artifactSlugs.some((slug) => {
        const art = ARTIFACTS.find((a) => a.slug === slug);
        if (!art) return false;
        return (
          art.name.fr.toLowerCase().includes(normalizedQuery) ||
          art.name.en.toLowerCase().includes(normalizedQuery) ||
          art.shortDescription.fr.toLowerCase().includes(normalizedQuery) ||
          art.shortDescription.en.toLowerCase().includes(normalizedQuery) ||
          String(art.year).includes(normalizedQuery)
        );
      });

      return haystack.includes(normalizedQuery) || hasMatchingArtifact;
    });
  }, [categoryFilter, typeFilter, originFilter, normalizedQuery]);

  const matchingArtifacts = useMemo(() => {
    if (!normalizedQuery && typeFilter !== "unusual" && originFilter === "all") return [];
    return ARTIFACTS.filter((art) => {
      if (typeFilter === "unusual" && !art.isUnusual) return false;
      if (originFilter !== "all" && art.origin !== originFilter) return false;
      if (categoryFilter !== "all" && art.category !== categoryFilter) {
        return false;
      }
      if (!normalizedQuery) return true;
      const haystack = [
        art.name.fr,
        art.name.en,
        art.shortDescription.fr,
        art.shortDescription.en,
        art.subtitle.fr,
        art.subtitle.en,
        String(art.year),
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(normalizedQuery);
    });
  }, [categoryFilter, typeFilter, originFilter, normalizedQuery]);

  const resetFilters = () => {
    setQuery("");
    setCategoryFilter("all");
    setTypeFilter("all");
    setOriginFilter("all");
  };

  const filtersActive =
    query !== "" || categoryFilter !== "all" || typeFilter !== "all" || originFilter !== "all";

  const hasResults =
    filteredExhibitions.length > 0 || matchingArtifacts.length > 0;

  return (
    <div className="flex min-h-screen flex-col bg-[#101827] text-white">
      <Header tone="dark" />

      <main className="flex-1 pb-20 pt-10 lg:pt-14">
        <Container>
          {/* Page Header */}
          <div className="max-w-3xl">
            <p className="text-[12px] font-bold uppercase tracking-[0.2em] text-[#D9B66F]">
              {locale === "fr" ? "EXPLORER" : "EXPLORE"}
            </p>
            <h1 className="mt-3 font-heading text-[36px] font-semibold leading-[1.08] tracking-[-0.02em] text-white md:text-[48px] lg:text-[64px]">
              {locale === "fr" ? "Explorez le musée" : "Explore the museum"}
            </h1>
            <p className="mt-4 text-[16px] leading-[1.6] text-[#DDE3EA] sm:text-[18px]">
              {locale === "fr"
                ? "Six salles thématiques, chacune avec sa propre atmosphère. Filtrez par domaine ou cherchez une réussite précise."
                : "Six thematic exhibition rooms, each with its own atmosphere. Filter by discipline or search for a specific achievement."}
            </p>
          </div>

          {/* Search & Category Pills — matches 02, 08b, 12 */}
          <div className="mt-8 flex flex-col gap-5">
            <div className="flex flex-col gap-4 lg:flex-row lg:items-center">
              <SearchInput
                value={query}
                onChange={setQuery}
                placeholder={
                  locale === "fr"
                    ? "Rechercher une salle ou une réussite"
                    : "Search a room or achievement"
                }
                ariaLabel={
                  locale === "fr"
                    ? "Rechercher une salle ou une réussite"
                    : "Search a room or achievement"
                }
                className="w-full lg:max-w-[380px] shrink-0"
              />

              <div
                role="group"
                aria-label={
                  locale === "fr" ? "Filtres par domaine" : "Category filters"
                }
                className="flex flex-wrap items-center gap-3"
              >
                <button
                  type="button"
                  onClick={() => setCategoryFilter("all")}
                  aria-pressed={categoryFilter === "all"}
                  className={cn(
                    "min-h-[44px] rounded-full px-5 text-[13px] transition-colors cursor-pointer",
                    categoryFilter === "all"
                      ? "bg-[#D9B66F] font-bold text-[#101827]"
                      : "border border-[#8791A0] text-white hover:border-[#D9B66F]"
                  )}
                >
                  {locale === "fr" ? "Toutes" : "All"}
                </button>
                {CATEGORIES.map((cat) => {
                  const active = categoryFilter === cat.slug;
                  return (
                    <button
                      key={cat.slug}
                      type="button"
                      onClick={() => setCategoryFilter(cat.slug)}
                      aria-pressed={active}
                      className={cn(
                        "min-h-[44px] rounded-full px-4 text-[13px] transition-colors cursor-pointer",
                        active
                          ? "bg-[#D9B66F] font-bold text-[#101827]"
                          : "border border-[#8791A0] text-white hover:border-[#D9B66F]"
                      )}
                    >
                      <span className="hidden sm:inline">{cat.label[locale]}</span>
                      <span className="sm:hidden">{cat.shortLabel[locale]}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Type d'exposition filter row */}
            <div className="flex flex-wrap items-center gap-3">
              <span className="text-[12px] font-bold uppercase tracking-[0.16em] text-[#D9B66F]">
                {locale === "fr" ? "TYPE D’EXPOSITION" : "EXHIBITION TYPE"}
              </span>
              {(
                [
                  { id: "all", label: { fr: "Toutes", en: "All" } },
                  { id: "permanent", label: { fr: "Permanentes", en: "Permanent" } },
                  { id: "ephemeral", label: { fr: "Éphémères", en: "Ephemeral" } },
                  { id: "unusual", label: { fr: "Insolites", en: "Unusual" } },
                ] as const
              ).map((item) => {
                const active = typeFilter === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setTypeFilter(item.id)}
                    aria-pressed={active}
                    className={cn(
                      "min-h-[44px] rounded-full px-5 text-[13px] transition-colors cursor-pointer sm:min-h-[38px]",
                      active
                        ? "bg-[#D9B66F] font-bold text-[#101827]"
                        : "border border-[#8791A0] text-white hover:border-[#D9B66F]"
                    )}
                  >
                    {item.label[locale]}
                  </button>
                );
              })}
            </div>

            {/* Who made it happen? — origins named in the 2026 brief */}
            <div
              role="group"
              aria-label={locale === "fr" ? "Filtrer par origine" : "Filter by origin"}
              className="flex flex-wrap items-center gap-3"
            >
              <span className="text-[12px] font-bold uppercase tracking-[0.16em] text-[#D9B66F]">
                {locale === "fr" ? "QUI L’A RENDU POSSIBLE ?" : "WHO MADE IT HAPPEN?"}
              </span>
              <button
                type="button"
                onClick={() => setOriginFilter("all")}
                aria-pressed={originFilter === "all"}
                className={cn(
                  "min-h-[44px] rounded-full px-5 text-[13px] transition-colors cursor-pointer sm:min-h-[38px]",
                  originFilter === "all"
                    ? "bg-[#8EDCE8] font-bold text-[#101827]"
                    : "border border-[#8791A0] text-white hover:border-[#8EDCE8]"
                )}
              >
                {locale === "fr" ? "Tous" : "All"}
              </button>
              {ORIGINS.map((o) => {
                const active = originFilter === o.slug;
                const Icon = ORIGIN_ICONS[o.slug];
                return (
                  <button
                    key={o.slug}
                    type="button"
                    onClick={() => setOriginFilter(active ? "all" : o.slug)}
                    aria-pressed={active}
                    title={o.description[locale]}
                    className={cn(
                      "inline-flex min-h-[44px] items-center gap-2 rounded-full px-4 text-[13px] transition-colors cursor-pointer sm:min-h-[38px]",
                      active
                        ? "bg-[#8EDCE8] font-bold text-[#101827]"
                        : "border border-[#8791A0] text-white hover:border-[#8EDCE8]"
                    )}
                  >
                    <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                    {o.label[locale]}
                  </button>
                );
              })}
            </div>
            {originFilter !== "all" && (
              <p className="text-[14px] text-[#DDE3EA]" aria-live="polite">
                {ORIGINS.find((o) => o.slug === originFilter)?.description[locale]}
              </p>
            )}
          </div>

          {/* System status (Nielsen #1): live result count + one-click reset */}
          <div className="mt-8 flex min-h-[44px] flex-wrap items-center justify-between gap-4 border-b border-[#27364B] pb-4">
            <p role="status" className="text-[14px] font-semibold text-[#DDE3EA]">
              {locale === "fr"
                ? `${filteredExhibitions.length} salle${filteredExhibitions.length > 1 ? "s" : ""}${filtersActive ? ` · ${matchingArtifacts.length} objet${matchingArtifacts.length > 1 ? "s" : ""}` : ""}`
                : `${filteredExhibitions.length} room${filteredExhibitions.length === 1 ? "" : "s"}${filtersActive ? ` · ${matchingArtifacts.length} exhibit${matchingArtifacts.length === 1 ? "" : "s"}` : ""}`}
            </p>
            {filtersActive && (
              <button
                type="button"
                onClick={resetFilters}
                className="inline-flex min-h-[44px] cursor-pointer items-center px-2 text-[14px] font-semibold text-[#D9B66F] underline-offset-4 hover:underline"
              >
                {locale === "fr" ? "Effacer les filtres" : "Clear filters"}
              </button>
            )}
          </div>

          {/* Results Grid or Empty State */}
          {!hasResults ? (
            <div className="mt-12 rounded-[8px] border border-dashed border-[#4A5A72] px-6 py-16 text-center">
              <h2 className="font-heading text-[22px] font-bold text-white">
                {locale === "fr" ? "Aucun résultat" : "No results found"}
              </h2>
              <p className="mt-2 text-[14px] text-[#B8C0CC]">
                {locale === "fr"
                  ? "Essayez un autre domaine ou une autre année."
                  : "Try another category, keyword, or year."}
              </p>
              <div className="mt-6">
                <Button onClick={resetFilters} variant="outline-light" size="md">
                  {locale === "fr" ? "RÉINITIALISER" : "RESET FILTERS"}
                </Button>
              </div>
            </div>
          ) : (
            <>
              {filteredExhibitions.length > 0 && (
                <section aria-label={locale === "fr" ? "Salles" : "Rooms"} className="mt-10">
                  <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                    {filteredExhibitions.map((room) => (
                      <ExhibitionCard key={room.id} exhibition={room} />
                    ))}
                  </div>
                </section>
              )}

              {matchingArtifacts.length > 0 && (
                <section
                  aria-label={
                    locale === "fr" ? "Objets et réussites" : "Artifacts"
                  }
                  className="mt-14"
                >
                  <div className="flex items-center justify-between gap-4">
                    <h2 className="font-heading text-[24px] font-semibold text-white">
                      {typeFilter === "unusual"
                        ? locale === "fr"
                          ? "Collection insolite"
                          : "Unusual Collection"
                        : locale === "fr"
                        ? "Objets correspondants"
                        : "Matching artifacts"}
                    </h2>
                    {typeFilter === "unusual" && (
                      <Link
                        href="/unusual"
                        className="inline-flex items-center gap-2 text-[14px] font-bold text-[#D9B66F] hover:underline"
                      >
                        <span>
                          {locale === "fr" ? "Page dédiée" : "Dedicated view"}
                        </span>
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </Link>
                    )}
                  </div>
                  <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                    {matchingArtifacts.map((artifact) => (
                      <ArtifactCard
                        key={artifact.id}
                        artifact={artifact}
                        surface="dark"
                      />
                    ))}
                  </div>
                </section>
              )}
            </>
          )}

          {/* Special Curatorial Wings Shortcuts */}
          <div className="mt-14 grid grid-cols-1 gap-4 border-t border-[#27364B] pt-10 md:grid-cols-3">
            <Link
              href="/exhibitions/mauritanie"
              className="flex min-h-[44px] items-center justify-between rounded-[4px] border border-[#4A3320] bg-[#27364B]/40 p-5 transition-colors hover:border-[#D9B66F]"
            >
              <div>
                <p className="text-[12px] font-bold uppercase tracking-[0.16em] text-[#D9B66F]">
                  {locale === "fr" ? "SALLE SPÉCIALE" : "SPECIAL ROOM"}
                </p>
                <p className="mt-1 font-heading text-[18px] font-semibold text-white">
                  {locale === "fr"
                    ? "Mauritanie : contributions à l’humanité"
                    : "Mauritania: Contributions to Humanity"}
                </p>
              </div>
              <ArrowRight className="h-5 w-5 shrink-0 text-[#D9B66F]" aria-hidden="true" />
            </Link>

            <Link
              href="/unusual"
              className="flex min-h-[44px] items-center justify-between rounded-[4px] border border-[#27364B] bg-[#27364B]/40 p-5 transition-colors hover:border-[#D9B66F]"
            >
              <div>
                <p className="text-[12px] font-bold uppercase tracking-[0.16em] text-[#8EDCE8]">
                  {locale === "fr" ? "COLLECTION INSOLITE" : "UNUSUAL COLLECTION"}
                </p>
                <p className="mt-1 font-heading text-[18px] font-semibold text-white">
                  {locale === "fr"
                    ? "Des objets que l’on n’attend pas"
                    : "Unexpected objects"}
                </p>
              </div>
              <ArrowRight className="h-5 w-5 shrink-0 text-[#8EDCE8]" aria-hidden="true" />
            </Link>

            <Link
              href="/passport"
              className="flex min-h-[44px] items-center justify-between rounded-[4px] border border-[#27364B] bg-[#27364B]/40 p-5 transition-colors hover:border-[#D9B66F]"
            >
              <div>
                <p className="text-[12px] font-bold uppercase tracking-[0.16em] text-[#D9B66F]">
                  {locale === "fr" ? "INTERACTIF" : "INTERACTIVE"}
                </p>
                <p className="mt-1 font-heading text-[18px] font-semibold text-white">
                  {locale === "fr"
                    ? "Quiz du musée & Passeport"
                    : "Museum Quiz & Passport"}
                </p>
              </div>
              <ArrowRight className="h-5 w-5 shrink-0 text-[#D9B66F]" aria-hidden="true" />
            </Link>
          </div>
        </Container>
      </main>

      <Footer />
    </div>
  );
}
