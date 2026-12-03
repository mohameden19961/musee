import type { Metadata } from "next";
import { AtelierClient } from "@/components/experience/AtelierClient";

export const metadata: Metadata = {
  title: "Atelier des Nuitudiants",
  description:
    "Proposez l’invention, la découverte ou l’aventure humaine que vous voulez voir exposée au musée HUMANITY 2046.",
};

export default function AtelierPage() {
  return <AtelierClient />;
}
