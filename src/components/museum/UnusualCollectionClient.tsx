"use client";

import React from "react";
import { useMuseum } from "@/components/providers/MuseumProvider";
import { getUnusualArtifacts } from "@/data/artifacts";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Container } from "@/components/layout/Container";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { ArtifactCard } from "@/components/artifacts/ArtifactCard";

export function UnusualCollectionClient() {
  const { locale } = useMuseum();
  const unusualArtifacts = getUnusualArtifacts();

  return (
    <div className="flex min-h-screen flex-col bg-[#101827] text-white">
      <Header tone="dark" />

      <main className="flex-1 pb-20 pt-10 lg:pt-14">
        <Container>
          <Breadcrumbs
            items={[
              {
                label: locale === "fr" ? "Explorer" : "Explore",
                href: "/explorer",
              },
              {
                label:
                  locale === "fr"
                    ? "Collection insolite"
                    : "Unusual Collection",
              },
            ]}
          />

          <div className="mt-6 max-w-3xl">
            <p className="text-[12px] font-bold uppercase tracking-[0.2em] text-[#D9B66F]">
              {locale === "fr" ? "COLLECTION INSOLITE" : "UNUSUAL COLLECTION"}
            </p>
            <h1 className="mt-3 font-heading text-[36px] font-semibold leading-[1.08] tracking-[-0.02em] text-white md:text-[52px] lg:text-[60px]">
              {locale === "fr"
                ? "La collection insolite"
                : "The unusual collection"}
            </h1>
            <p className="mt-4 text-[16px] leading-[1.6] text-[#DDE3EA] sm:text-[18px]">
              {locale === "fr"
                ? "Des objets étonnants, parfois modestes, qui racontent l’ingéniosité humaine : sciences, patrimoine, vie quotidienne et solidarité."
                : "Surprising, sometimes modest objects that illuminate human ingenuity across science, cultural heritage, daily life, and solidarity."}
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {unusualArtifacts.map((artifact) => (
              <ArtifactCard
                key={artifact.id}
                artifact={artifact}
                surface="dark"
              />
            ))}
          </div>

          <p className="mt-12 border-t border-[#27364B] pt-6 text-[14px] text-[#B8C0CC]">
            {locale === "fr"
              ? "Les objets marqués ✦ sont des inventions imaginées (2027–2046), jamais présentées comme des faits historiques."
              : "Objects marked ✦ are imagined future inventions (2027–2046) and are never presented as historical facts."}
          </p>
        </Container>
      </main>

      <Footer />
    </div>
  );
}
