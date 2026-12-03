import type { Metadata } from "next";
import { ExplorerClient } from "@/components/museum/ExplorerClient";

export const metadata: Metadata = {
  title: "Explorer le musée",
  description:
    "Explorez les six salles thématiques et la salle spéciale Mauritanie du musée HUMANITY 2046.",
};

export default function ExplorerPage() {
  return <ExplorerClient />;
}
