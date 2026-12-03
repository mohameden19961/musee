"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { useMuseum } from "@/components/providers/MuseumProvider";
import { TIMELINE_MILESTONES, TIMELINE_PERIODS } from "@/data/timeline";
import { CATEGORIES } from "@/lib/constants";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Container } from "@/components/layout/Container";
import { ImagePlaceholder } from "@/components/ui/ImagePlaceholder";
import { ClassificationBadge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";
import type { CategorySlug } from "@/types/museum";

const ALL_YEARS = Array.from({ length: 41 }, (_, i) => 2006 + i);
const MILESTONE_YEARS = new Set(TIMELINE_MILESTONES.map((m) => m.year));

export function TimelineClient() {
  const { locale } = useMuseum();
  const searchParams = useSearchParams();
  const yearParamRaw = searchParams.get("year");
  const initialYearParam = Number(yearParamRaw);
  const urlYear =
    initialYearParam >= 2006 && initialYearParam <= 2046
      ? initialYearParam
      : 2042;

  const [override, setOverride] = useState<{
    param: string | null;
    year: number;
    mode: "year" | "period";
  } | null>(null);
  const [categoryFilter, setCategoryFilter] = useState<"all" | CategorySlug>(
    "all"
  );

  const selectedYear =
    override && override.param === yearParamRaw ? override.year : urlYear;
  const viewMode =
    override && override.param === yearParamRaw ? override.mode : "year";

  const setSelectedYear = (year: number) => {
    setOverride({ param: yearParamRaw, year, mode: "year" });
  };
  const setViewMode = (
    updater: "year" | "period" | ((prev: "year" | "period") => "year" | "period")
  ) => {
    const nextMode =
      typeof updater === "function" ? updater(viewMode) : updater;
    setOverride({ param: yearParamRaw, year: selectedYear, mode: nextMode });
  };

  const activePeriod = useMemo(
    () =>
      TIMELINE_PERIODS.find(
        (p) => selectedYear >= p.startYear && selectedYear <= p.endYear
      ) ?? TIMELINE_PERIODS[3],
    [selectedYear]
  );

  const visibleMilestones = useMemo(() => {
    return TIMELINE_MILESTONES.filter((m) => {
      if (categoryFilter !== "all" && m.category !== categoryFilter) {
        return false;
      }
      if (viewMode === "period") {
        return m.periodId === activePeriod.id;
      }
      return m.year === selectedYear;
    });
  }, [activePeriod.id, categoryFilter, selectedYear, viewMode]);

  const selectPeriod = (periodId: string) => {
    const period = TIMELINE_PERIODS.find((p) => p.id === periodId);
    if (!period) return;
    const firstMilestone = TIMELINE_MILESTONES.find(
      (m) => m.periodId === period.id
    );
    setOverride({
      param: yearParamRaw,
      year: firstMilestone ? firstMilestone.year : period.startYear,
      mode: "period",
    });
  };

  return (
    <div className="flex min-h-screen flex-col bg-[#101827] text-white">
      <Header tone="dark" />

      <main className="flex-1 pb-20 pt-10 lg:pt-14">
        <Container>
          {/* Header */}
          <p className="text-[12px] font-bold uppercase tracking-[0.2em] text-[#D9B66F]">
            {locale === "fr" ? "CHRONOLOGIE" : "TIMELINE"}
          </p>
          <h1 className="mt-3 font-heading text-[36px] font-semibold leading-[1.06] tracking-[-0.02em] text-white sm:text-[52px] lg:text-[64px]">
            2006 — 2046
          </h1>
          <p className="mt-3 text-[15px] text-[#B8C0CC] sm:text-[16px]">
            {locale === "fr"
              ? "Périodes narratives proposées par le musée, pas des classifications officielles."
              : "Storytelling eras curated by the museum, not official historical classifications."}
          </p>

          {/* 4 Narrative Period Cards — matches 05-timeline.svg */}
          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {TIMELINE_PERIODS.map((period) => {
              const isSelected = activePeriod.id === period.id;
              const isFictional = period.type === "fictional";
              return (
                <button
                  key={period.id}
                  type="button"
                  onClick={() => selectPeriod(period.id)}
                  className={cn(
                    "flex min-h-[76px] flex-col items-start justify-center rounded-[4px] bg-[#27364B] p-4 text-left transition-all cursor-pointer",
                    isFictional
                      ? "border-2 border-dashed border-[#8EDCE8]"
                      : "border-2 border-[#D9B66F]",
                    isSelected
                      ? "ring-2 ring-white/40 brightness-110"
                      : "opacity-80 hover:opacity-100"
                  )}
                >
                  <span
                    className="text-[16px] font-bold"
                    style={{ color: isFictional ? "#8EDCE8" : "#D9B66F" }}
                  >
                    {period.range}
                  </span>
                  <span className="mt-1 text-[14px] text-white">
                    {period.title[locale]}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Interactive 2006–2046 Ruler (Desktop/Tablet) & Quick Year Nodes (Mobile 08e) */}
          <div className="mt-10">
            <div className="hidden md:block">
              <div className="relative flex items-center justify-between pt-7 pb-4">
                <div
                  aria-hidden="true"
                  className="absolute left-0 right-0 top-[46px] h-[2px] bg-[#4A5A72]"
                />
                {ALL_YEARS.map((year) => {
                  const isFuture = year >= 2027;
                  const isActive = year === selectedYear;
                  const hasMilestone = MILESTONE_YEARS.has(year);
                  const showLabel =
                    year === 2006 ||
                    year === 2011 ||
                    year === 2016 ||
                    year === 2021 ||
                    year === 2026 ||
                    year === 2031 ||
                    year === 2036 ||
                    year === 2041 ||
                    year === 2046 ||
                    isActive;

                  return (
                    <button
                      key={year}
                      type="button"
                      onClick={() => {
                        setSelectedYear(year);
                        setViewMode("year");
                      }}
                      aria-label={`${locale === "fr" ? "Année" : "Year"} ${year}`}
                      aria-pressed={isActive}
                      className="group relative z-10 flex min-h-[44px] flex-col items-center justify-center px-1 cursor-pointer"
                    >
                      {isActive && (
                        <span
                          className="absolute -top-6 text-[13px] font-bold"
                          style={{ color: isFuture ? "#8EDCE8" : "#D9B66F" }}
                        >
                          {year}
                        </span>
                      )}
                      <span
                        className={cn(
                          "block transition-all",
                          isActive
                            ? "h-6 w-6 rounded-full border-[3px] border-white"
                            : hasMilestone
                            ? "h-5 w-[3px] group-hover:scale-y-125"
                            : "h-3.5 w-[1.5px] opacity-60 group-hover:opacity-100"
                        )}
                        style={{
                          backgroundColor: isFuture ? "#8EDCE8" : "#D9B66F",
                        }}
                      />
                      <span
                        className={cn(
                          "mt-2 text-[12px]",
                          isActive
                            ? "font-bold text-[#8EDCE8]"
                            : showLabel
                            ? "text-white"
                            : "sr-only"
                        )}
                      >
                        {year}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Mobile Milestone Year Bar — matches 08e-mobile-chronologie.svg */}
            <div className="md:hidden">
              <div className="relative flex items-center justify-between border-b border-[#4A5A72] pb-4">
                {TIMELINE_PERIODS.map((p) => {
                  const isFuture = p.type === "fictional";
                  const isActive = activePeriod.id === p.id;
                  return (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => selectPeriod(p.id)}
                      className="flex min-h-[44px] flex-col items-center gap-2 cursor-pointer"
                    >
                      <span
                        className={cn(
                          "rounded-full transition-transform",
                          isActive ? "h-5 w-5 ring-2 ring-white" : "h-4 w-4"
                        )}
                        style={{
                          backgroundColor: isFuture ? "#8EDCE8" : "#D9B66F",
                        }}
                      />
                      <span className="text-[12px] font-semibold text-white">
                        {p.startYear}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Year vs Period toggle + Available milestone year pills */}
            <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-[12px] font-semibold text-[#B8C0CC]">
                  {locale === "fr" ? "Années clés :" : "Key years:"}
                </span>
                {Array.from(MILESTONE_YEARS)
                  .sort((a, b) => a - b)
                  .map((yr) => (
                    <button
                      key={yr}
                      type="button"
                      onClick={() => {
                        setSelectedYear(yr);
                        setViewMode("year");
                      }}
                      className={cn(
                        "min-h-[44px] min-w-[52px] rounded-full px-3 text-[13px] font-semibold transition-colors cursor-pointer",
                        viewMode === "year" && selectedYear === yr
                          ? yr >= 2027
                            ? "bg-[#8EDCE8] text-[#101827]"
                            : "bg-[#D9B66F] text-[#101827]"
                          : "border border-[#4A5A72] text-[#DDE3EA] hover:border-[#D9B66F]"
                      )}
                    >
                      {yr}
                    </button>
                  ))}
              </div>

              <button
                type="button"
                onClick={() =>
                  setViewMode((m) => (m === "year" ? "period" : "year"))
                }
                className="min-h-[44px] rounded-full border border-[#D9B66F] px-4 text-[13px] font-bold text-[#D9B66F] hover:bg-[#D9B66F]/10 cursor-pointer"
              >
                {viewMode === "year"
                  ? locale === "fr"
                    ? `Voir toute la période ${activePeriod.range}`
                    : `Show entire ${activePeriod.range} era`
                  : locale === "fr"
                  ? `Filtrer sur l’année ${selectedYear}`
                  : `Filter to year ${selectedYear}`}
              </button>
            </div>
          </div>

          {/* Category Filters — matches 05-timeline.svg */}
          <div
            role="group"
            aria-label={
              locale === "fr"
                ? "Filtrer la chronologie par catégorie"
                : "Filter timeline by category"
            }
            className="mt-7 flex flex-wrap items-center gap-3"
          >
            <button
              type="button"
              onClick={() => setCategoryFilter("all")}
              aria-pressed={categoryFilter === "all"}
              className={cn(
                "min-h-[44px] rounded-full px-6 text-[13px] transition-colors cursor-pointer sm:min-h-[40px]",
                categoryFilter === "all"
                  ? "bg-[#D9B66F] font-bold text-[#101827]"
                  : "border border-[#8791A0] text-white hover:border-[#D9B66F]"
              )}
            >
              {locale === "fr" ? "Tout" : "All"}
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
                    "min-h-[44px] rounded-full px-5 text-[13px] transition-colors cursor-pointer sm:min-h-[40px]",
                    active
                      ? "bg-[#D9B66F] font-bold text-[#101827]"
                      : "border border-[#8791A0] text-white hover:border-[#D9B66F]"
                  )}
                >
                  {cat.shortLabel[locale]}
                </button>
              );
            })}
          </div>

          {/* Active Year / Period Display */}
          <div className="mt-10">
            <h2
              className="font-heading text-[36px] font-semibold tracking-[-0.02em] sm:text-[48px]"
              style={{
                color:
                  activePeriod.type === "fictional" ? "#8EDCE8" : "#D9B66F",
              }}
            >
              {viewMode === "year"
                ? selectedYear
                : `${activePeriod.range} · ${activePeriod.title[locale]}`}
            </h2>

            {visibleMilestones.length === 0 ? (
              <div className="mt-6 rounded-[8px] border border-dashed border-[#4A5A72] p-8 text-center">
                <p className="font-heading text-[18px] font-semibold text-white">
                  {locale === "fr"
                    ? `Aucun jalon enregistré pour ${selectedYear} avec ce filtre.`
                    : `No milestone recorded for ${selectedYear} with this filter.`}
                </p>
                <div className="mt-5 flex flex-wrap justify-center gap-3">
                  <Button
                    onClick={() => setViewMode("period")}
                    variant="primary"
                    size="md"
                  >
                    {locale === "fr"
                      ? `VOIR LA PÉRIODE ${activePeriod.range}`
                      : `VIEW ${activePeriod.range} ERA`}
                  </Button>
                  <Button
                    onClick={() => setCategoryFilter("all")}
                    variant="outline-light"
                    size="md"
                  >
                    {locale === "fr" ? "TOUTES CATÉGORIES" : "ALL CATEGORIES"}
                  </Button>
                </div>
              </div>
            ) : (
              <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                {visibleMilestones.map((item) => (
                  <Link
                    key={item.id}
                    href={
                      item.artifactSlug
                        ? `/artifacts/${item.artifactSlug}`
                        : "/explorer"
                    }
                    className="group flex flex-col overflow-hidden rounded-[4px] bg-[#27364B] transition-transform duration-300 hover:-translate-y-1 hover:ring-1 hover:ring-[#D9B66F]"
                  >
                    <ImagePlaceholder
                      imageId={item.imageId}
                      className="h-[150px] w-full"
                    />
                    <div className="flex flex-1 flex-col justify-between p-5">
                      <div>
                        <ClassificationBadge type={item.type} />
                        <h3 className="mt-3 font-heading text-[22px] font-semibold text-white group-hover:text-[#D9B66F] transition-colors">
                          {item.title[locale]}
                        </h3>
                        <p className="mt-1 text-[13px] text-[#B8C0CC]">
                          {item.categoryLabel[locale]} · {item.year}
                        </p>
                        <p className="mt-3 text-[14px] leading-[1.55] text-[#DDE3EA]">
                          {item.summary[locale]}
                        </p>
                      </div>
                      <span className="mt-4 inline-flex items-center gap-2 text-[13px] font-bold text-[#D9B66F]">
                        <span>
                          {locale === "fr"
                            ? "Explorer l’objet"
                            : "Explore artifact"}
                        </span>
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </span>
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </div>

          {/* Historical Disclaimer Callout — matches 05-timeline.svg */}
          <div className="mt-12 rounded-[4px] bg-[#0A101B] p-6">
            <p className="text-[15px] font-semibold text-[#D9B66F]">
              {locale === "fr"
                ? "Jalons réels 2006–2026 : iPhone (2007) · séquençage accessible (2014) · IA générative (2022) · solaire massif"
                : "Real milestones 2006–2026: iPhone (2007) · accessible genome sequencing (2014) · generative AI (2022) · mass solar power"}
            </p>
            <p className="mt-2 text-[14px] text-[#B8C0CC]">
              {locale === "fr"
                ? "Les jalons réels et imaginés ne partagent jamais la même étiquette."
                : "Real historical milestones and imagined future concepts never share the same classification badge."}
            </p>
          </div>
        </Container>
      </main>

      <Footer />
    </div>
  );
}
