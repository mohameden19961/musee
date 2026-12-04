import type { Metadata } from "next";
import { Archivo, Atkinson_Hyperlegible, Bricolage_Grotesque, JetBrains_Mono } from "next/font/google";
import { A11yProvider } from "@/components/a11y";
import "@fortawesome/fontawesome-svg-core/styles.css";
import "./globals.css";

const bricolage = Bricolage_Grotesque({ variable: "--font-bricolage", subsets: ["latin"] });
const archivo = Archivo({ variable: "--font-archivo", subsets: ["latin"], axes: ["wdth"] });
const jetbrains = JetBrains_Mono({ variable: "--font-jetbrains", subsets: ["latin"] });
const atkinson = Atkinson_Hyperlegible({ variable: "--font-atkinson", subsets: ["latin"], weight: ["400", "700"] });

export const metadata: Metadata = {
  title: "Caméléon — la fiche produit qui s'adapte",
  description: "Défi Decathlon Digital, Nuit de l'Info 2026 : une page produit qui change de forme, de discours et de fonctions selon l'article et son lecteur.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="fr"
      className={`${bricolage.variable} ${archivo.variable} ${jetbrains.variable} ${atkinson.variable} antialiased`}
    >
      <body className="min-h-dvh pb-20">
        <a href="#contenu" className="skip-link">
          Aller au contenu
        </a>
        <A11yProvider>{children}</A11yProvider>
      </body>
    </html>
  );
}
