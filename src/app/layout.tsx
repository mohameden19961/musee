import type { Metadata, Viewport } from "next";
import { Space_Grotesk, Inter } from "next/font/google";
import "./globals.css";
import { MuseumProvider } from "@/components/providers/MuseumProvider";
import { MobileNavigation } from "@/components/layout/MobileNavigation";
import { ExperienceEffects } from "@/components/experience/ExperienceEffects";
import { MuseumGuide } from "@/components/experience/MuseumGuide";
import { CasinoEasterEggs } from "@/components/croupier/CasinoEasterEggs";
import { ServiceWorkerRegistration } from "@/components/experience/ServiceWorkerRegistration";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#101827",
};

export const metadata: Metadata = {
  applicationName: "HUMANITY 2046",
  icons: {
    icon: "/icons/icon.svg",
    apple: "/icons/icon-192.png",
  },
  title: {
    default: "HUMANITY 2046 — The Museum of Human Achievements",
    template: "%s | HUMANITY 2046",
  },
  description:
    "Explore 40 years of human achievements, discoveries, innovations, and imagined future possibilities from 2006 to 2046.",
  openGraph: {
    title: "HUMANITY 2046 — The Museum of Human Achievements",
    description:
      "Explore 40 years of human achievements, discoveries, innovations, and imagined future possibilities from 2006 to 2046.",
    type: "website",
    locale: "fr_FR",
    alternateLocale: ["en_US"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="fr"
      className={`${spaceGrotesk.variable} ${inter.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-[#101827] text-white">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-[2px] focus:bg-[#D9B66F] focus:px-4 focus:py-2 focus:text-[13px] focus:font-bold focus:text-[#101827]"
        >
          Aller au contenu principal / Skip to main content
        </a>
        <MuseumProvider>
          <ExperienceEffects />
          <div className="flex min-h-screen flex-col">
            <div id="main-content" className="flex-1">
              {children}
            </div>
          </div>
          <MobileNavigation />
          <MuseumGuide />
          <CasinoEasterEggs />
          <ServiceWorkerRegistration />
        </MuseumProvider>
      </body>
    </html>
  );
}
