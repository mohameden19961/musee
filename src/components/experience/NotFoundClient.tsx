"use client";

import React from "react";
import Link from "next/link";
import { Ghost } from "lucide-react";
import { useMuseum } from "@/components/providers/MuseumProvider";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Container } from "@/components/layout/Container";
import { RouletteButton } from "@/components/croupier/RouletteButton";

export function NotFoundClient() {
  const { locale } = useMuseum();
  const fr = locale === "fr";
  return (
    <div className="flex min-h-screen flex-col bg-[#101827] text-white">
      <Header tone="dark" />
      <main className="flex flex-1 items-center py-20">
        <Container className="max-w-2xl text-center">
          <Ghost className="mx-auto h-14 w-14 text-[#8EDCE8] opacity-70" aria-hidden="true" />
          <p className="mt-6 text-[12px] font-bold uppercase tracking-[0.2em] text-[#D9B66F]">
            {fr ? "Erreur 404" : "Error 404"}
          </p>
          <h1 className="mt-3 font-heading text-[36px] font-semibold leading-[1.1] tracking-[-0.02em] sm:text-[48px]">
            {fr ? "Ce souvenir s’est effacé." : "This memory has faded away."}
          </h1>
          <p className="mt-4 text-[17px] leading-[1.6] text-[#DDE3EA]">
            {fr
              ? "La salle ou l’objet que vous cherchez n’existe pas — ou pas encore. Peut-être faudra-t-il l’inventer ?"
              : "The room or exhibit you are looking for doesn’t exist — or not yet. Maybe someone needs to invent it?"}
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link
              href="/"
              className="inline-flex min-h-[48px] items-center rounded-[2px] bg-[#D9B66F] px-6 text-[13px] font-bold uppercase tracking-[0.1em] text-[#101827] hover:bg-[#e3c68a]"
            >
              {fr ? "Retour à l’accueil" : "Back to the entrance"}
            </Link>
            <Link
              href="/atelier"
              className="inline-flex min-h-[48px] items-center rounded-[2px] border border-white/70 px-6 text-[13px] font-bold uppercase tracking-[0.1em] text-white hover:border-[#D9B66F] hover:text-[#D9B66F]"
            >
              {fr ? "L’inventer à l’atelier" : "Invent it in the workshop"}
            </Link>
          </div>
          <p className="mt-10 text-[15px] text-[#DDE3EA]">
            {fr
              ? "Ou laissez faire le hasard : la roulette du musée vous emmène vers un objet surprise."
              : "Or let chance decide: the museum roulette takes you to a surprise exhibit."}
          </p>
          <div className="mt-4 flex justify-center">
            <RouletteButton />
          </div>
        </Container>
      </main>
      <Footer />
    </div>
  );
}
