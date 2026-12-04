"use client";

import React, { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu, X } from "lucide-react";
import { useMuseum } from "@/components/providers/MuseumProvider";
import { cn } from "@/lib/utils";
import { Container } from "@/components/layout/Container";
import { AccessibilityPanel } from "@/components/experience/AccessibilityPanel";
import { MemoryGauge } from "@/components/experience/Memory";

export function MuseumLogo({ lightText = true }: { lightText?: boolean }) {
  return (
    <Link
      href="/"
      className="group inline-flex min-h-[44px] items-center gap-3 focus-visible:outline-none"
    >
      <svg
        width="32"
        height="32"
        viewBox="0 0 32 32"
        fill="none"
        aria-hidden="true"
        className="shrink-0 transition-transform duration-200 group-hover:scale-105"
      >
        <circle cx="16" cy="16" r="14" stroke="#D9B66F" strokeWidth="2" />
        <path
          d="M9 24 V14 A7 7 0 0 1 23 14 V24"
          stroke="#D9B66F"
          strokeWidth="2"
        />
      </svg>
      <span
        className={cn(
          "font-heading text-[15px] font-bold uppercase tracking-[0.12em] sm:text-[18px]",
          lightText ? "text-white" : "text-[#101827]"
        )}
      >
        HUMANITY 2046
      </span>
    </Link>
  );
}

type HeaderProps = {
  tone?: "dark" | "ivory";
  transparent?: boolean;
};

