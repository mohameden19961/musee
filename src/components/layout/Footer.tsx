"use client";

import React from "react";
import Link from "next/link";
import { useMuseum } from "@/components/providers/MuseumProvider";
import { SITE_META } from "@/lib/constants";
import { Container } from "@/components/layout/Container";
import { MuseumLogo } from "@/components/layout/Header";

export function Footer() {
  const { locale } = useMuseum();

  const links = [
    { href: "/explorer", label: { fr: "Explorer", en: "Explore" } },
    { href: "/timeline", label: { fr: "Chronologie", en: "Timeline" } },
    { href: "/guided-tour", label: { fr: "Visite guidée", en: "Guided Tour" } },
    { href: "/unusual", label: { fr: "Collection insolite", en: "Unusual Collection" } },
    { href: "/passport", label: { fr: "Quiz & Passeport", en: "Quiz & Passport" } },
    { href: "/atelier", label: { fr: "Atelier des Nuitudiants", en: "Nuitudiants’ Workshop" } },
    { href: "/about#accessibility", label: { fr: "Accessibilité", en: "Accessibility" } },
    { href: "/decathlon", label: { fr: "Défi Decathlon", en: "Decathlon challenge" } },
    { href: "/casse-site", label: { fr: "CASSE-SITE", en: "CASSE-SITE" } },
  ];

  return (
    <footer className="bg-[#0A101B] pb-24 pt-14 text-white md:pb-12">
      <Container>
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <MuseumLogo lightText />
            <p className="mt-4 text-[14px] text-[#B8C0CC]">
              {SITE_META.tagline[locale]}
            </p>
            <p className="mt-4 text-[13px] leading-[1.6] text-[#B8C0CC]">
              {SITE_META.challengeNote[locale]}
              <br />
              {SITE_META.fictionalDisclaimer[locale]}
            </p>
          </div>

          <nav
            aria-label={locale === "fr" ? "Liens du pied de page" : "Footer links"}
            className="grid grid-cols-2 gap-x-6 gap-y-3 sm:grid-cols-3 md:col-span-7 md:content-start"
          >
            {links.map((link) => {
              // /decathlon (other app) and /casse-site (static page) need a full page load: plain <a>
              const ZoneLink = (/^\/(decathlon|casse-site)/.test(link.href) ? "a" : Link) as typeof Link;
              return (
                <ZoneLink
                  key={link.href}
                  href={link.href}
                  className="inline-flex min-h-[44px] items-center text-[14px] font-semibold text-white transition-colors hover:text-[#D9B66F]"
                >
                  {link.label[locale]}
                </ZoneLink>
              );
            })}
          </nav>
        </div>

        <div className="mt-10 border-t border-[#27364B]/60 pt-6 text-[12px] text-[#B8C0CC]">
          © 2026 HUMANITY 2046 — La Nuit de l’Info 2026 (20e édition)
        </div>
      </Container>
    </footer>
  );
}
