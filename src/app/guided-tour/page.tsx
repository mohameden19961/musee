import type { Metadata } from "next";
import { GuidedTourClient } from "@/components/guided-tour/GuidedTourClient";

export const metadata: Metadata = {
  title: "Visite guidée — Parcours recommandé",
  description:
    "Suivez la visite guidée en 5 étapes à travers le musée HUMANITY 2046 : Bienvenue, Technologie, Médecine, Espace et Futur.",
};

export default function GuidedTourPage() {
  return <GuidedTourClient />;
}
