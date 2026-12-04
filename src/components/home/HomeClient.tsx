"use client";

import React from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowDown, ArrowRight, Award, Compass } from "lucide-react";
import { useMuseum } from "@/components/providers/MuseumProvider";
import { EXHIBITIONS, SPECIAL_MAURITANIA_ROOM } from "@/data/exhibitions";
import { getUnusualArtifacts } from "@/data/artifacts";
import { TIMELINE_PERIODS } from "@/data/timeline";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Container } from "@/components/layout/Container";
import { Button } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ImagePlaceholder } from "@/components/ui/ImagePlaceholder";
import {
  ClassificationBadge,
  ExhibitionModeBadge,
} from "@/components/ui/Badge";
import { ExhibitionCard } from "@/components/museum/ExhibitionCard";
import { AtelierInvite, DailyExhibit, TimePressesSection } from "@/components/experience/HomeExtras";
import { CroupierInvite } from "@/components/croupier/CroupierInvite";
import { useA11yPrefs } from "@/lib/a11y-prefs";

export function HomeClient() {
  const { locale } = useMuseum();
  const systemReducedMotion = useReducedMotion();
  const { reduceMotion } = useA11yPrefs();
  const shouldReduceMotion = systemReducedMotion || reduceMotion;
  const unusualPreview = getUnusualArtifacts().slice(0, 3);

  const fadeProps = shouldReduceMotion
    ? {}
    : {
        initial: { opacity: 0, y: 16 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.55, ease: "easeOut" as const },
      };

  return (
    <div className="flex min-h-screen flex-col">
      {/* HERO SECTION — matches 01-homepage.svg & 08a-mobile-accueil.svg */}
      <section className="relative overflow-hidden bg-[#101827]">
        <ImagePlaceholder
          imageId="HERO-01"
          preload
          textScrim
          className="min-h-[640px] lg:min-h-[820px]"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[#101827]/35"
          />

          <div className="relative z-20">
            <Header tone="dark" transparent />
          </div>

          <Container className="relative z-10 pb-14 pt-12 md:pb-20 md:pt-20 lg:pb-24 lg:pt-24">
            <motion.div {...fadeProps} className="max-w-4xl">
              <p className="text-[12px] font-bold uppercase tracking-[0.22em] text-[#D9B66F] sm:text-[13px]">
                {locale === "fr"
                  ? "LE MUSÉE DES RÉUSSITES DE L’HUMANITÉ · 2006–2046"
                  : "THE MUSEUM OF HUMAN ACHIEVEMENTS · 2006–2046"}
              </p>

              <h1 className="mt-5 font-heading text-[40px] font-semibold leading-[1.04] tracking-[-0.025em] text-white sm:text-[58px] lg:text-[78px] xl:text-[84px]">
                {locale === "fr" ? (
                  <>
                    40 ans.
                    <br />
                    D’innombrables réussites
                    <br />
                    <span className="text-[#D9B66F]">humaines.</span>
                  </>
                ) : (
                  <>
                    40 years.
                    <br />
                    Countless human
                    <br />
                    <span className="text-[#D9B66F]">achievements.</span>
                  </>
                )}
              </h1>

              <p className="mt-6 max-w-2xl text-[16px] leading-[1.6] text-[#DDE3EA] sm:text-[19px]">
                {locale === "fr"
                  ? "Voyagez à travers quatre décennies d’ingéniosité humaine, découvrez des innovations extraordinaires et explorez le futur que nous avons imaginé."
                  : "Journey across four decades of human ingenuity, discover extraordinary breakthroughs, and explore the future we have imagined."}
              </p>

              <div className="mt-9 flex flex-col gap-4 sm:flex-row sm:items-center">
                <Button href="/explorer" variant="primary" size="lg">
                  {locale === "fr" ? "EXPLORER LE MUSÉE" : "EXPLORE THE MUSEUM"}
                </Button>
                <Button href="/about" variant="outline-light" size="lg">
                  {locale === "fr"
                    ? "DÉCOUVRIR NOTRE HISTOIRE"
                    : "DISCOVER OUR STORY"}
                </Button>
              </div>

              <a
                href="#introduction"
                className="mt-10 hidden items-center gap-2 text-[13px] text-[#B8C0CC] transition-colors hover:text-[#D9B66F] md:inline-flex"
              >
                <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
                <span>
                  {locale === "fr" ? "Faites défiler" : "Scroll to explore"}
                </span>
              </a>
            </motion.div>
          </Container>
        </ImagePlaceholder>
      </section>

      <TimePressesSection />
      <CroupierInvite />

      {/* INTRODUCTION — Warm Ivory (#F3F0E8) */}
      <section
        id="introduction"
        className="bg-[#F3F0E8] py-16 text-[#101827] lg:py-24"
      >
        <Container>
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-6">
              <p className="text-[12px] font-bold uppercase tracking-[0.2em] text-[#7A5C17]">
                INTRODUCTION
              </p>
              <h2 className="mt-4 font-heading text-[32px] font-semibold leading-[1.12] tracking-[-0.02em] text-[#101827] sm:text-[40px] lg:text-[44px]">
                {locale === "fr" ? (
                  <>
                    Hier a façonné le monde.
                    <br />
                    Aujourd’hui imagine demain.
                  </>
                ) : (
                  <>
                    Yesterday shaped the world.
                    <br />
                    Today imagines tomorrow.
                  </>
                )}
              </h2>
            </div>

            <div className="lg:col-span-6">
              <p className="text-[17px] leading-[1.65] text-[#44505F] sm:text-[18px]">
                {locale === "fr"
                  ? "2006–2026 : des réussites réelles, documentées. 2027–2046 : des expositions imaginées, toujours signalées comme telles. Deux modes de visite : guidée, ou libre."
                  : "2006–2026: real, documented achievements. 2027–2046: imagined exhibitions, always clearly labeled as fiction. Two ways to visit: guided or self-paced."}
              </p>
              <div className="mt-7 flex flex-wrap items-center gap-3">
                <ClassificationBadge type="historical" />
                <ClassificationBadge type="fictional" withTooltip />
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* SIX FEATURED EXHIBITION ROOMS — Deep Space (#101827) */}
      <section className="bg-[#101827] py-16 lg:py-24">
        <Container>
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <SectionHeading
              eyebrow={locale === "fr" ? "SALLES À LA UNE" : "FEATURED ROOMS"}
              title={
                locale === "fr"
                  ? "Six mondes, un seul musée"
                  : "Six worlds, one museum"
              }
              tone="dark"
            />
            <Link
              href="/exhibitions/mauritanie"
              className="inline-flex min-h-[44px] items-center gap-2 text-[14px] font-semibold text-[#D9B66F] hover:underline"
            >
              <span>
                {locale === "fr"
                  ? `Salle spéciale : ${SPECIAL_MAURITANIA_ROOM.shortTitle.fr}`
                  : `Special Room: ${SPECIAL_MAURITANIA_ROOM.shortTitle.en}`}
              </span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {EXHIBITIONS.map((room) => (
              <ExhibitionCard key={room.id} exhibition={room} />
            ))}
          </div>
        </Container>
      </section>

      <DailyExhibit />

      {/* UNUSUAL COLLECTION PREVIEW — Deep Space (#101827) */}
      <section className="border-t border-[#27364B]/60 bg-[#101827] py-14 lg:py-20">
        <Container>
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <SectionHeading
              eyebrow={
                locale === "fr" ? "COLLECTION INSOLITE" : "UNUSUAL COLLECTION"
              }
              title={
                locale === "fr"
                  ? "Des objets que l’on n’attend pas"
                  : "Unexpected objects of ingenuity"
              }
              tone="dark"
            />
            <Link
              href="/unusual"
              className="inline-flex min-h-[44px] items-center gap-2 text-[14px] font-bold text-[#D9B66F] hover:underline"
            >
              <span>{locale === "fr" ? "Tout voir" : "View all"}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
            {unusualPreview.map((item) => (
              <Link
                key={item.id}
                href={`/artifacts/${item.slug}`}
                className="group block overflow-hidden rounded-[4px] border border-[#27364B] bg-[#0A101B]/40 transition-transform duration-300 hover:-translate-y-1 hover:border-[#D9B66F]/60"
              >
                <div className="relative">
                  <ImagePlaceholder
                    imageId={item.imageId}
                    className="h-[170px] w-full"
                  />
                  <div className="absolute left-4 top-4 z-10">
                    <ClassificationBadge type={item.type} />
                  </div>
                </div>
                <div className="p-4">
                  <h3 className="font-heading text-[17px] font-semibold text-white group-hover:text-[#D9B66F] transition-colors">
                    {item.name[locale]}
                  </h3>
                  <p className="mt-1 text-[13px] text-[#B8C0CC]">
                    {item.yearDisplay ? item.yearDisplay[locale] : item.year} ·{" "}
                    {item.categoryLabel[locale]}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </Container>
      </section>

      {/* PERMANENT VS EPHEMERAL — Warm Ivory (#F3F0E8) */}
      <section className="bg-[#F3F0E8] py-16 text-[#101827] lg:py-20">
        <Container>
          <SectionHeading
            eyebrow={locale === "fr" ? "EXPOSITIONS" : "EXHIBITIONS"}
            title={
              locale === "fr"
                ? "Permanentes ou éphémères"
                : "Permanent or ephemeral"
            }
            tone="ivory"
          />

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
            <div className="flex flex-col justify-between rounded-[4px] border border-[#D9D2C0] bg-white p-7">
              <div>
                <ExhibitionModeBadge mode="permanent" />
                <h3 className="mt-5 font-heading text-[26px] font-semibold tracking-[-0.015em] text-[#101827]">
                  {locale === "fr"
                    ? "Le socle du musée"
                    : "The core of the museum"}
                </h3>
                <p className="mt-3 text-[15px] leading-[1.6] text-[#44505F]">
                  {locale === "fr"
                    ? "Énergies, santé, Internet : les grandes réussites à (re)voir à tout moment."
                    : "Clean energy, medicine, the Internet: enduring achievements to revisit anytime."}
                </p>
              </div>
              <Link
                href="/exhibitions#permanent"
                className="mt-6 inline-flex min-h-[44px] items-center gap-2 text-[14px] font-bold text-[#7A5C17] hover:underline"
              >
                <span>
                  {locale === "fr"
                    ? "Voir les permanentes"
                    : "Explore permanent exhibitions"}
                </span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>

            <div className="flex flex-col justify-between rounded-[4px] border border-[#D9D2C0] bg-white p-7">
              <div>
                <ExhibitionModeBadge mode="ephemeral" />
                <h3 className="mt-5 font-heading text-[26px] font-semibold tracking-[-0.015em] text-[#101827]">
                  {locale === "fr"
                    ? "À voir avant la fin"
                    : "See them before they close"}
                </h3>
                <p className="mt-3 text-[15px] leading-[1.6] text-[#44505F]">
                  {locale === "fr"
                    ? "Voix de l’Humanité, Eaux du désert, Innovations 2046 : des éditions limitées."
                    : "Voices of Humanity, Waters of the Desert, 2046 Innovations: seasonal editions."}
                </p>
              </div>
              <Link
                href="/exhibitions#ephemeral"
                className="mt-6 inline-flex min-h-[44px] items-center gap-2 text-[14px] font-bold text-[#7A5C17] hover:underline"
              >
                <span>
                  {locale === "fr"
                    ? "Voir les éphémères"
                    : "Explore ephemeral exhibitions"}
                </span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </Container>
      </section>

      {/* TIMELINE PREVIEW — Slate Blue (#27364B) */}
      <section className="bg-[#27364B] py-16 text-white lg:py-20">
        <Container>
          <p className="text-[12px] font-bold uppercase tracking-[0.2em] text-[#D9B66F]">
            {locale === "fr" ? "APERÇU DE LA CHRONOLOGIE" : "TIMELINE PREVIEW"}
          </p>

          <div className="relative mt-10">
            <div
              aria-hidden="true"
              className="absolute left-0 right-0 top-[54px] hidden h-[2px] bg-[#D9B66F] md:block"
            />
            <div className="grid grid-cols-1 gap-8 md:grid-cols-4 md:gap-6">
              {TIMELINE_PERIODS.map((period) => {
                const isFictional = period.type === "fictional";
                return (
                  <Link
                    key={period.id}
                    href={`/timeline?year=${period.startYear}`}
                    className="group relative flex flex-col items-start rounded-[4px] border border-white/10 bg-[#101827]/35 p-5 transition-colors hover:border-[#D9B66F] md:border-0 md:bg-transparent md:p-0"
                  >
                    <span className="font-heading text-[32px] font-semibold tracking-[-0.02em] text-white group-hover:text-[#D9B66F] transition-colors">
                      {period.startYear}
                    </span>
                    <span
                      aria-hidden="true"
                      className="my-3 hidden h-[18px] w-[18px] rounded-full border-2 border-[#101827] md:block"
                      style={{
                        backgroundColor: isFictional ? "#8EDCE8" : "#D9B66F",
                      }}
                    />
                    <span className="text-[15px] font-semibold text-white">
                      {period.title[locale]}
                    </span>
                    <span
                      className="mt-1 text-[13px] font-semibold"
                      style={{
                        color: isFictional ? "#8EDCE8" : "#D9B66F",
                      }}
                    >
                      {period.subtitle[locale]}
                    </span>
                  </Link>
                );
              })}
            </div>
          </div>

          <div className="mt-10">
            <Button href="/timeline" variant="outline-light" size="lg">
              {locale === "fr"
                ? "OUVRIR LA CHRONOLOGIE"
                : "OPEN FULL TIMELINE"}
            </Button>
          </div>
        </Container>
      </section>

      {/* GUIDED TOUR INVITATION + PASSPORT — Warm Ivory (#F3F0E8) */}
      <section className="bg-[#F3F0E8] py-16 text-[#101827] lg:py-24">
        <Container className="text-center">
          <h2 className="font-heading text-[32px] font-semibold tracking-[-0.02em] text-[#101827] sm:text-[40px]">
            {locale === "fr"
              ? "Commencer la visite guidée ?"
              : "Start the guided tour?"}
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-[16px] text-[#44505F] sm:text-[18px]">
            {locale === "fr"
              ? "Un parcours recommandé en 5 étapes — quittez-le à tout moment."
              : "A recommended 5-step journey — exit or pause at any time."}
          </p>

          <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Button href="/guided-tour" variant="primary" size="lg">
              {locale === "fr" ? "VISITE GUIDÉE" : "GUIDED TOUR"}
            </Button>
            <Button href="/explorer" variant="outline-dark" size="lg">
              <Compass className="h-4 w-4" aria-hidden="true" />
              <span>
                {locale === "fr" ? "EXPLORATION LIBRE" : "FREE EXPLORATION"}
              </span>
            </Button>
            <Button href="/passport" variant="outline-dark" size="lg">
              <Award className="h-4 w-4" aria-hidden="true" />
              <span>
                {locale === "fr" ? "QUIZ & PASSEPORT" : "QUIZ & PASSPORT"}
              </span>
            </Button>
          </div>
        </Container>
      </section>

      <AtelierInvite />

      {/* CLOSING MESSAGE — Deep Space (#101827) */}
      <section className="bg-[#101827] py-16 text-center text-white lg:py-24">
        <Container>
          <blockquote className="mx-auto max-w-4xl font-heading text-[24px] font-semibold leading-[1.3] tracking-[-0.015em] text-white sm:text-[30px]">
            {locale === "fr"
              ? "« Le futur découvert hier est celui que vous pouvez construire aujourd’hui. »"
              : "“The future discovered yesterday is the one you can build today.”"}
          </blockquote>
          <p className="mt-5 text-[14px] text-[#D9B66F]">
            {locale === "fr"
              ? "Message de clôture du musée"
              : "Museum closing message"}
          </p>
        </Container>
      </section>

      <Footer />
    </div>
  );
}
