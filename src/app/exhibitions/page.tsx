import type { Metadata } from "next";
import { ExhibitionsOverviewClient } from "@/components/museum/ExhibitionsOverviewClient";

export const metadata: Metadata = {
  title: "Expositions permanentes et éphémères",
  description:
    "Découvrez les expositions permanentes qui forment le socle du musée et les expositions éphémères limitées dans le temps.",
};

export default function ExhibitionsOverviewPage() {
  return <ExhibitionsOverviewClient />;
}
