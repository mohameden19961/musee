"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, Compass, Clock3, Route } from "lucide-react";
import { useMuseum } from "@/components/providers/MuseumProvider";
import { cn } from "@/lib/utils";

/**
 * Mobile bottom tab bar faithful to 08a–08e SVG specifications:
 * Accueil · Explorer · Frise · Visite
 */
export function MobileNavigation() {
  const pathname = usePathname();
  const { locale } = useMuseum();

  const tabs = [
    {
      href: "/",
      icon: Home,
      label: { fr: "Accueil", en: "Home" },
      active: pathname === "/",
    },
    {
      href: "/explorer",
      icon: Compass,
      label: { fr: "Explorer", en: "Explore" },
      active:
        pathname.startsWith("/explorer") ||
        pathname.startsWith("/exhibitions") ||
        pathname.startsWith("/artifacts") ||
        pathname.startsWith("/unusual"),
    },
    {
      href: "/timeline",
      icon: Clock3,
      label: { fr: "Frise", en: "Timeline" },
      active: pathname.startsWith("/timeline"),
    },
    {
      href: "/guided-tour",
      icon: Route,
      label: { fr: "Visite", en: "Tour" },
      active: pathname.startsWith("/guided-tour"),
    },
  ];

  return (
    <nav
      aria-label={locale === "fr" ? "Navigation rapide mobile" : "Mobile quick navigation"}
      className="fixed bottom-0 left-0 right-0 z-40 border-t border-[#27364B] bg-[#0A101B]/95 backdrop-blur-md md:hidden"
    >
      <div className="grid h-[72px] grid-cols-4">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          return (
            <Link
              key={tab.href}
              href={tab.href}
              aria-current={tab.active ? "page" : undefined}
              className={cn(
                "flex min-h-[44px] flex-col items-center justify-center gap-1 text-[12px] transition-colors",
                tab.active
                  ? "font-bold text-[#D9B66F]"
                  : "font-normal text-[#B8C0CC] hover:text-white"
              )}
            >
              <Icon className="h-4 w-4" aria-hidden="true" />
              <span>{tab.label[locale]}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
