"use client";

import React from "react";
import Link from "next/link";
import { useMuseum } from "@/components/providers/MuseumProvider";
import {
  CURATED_EPHEMERAL_SHOWCASES,
  CURATED_PERMANENT_SHOWCASES,
} from "@/data/exhibitions";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Container } from "@/components/layout/Container";
import { ImagePlaceholder } from "@/components/ui/ImagePlaceholder";
import {
  ClassificationBadge,
  ExhibitionModeBadge,
} from "@/components/ui/Badge";

export function ExhibitionsOverviewClient() {
  const { locale } = useMuseum();

  return (
    <div className="flex min-h-screen flex-col bg-[#101827] text-white">
      <Header tone="dark" />

      <main className="flex-1">
        {/* Top Dark Section — Permanent Exhibitions (10-expositions-permanentes-éphémères.svg) */}
        <section id="permanent" className="py-12 lg:py-16">
          <Container>
            <p className="text-[12px] font-bold uppercase tracking-[0.2em] text-[#D9B66F]">
              {locale === "fr" ? "EXPOSITIONS" : "EXHIBITIONS"}
            </p>
            <h1 className="mt-3 font-heading text-[36px] font-semibold leading-[1.08] tracking-[-0.02em] text-white md:text-[52px] lg:text-[60px]">
              {locale === "fr"
                ? "Permanentes et éphémères"
                : "Permanent and ephemeral"}
            </h1>
            <p className="mt-4 max-w-2xl text-[16px] leading-[1.6] text-[#DDE3EA] sm:text-[18px]">
              {locale === "fr"
                ? "Les expositions permanentes forment le socle du musée. Les expositions éphémères changent au fil des éditions."
                : "Permanent exhibitions form the foundation of the museum. Ephemeral exhibitions rotate across special editions."}
            </p>

            <div className="mt-10 flex flex-wrap items-center gap-4">
              <h2 className="font-heading text-[28px] font-semibold tracking-[-0.02em] text-white sm:text-[34px]">
                {locale === "fr"
                  ? "Expositions permanentes"
                  : "Permanent exhibitions"}
              </h2>
              <ExhibitionModeBadge mode="permanent" />
            </div>

            <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-3">
              {CURATED_PERMANENT_SHOWCASES.map((expo) => (
                <Link
                  key={expo.id}
                  href={expo.href}
                  className="group block overflow-hidden rounded-[4px] border border-[#27364B] bg-[#0A101B]/40 transition-transform duration-300 hover:-translate-y-1 hover:border-[#D9B66F]"
                >
                  <div className="relative">
                    <ImagePlaceholder
                      imageId={expo.imageId}
                      className="h-[220px] w-full"
                    />
                    <div className="absolute left-4 top-4 z-10">
                      <ClassificationBadge type={expo.type} />
                    </div>
                  </div>
                  <div className="p-5">
                    <h3 className="font-heading text-[21px] font-semibold text-white group-hover:text-[#D9B66F] transition-colors">
                      {expo.title[locale]}
                    </h3>
                    <p className="mt-1.5 text-[14px] text-[#B8C0CC]">
                      {expo.subtitle[locale]}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </Container>
        </section>

        {/* Bottom Warm Ivory Section — Ephemeral Exhibitions */}
        <section
          id="ephemeral"
          className="bg-[#F3F0E8] py-14 text-[#101827] lg:py-20"
        >
          <Container>
            <div className="flex flex-wrap items-center gap-4">
              <h2 className="font-heading text-[28px] font-semibold tracking-[-0.02em] text-[#101827] sm:text-[34px]">
                {locale === "fr"
                  ? "Expositions éphémères"
                  : "Ephemeral exhibitions"}
              </h2>
              <ExhibitionModeBadge mode="ephemeral" />
            </div>
            <p className="mt-2.5 text-[16px] text-[#44505F]">
              {locale === "fr"
                ? "Chaque exposition a une durée limitée : revenez la voir avant la fin."
                : "Each seasonal exhibition runs for a limited edition — explore them while open."}
            </p>

            <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
              {CURATED_EPHEMERAL_SHOWCASES.map((expo) => (
                <Link
                  key={expo.id}
                  href={expo.href}
                  className="group block overflow-hidden rounded-[4px] border border-[#D9D2C0] bg-white transition-transform duration-300 hover:-translate-y-1 hover:border-[#8A6A1F]"
                >
                  <div className="relative">
                    <ImagePlaceholder
                      imageId={expo.imageId}
                      className="h-[220px] w-full"
                    />
                    <div className="absolute left-4 top-4 z-10">
                      <ClassificationBadge type={expo.type} />
                    </div>
                  </div>
                  <div className="p-5">
                    <h3 className="font-heading text-[21px] font-semibold text-[#101827] group-hover:text-[#8A6A1F] transition-colors">
                      {expo.title[locale]}
                    </h3>
                    <p className="mt-1.5 text-[14px] text-[#44505F]">
                      {expo.subtitle[locale]}
                    </p>
                    <p className="mt-3 text-[13px] font-bold text-[#8A6A1F]">
                      {expo.edition[locale]}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </Container>
        </section>
      </main>

      <Footer />
    </div>
  );
}
