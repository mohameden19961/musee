"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, Hourglass, PenLine } from "lucide-react";
import { useMuseum } from "@/components/providers/MuseumProvider";
import { ARTIFACTS } from "@/data/artifacts";
import { FUTURE_MEMORY_SLUGS, FADE_MINUTES, useRevivedMemories } from "@/lib/memories";
import { Container } from "@/components/layout/Container";

/** "Le temps presse" — introduces the fading-memories mechanic on the homepage. */
export function TimePressesSection() {
  const { locale } = useMuseum();
  const fr = locale === "fr";
  const revived = useRevivedMemories().filter((s) => FUTURE_MEMORY_SLUGS.includes(s));
  const total = FUTURE_MEMORY_SLUGS.length;
  const nextSlug = FUTURE_MEMORY_SLUGS.find((s) => !revived.includes(s));
  const next = nextSlug ? ARTIFACTS.find((a) => a.slug === nextSlug) : undefined;
  const pct = Math.round((revived.length / total) * 100);

  return (
    <section
      aria-labelledby="time-presses-title"
      className="border-y border-[#8EDCE8]/25 bg-[#0A101B] py-12 lg:py-14"
    >
      <Container className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <p className="inline-flex items-center gap-2 text-[12px] font-bold uppercase tracking-[0.2em] text-[#8EDCE8]">
            <Hourglass className="h-4 w-4" aria-hidden="true" />
            {fr ? "Le temps presse" : "Time is running out"}
          </p>
          <h2
            id="time-presses-title"
            className="mt-3 font-heading text-[28px] font-semibold leading-[1.15] tracking-[-0.02em] text-white sm:text-[36px]"
          >
            {fr
              ? "Vos souvenirs du futur commencent déjà à s’effacer."
              : "Your memories of the future are already fading."}
          </h2>
          <p className="mt-4 max-w-2xl text-[16px] leading-[1.65] text-[#DDE3EA]">
            {fr
              ? `De retour de 2046, vous avez rapporté ${total} inventions imaginées. Minute après minute, leurs images perdent leurs couleurs (en ${FADE_MINUTES} minutes environ). Ouvrez chaque objet ✦ pour raviver son souvenir avant qu’il ne disparaisse.`
              : `Back from 2046, you brought ${total} imagined inventions with you. Minute by minute, their pictures lose their colours (in about ${FADE_MINUTES} minutes). Open each ✦ exhibit to revive its memory before it disappears.`}
          </p>
          <p className="mt-2 text-[13px] text-[#B8C0CC]">
            {fr
              ? "Seules les images s’effacent, jamais les textes. L’effet peut être coupé dans le panneau Accessibilité."
              : "Only pictures fade, never text. The effect can be turned off in the Accessibility panel."}
          </p>
        </div>

        <div className="rounded-[4px] border border-[#27364B] bg-[#101827] p-6 lg:col-span-5">
          <p className="text-[13px] font-semibold uppercase tracking-[0.14em] text-[#D9B66F]">
            {fr ? "Souvenirs ravivés" : "Memories revived"}
          </p>
          <p className="mt-2 font-heading text-[44px] font-semibold leading-none text-white">
            {revived.length}
            <span className="text-[22px] text-[#B8C0CC]"> / {total}</span>
          </p>
          <div
            role="progressbar"
            aria-valuemin={0}
            aria-valuemax={total}
            aria-valuenow={revived.length}
            aria-label={fr ? "Souvenirs ravivés" : "Memories revived"}
            className="mt-4 h-2.5 overflow-hidden rounded-full bg-white/10"
          >
            <div className="h-full bg-[#8EDCE8] transition-[width] duration-700" style={{ width: `${pct}%` }} />
          </div>
          {next ? (
            <Link
              href={`/artifacts/${next.slug}`}
              className="mt-5 inline-flex min-h-[44px] items-center gap-2 rounded-[2px] bg-[#8EDCE8] px-5 text-[13px] font-bold uppercase tracking-[0.08em] text-[#101827] hover:bg-[#b4ebf3]"
            >
              {fr ? `Raviver : ${next.name.fr}` : `Revive: ${next.name.en}`}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          ) : (
            <p className="mt-5 text-[15px] font-semibold text-[#8EDCE8]">
              {fr
                ? "Bravo, tous vos souvenirs sont sauvés. À vous de construire ce futur !"
                : "Well done, every memory is saved. Now go and build that future!"}
            </p>
          )}
        </div>
      </Container>
    </section>
  );
}

/** Invitation to the participative workshop, shown before the closing message. */
export function AtelierInvite() {
  const { locale } = useMuseum();
  const fr = locale === "fr";
  return (
    <section className="bg-[#27364B] py-14 lg:py-16">
      <Container className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
        <div className="max-w-2xl">
          <p className="text-[12px] font-bold uppercase tracking-[0.2em] text-[#D9B66F]">
            {fr ? "Atelier des Nuitudiants" : "Nuitudiants’ Workshop"}
          </p>
          <h2 className="mt-3 font-heading text-[28px] font-semibold leading-[1.15] tracking-[-0.02em] text-white sm:text-[34px]">
            {fr
              ? "Et vous, quelle réussite exposerez-vous en 2046 ?"
              : "And you — which achievement will be on display in 2046?"}
          </h2>
          <p className="mt-3 text-[16px] leading-[1.6] text-[#DDE3EA]">
            {fr
              ? "Imaginez l’invention, la découverte ou l’aventure humaine que vous voulez voir naître, et ajoutez-la au mur du musée."
              : "Imagine the invention, discovery or human adventure you want to see happen, and add it to the museum wall."}
          </p>
        </div>
        <Link
          href="/atelier"
          className="inline-flex min-h-[48px] shrink-0 items-center gap-2 rounded-[2px] bg-[#D9B66F] px-6 text-[13px] font-bold uppercase tracking-[0.1em] text-[#101827] hover:bg-[#e3c68a]"
        >
          <PenLine className="h-4 w-4" aria-hidden="true" />
          {fr ? "Proposer mon invention" : "Propose my invention"}
        </Link>
      </Container>
    </section>
  );
}
