import type { Metadata } from "next";
import { PassportClient } from "@/components/passport/PassportClient";

export const metadata: Metadata = {
  title: "Quiz du musée & Passeport du visiteur",
  description:
    "Testez vos connaissances sur les réalisations 2006–2046 et collectionnez les tampons des six salles thématiques du musée HUMANITY 2046.",
};

export default function PassportPage() {
  return <PassportClient />;
}
