import type { Metadata } from "next";
import { NotFoundClient } from "@/components/experience/NotFoundClient";

export const metadata: Metadata = {
  title: "Souvenir introuvable",
  robots: { index: false },
};

export default function NotFound() {
  return <NotFoundClient />;
}
