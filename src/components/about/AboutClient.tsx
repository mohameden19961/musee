"use client";

import React from "react";
import { useMuseum } from "@/components/providers/MuseumProvider";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Container } from "@/components/layout/Container";
import { ClassificationBadge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { PHOTO_CREDITS } from "@/data/photo-credits";

export function AboutClient() {
  const { locale } = useMuseum();

  const cards = [
    {
      id: "mission",
      title: { fr: "Mission", en: "Mission" },
      body: {
        fr: "Inspirer les générations actuelles et futures par les réussites humaines, scientifiques, écologiques et solidaires.",
        en: "Inspire current and future generations through human achievements in science, ecology, health, and solidarity.",
      },
    },
    {
      id: "why",
      title: { fr: "Pourquoi elles comptent", en: "Why they matter" },
      body: {
        fr: "Connaître ce qui a déjà fonctionné donne des repères concrets et aide chacun à bâtir un avenir meilleur.",
        en: "Understanding what has already succeeded provides concrete proof of what we can build together tomorrow.",
      },
    },
    {
      id: "story",
      title: { fr: "Le récit 2006–2046", en: "The 2006–2046 story" },
      body: {
        fr: "En 2026, des explorateurs reviennent d’un voyage en 2046 pour partager quatre périodes narratives, du réel documenté à l’imaginaire.",
        en: "In 2026, explorers return from 2046 to share four storytelling eras—bridging documented history and imagined possibilities.",
      },
    },
    {
      id: "distinction",
      title: { fr: "Histoire et imaginaire", en: "History & imagination" },
      body: {
        fr: "Les réalisations 2006–2026 sont historiquement vérifiées. Tout contenu 2027–2046 est clairement étiqueté « ✦ futur imaginé ».",
        en: "Achievements from 2006–2026 are historically verified. Every 2027–2046 exhibit is clearly labeled '✦ imagined future'.",
      },
    },
    {
      id: "education",
      title: { fr: "Mission éducative", en: "Educational mission" },
      body: {
        fr: "Chaque objet exposé raconte un contexte, un problème humain, une innovation concrète et son impact durable.",
        en: "Every artifact tells a clear story: its context, the human problem addressed, the innovation, and its lasting impact.",
      },
    },
    {
      id: "accessibility",
      title: { fr: "Accessibilité", en: "Accessibility" },
      body: {
        fr: "Conçu selon WCAG 2.2 AA : navigation complète au clavier, contrastes vérifiés, bilinguisme FR · EN et respect de prefers-reduced-motion.",
        en: "Built targeting WCAG 2.2 AA: full keyboard navigation, verified contrast, bilingual FR · EN toggle, and prefers-reduced-motion support.",
      },
    },
  ];

  return (
    <div className="flex min-h-screen flex-col bg-[#F3F0E8] text-[#101827]">
      <Header tone="ivory" />

      <main className="flex-1 pb-20 pt-10 lg:pt-16">
        <Container>
          <p className="text-[12px] font-bold uppercase tracking-[0.2em] text-[#7A5C17]">
            {locale === "fr" ? "À PROPOS" : "ABOUT"}
          </p>
          <h1 className="mt-3 font-heading text-[36px] font-semibold leading-[1.08] tracking-[-0.02em] text-[#101827] sm:text-[52px] lg:text-[64px]">
            {locale === "fr"
              ? "Pourquoi des réussites ?"
              : "Why celebrate achievements?"}
          </h1>

          {/* 6 Editorial Cards — matches 07-about.svg */}
          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {cards.map((card) => (
              <section
                key={card.id}
                id={card.id === "accessibility" ? "accessibility" : undefined}
                className="rounded-[4px] border border-[#D9D2C0] bg-white p-7"
              >
                <h2 className="font-heading text-[24px] font-semibold tracking-[-0.015em] text-[#101827]">
                  {card.title[locale]}
                </h2>
                <p className="mt-3 text-[16px] leading-[1.6] text-[#44505F]">
                  {card.body[locale]}
                </p>
              </section>
            ))}
          </div>

          {/* Classification Legend & Inspirational Quote */}
          <div className="mt-12 flex flex-wrap items-center gap-3">
            <ClassificationBadge type="historical" />
            <ClassificationBadge type="fictional" withTooltip />
          </div>

          <blockquote className="mt-7 max-w-4xl text-[18px] font-medium leading-[1.6] text-[#101827]">
            {locale === "fr"
              ? "Citation : « Les découvertes d’hier ont façonné le monde. L’imagination d’aujourd’hui façonnera l’humanité de demain. »"
              : "“Yesterday’s discoveries shaped our world. Today’s imagination will shape tomorrow’s humanity.”"}
          </blockquote>

          <div className="mt-10 flex flex-wrap gap-4">
            <Button href="/guided-tour" variant="primary" size="lg">
              {locale === "fr" ? "DÉMARRER LA VISITE GUIDÉE" : "START GUIDED TOUR"}
            </Button>
            <Button href="/explorer" variant="outline-dark" size="lg">
              {locale === "fr" ? "EXPLORER LES SALLES" : "EXPLORE ROOMS"}
            </Button>
          </div>

          <section id="credits" aria-labelledby="credits-title" className="mt-16 scroll-mt-24 border-t border-[#D9D2C0] pt-10">
            <h2 id="credits-title" className="font-heading text-[24px] font-semibold text-[#101827]">
              {locale === "fr" ? "Crédits photo" : "Photo credits"}
            </h2>
            <p className="mt-2 max-w-3xl text-[15px] leading-[1.6] text-[#44505F]">
              {locale === "fr"
                ? "Les photos des réussites réelles viennent de Wikimedia Commons, sous licence libre. Les objets imaginés (2027–2046) sont illustrés par des dessins originaux."
                : "Photos of real achievements come from Wikimedia Commons under free licences. Imagined exhibits (2027–2046) use original illustrations."}
            </p>
            <ul className="mt-6 grid gap-x-8 gap-y-2 text-[14px] text-[#44505F] sm:grid-cols-2">
              {Object.entries(PHOTO_CREDITS).map(([src, c]) => (
                <li key={src}>
                  <a
                    href={c.sourceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center underline-offset-4 hover:text-[#101827] hover:underline"
                  >
                    {c.alt[locale]} — {c.author} · {c.license}
                  </a>
                </li>
              ))}
            </ul>
          </section>
        </Container>
      </main>

      <Footer />
    </div>
  );
}
