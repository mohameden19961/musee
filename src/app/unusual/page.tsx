import type { Metadata } from "next";
import { UnusualCollectionClient } from "@/components/museum/UnusualCollectionClient";

export const metadata: Metadata = {
  title: "La collection insolite",
  description:
    "Des objets étonnants et ingénieux entre 2006 et 2046 : manuscrits de Chinguetti, cuisinière solaire, traducteur universel de poche.",
};

export default function UnusualCollectionPage() {
  return <UnusualCollectionClient />;
}
