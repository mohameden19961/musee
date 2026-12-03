import type { Metadata } from "next";
import { HomeClient } from "@/components/home/HomeClient";

export const metadata: Metadata = {
  title: "HUMANITY 2046 — Le musée des réussites de l’Humanité",
  description:
    "Voyagez à travers quarante ans de réussites humaines réelles (2006–2026) et d’innovations futures imaginées (2027–2046).",
};

export default function HomePage() {
  return <HomeClient />;
}