export function Header({ tone = "dark", transparent = false }: HeaderProps) {
  const pathname = usePathname();
  const { locale, setLocale } = useMuseum();
  const [langOpen, setLangOpen] = useState(false);
  const [openDrawerPath, setOpenDrawerPath] = useState<string | null>(null);
  const drawerOpen = openDrawerPath === pathname;
  const langRef = useRef<HTMLDivElement>(null);

  const isLightSurface = tone === "ivory";

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setLangOpen(false);
        setOpenDrawerPath(null);
      }
    };
    const onClickOutside = (e: MouseEvent) => {
      if (langRef.current && !langRef.current.contains(e.target as Node)) {
        setLangOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("mousedown", onClickOutside);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("mousedown", onClickOutside);
    };
  }, []);

  const navItems = [
    { href: "/", label: { fr: "Accueil", en: "Home" } },
    { href: "/explorer", label: { fr: "Explorer", en: "Explore" } },
    { href: "/timeline", label: { fr: "Chronologie", en: "Timeline" } },
    { href: "/guided-tour", label: { fr: "Visite guidée", en: "Guided Tour" } },
    { href: "/about", label: { fr: "À propos", en: "About" } },
  ];

  const extraDrawerLinks = [
    { href: "/unusual", label: { fr: "Collection insolite", en: "Unusual Collection" } },
    {
      href: "/exhibitions",
      label: { fr: "Permanentes & Éphémères", en: "Permanent & Ephemeral" },
    },
    {
      href: "/exhibitions/mauritanie",
      label: { fr: "Salle spéciale : Mauritanie", en: "Special Room: Mauritania" },
    },
    {
      href: "/passport",
      label: { fr: "Quiz & Passeport visiteur", en: "Quiz & Visitor Passport" },
    },
    {
      href: "/atelier",
      label: { fr: "Atelier des Nuitudiants", en: "Nuitudiants’ Workshop" },
    },
    {
      href: "/croupier",
      label: { fr: "🎲 Le Bluff du Croupier", en: "🎲 The Croupier’s Bluff" },
    },
    {
      // Separate app (multi-zone): needs a full page load, see ZoneLink below
      href: "/decathlon",
      label: { fr: "Défi Decathlon : la fiche caméléon", en: "Decathlon challenge: chameleon product page" },
    },
    {
      // Static page (public/casse-site/), needs a full page load
      href: "/casse-site",
      label: { fr: "💥 CASSE-SITE : le jeu", en: "💥 CASSE-SITE: the game" },
    },
  ];

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    if (href === "/explorer") {
      return (
        pathname.startsWith("/explorer") ||
        pathname.startsWith("/exhibitions") ||
        pathname.startsWith("/artifacts") ||
        pathname.startsWith("/unusual")
      );
    }
    return pathname.startsWith(href);
  };

  return (
    <header
      className={cn(
        "relative z-40 w-full",
        transparent
          ? "bg-transparent"
          : isLightSurface
          ? "bg-[#F3F0E8] border-b border-[#D9D2C0]"
          : "bg-[#101827] border-b border-[#27364B]/60"
      )}
    >
      <Container className="flex h-[76px] items-center justify-between gap-4 lg:h-[92px]">
        <MuseumLogo lightText={!isLightSurface} />

        {/* Desktop navigation (>= 1024px) */}
        <nav
          aria-label={locale === "fr" ? "Navigation principale" : "Main navigation"}
          className="hidden items-center gap-7 xl:gap-9 lg:flex"
        >
          {navItems.map((item) => {
            const active = isActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "relative inline-flex min-h-[44px] items-center text-[15px] transition-colors",
                  active
                    ? isLightSurface
                      ? "font-semibold text-[#7A5C17]"
                      : "font-semibold text-[#D9B66F]"
                    : isLightSurface
                    ? "text-[#101827] hover:text-[#7A5C17]"
                    : "text-white hover:text-[#D9B66F]"
                )}
              >
                {item.label[locale]}
                {active && (
                  <span
                    aria-hidden="true"
                    className="absolute bottom-2 left-0 right-0 h-[2px] bg-[#D9B66F]"
                  />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Desktop right controls */}
        <div className="hidden items-center gap-3 lg:flex xl:gap-4">
          <MemoryGauge tone={tone} />
          <AccessibilityPanel tone={tone} />
          <div className="relative" ref={langRef}>
            <button
              type="button"
              onClick={() => setLangOpen((o) => !o)}
              aria-expanded={langOpen}
              aria-haspopup="listbox"
              aria-label={locale === "fr" ? "Choisir la langue" : "Select language"}
              className={cn(
                "inline-flex min-h-[44px] items-center gap-2 rounded-full border px-4 text-[14px] font-medium transition-colors cursor-pointer",
                isLightSurface
                  ? "border-[#101827]/30 text-[#101827] hover:border-[#101827]"
                  : "border-white/35 text-white hover:border-[#D9B66F]"
              )}
            >
              <span>{locale.toUpperCase()}</span>
              <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
            </button>

            {langOpen && (
              <div
                role="listbox"
                aria-label={locale === "fr" ? "Langues disponibles" : "Available languages"}
                className="absolute right-0 top-full mt-2 w-36 overflow-hidden rounded-[8px] border border-[#D9B66F] bg-[#27364B] py-1 shadow-xl"
              >
                <button
                  type="button"
                  role="option"
                  aria-selected={locale === "fr"}
                  onClick={() => {
                    setLocale("fr");
                    setLangOpen(false);
                  }}
                  className={cn(
                    "flex w-full min-h-[44px] items-center px-4 text-left text-[14px] transition-colors cursor-pointer",
                    locale === "fr"
                      ? "font-bold text-[#D9B66F] bg-[#101827]/40"
                      : "text-white hover:bg-white/10"
                  )}
                >
                  Français
                </button>
                <button
                  type="button"
                  role="option"
                  aria-selected={locale === "en"}
                  onClick={() => {
                    setLocale("en");
                    setLangOpen(false);
                  }}
                  className={cn(
                    "flex w-full min-h-[44px] items-center px-4 text-left text-[14px] transition-colors cursor-pointer",
                    locale === "en"
                      ? "font-bold text-[#D9B66F] bg-[#101827]/40"
                      : "text-white hover:bg-white/10"
                  )}
                >
                  English
                </button>
              </div>
            )}
          </div>

        </div>

        {/* Tablet & Mobile hamburger + compact language toggle (< 1024px) */}
        <div className="flex items-center gap-2 lg:hidden">
          <AccessibilityPanel tone={tone} />
          <button
            type="button"
            onClick={() => setLocale(locale === "fr" ? "en" : "fr")}
            aria-label={locale === "fr" ? "Passer en anglais" : "Switch to French"}
            className={cn(
              "inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full border px-3 text-[12px] font-bold uppercase cursor-pointer",
              isLightSurface
                ? "border-[#101827]/30 text-[#101827]"
                : "border-white/30 text-white"
            )}
          >
            {locale === "fr" ? "EN" : "FR"}
          </button>

          <button
            type="button"
            onClick={() =>
              setOpenDrawerPath((prev) => (prev === pathname ? null : pathname))
            }
            aria-expanded={drawerOpen}
            aria-label={locale === "fr" ? "Ouvrir le menu" : "Open menu"}
            className={cn(
              "inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-[4px] cursor-pointer",
              isLightSurface ? "text-[#101827]" : "text-white"
            )}
          >
            {drawerOpen ? (
              <X className="h-6 w-6" aria-hidden="true" />
            ) : (
              <Menu className="h-6 w-6" aria-hidden="true" />
            )}
          </button>
        </div>
      </Container>

      {/* Slide-down Drawer for Mobile/Tablet */}
      {drawerOpen && (
        <div className="border-t border-[#27364B] bg-[#0A101B] px-5 py-6 text-white lg:hidden">
          <div className="mb-4">
            <MemoryGauge />
          </div>
          <nav aria-label={locale === "fr" ? "Menu mobile" : "Mobile menu"}>
            {[
              { title: { fr: "Visiter", en: "Visit" }, items: navItems },
              { title: { fr: "Participer & jouer", en: "Take part & play" }, items: extraDrawerLinks },
            ].map((group) => (
              <div key={group.title.fr} className="mb-4 last:mb-0">
                <p className="px-3 pb-2 text-[12px] font-bold uppercase tracking-[0.16em] text-[#D9B66F]">
                  {group.title[locale]}
                </p>
                <ul className="flex flex-col gap-1">
                  {group.items.map((item) => {
                    const active = pathname === item.href;
                    // /decathlon (other app) and /casse-site (static page) need a full page load: plain <a>
                    const ZoneLink = (/^\/(decathlon|casse-site)/.test(item.href) ? "a" : Link) as typeof Link;
                    return (
                      <li key={item.href}>
                        <ZoneLink
                          href={item.href}
                          aria-current={active ? "page" : undefined}
                          className={cn(
                            "flex min-h-[48px] items-center rounded-[4px] px-3 text-[16px] transition-colors",
                            active
                              ? "bg-[#27364B] font-semibold text-[#D9B66F]"
                              : "text-[#DDE3EA] hover:bg-[#27364B]/50 hover:text-white"
                          )}
                        >
                          {item.label[locale]}
                        </ZoneLink>
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
