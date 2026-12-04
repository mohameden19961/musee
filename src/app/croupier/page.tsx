import type { Metadata } from "next";
import { CroupierClient } from "@/components/croupier/CroupierClient";

export const metadata: Metadata = {
  title: "Le Bluff du Croupier 2046",
  description:
    "Vrai ou bluff ? Un croupier IA affirme des choses sur les objets du musée : misez vos jetons de mémoire selon votre certitude et apprenez à démasquer les fausses informations.",
};

export default function CroupierPage() {
  return <CroupierClient />;
}
