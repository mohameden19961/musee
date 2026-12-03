import type { Metadata } from "next";
import { AboutClient } from "@/components/about/AboutClient";

export const metadata: Metadata = {
  title: "À propos du musée",
  description:
    "Découvrez la mission éducative de HUMANITY 2046, la distinction entre faits historiques (2006–2026) et futurs imaginés (2027–2046), et notre engagement d’accessibilité.",
};

export default function AboutPage() {
  return <AboutClient />;
}
