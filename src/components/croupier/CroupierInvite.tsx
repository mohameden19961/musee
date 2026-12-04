"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, Dices } from "lucide-react";
import { useMuseum } from "@/components/providers/MuseumProvider";
import { Container } from "@/components/layout/Container";
import { CroupierAvatar } from "@/components/croupier/CroupierAvatar";
import { useGameState } from "@/lib/croupier/state";

/** Homepage invitation to the croupier's table, right after « Le temps presse ». */
export function CroupierInvite() {
  const { locale } = useMuseum();
  const fr = locale === "fr";
  const { chips, history } = useGameState();

  return (
    <section aria-labelledby="croupier-invite-title" className="croupier-felt border-b border-[#D9B66F]/30 py-12 lg:py-14">
      <Container className="flex flex-col items-start gap-6 md:flex-row md:items-center">
        <CroupierAvatar mood="smug" className="h-20 w-20 md:h-24 md:w-24" />
        <div className="flex-1">
          <p className="inline-flex items-center gap-2 text-[12px] font-bold uppercase tracking-[0.2em] text-[#D9B66F]">
            <Dices className="h-4 w-4" aria-hidden="true" />
            {fr ? "Salle des jeux du temps" : "The time games room"}
          </p>
          <h2 id="croupier-invite-title" className="mt-2 font-heading text-[26px] font-semibold leading-[1.15] text-white sm:text-[32px]">
            {fr ? "Vrai ou bluff ? Le croupier de 2046 vous attend." : "Truth or bluff? The 2046 croupier is waiting."}
          </h2>
          <p className="mt-2 max-w-2xl text-[16px] leading-[1.6] text-[#DDE3EA]">
            {fr
              ? "Il affirme des choses sur les objets du musée, parfois en bluffant. Misez vos jetons de mémoire, apprenez à repérer les fausses informations… et ravivez vos souvenirs du futur."
              : "The croupier makes claims about the museum’s exhibits, sometimes bluffing. Bet your memory chips, learn to spot false information… and revive your memories of the future."}
          </p>
          {history.length > 0 && (
            <p className="mt-2 text-[14px] text-[#D9B66F]">
              {fr ? `Vos jetons : ${chips}` : `Your chips: ${chips}`}
            </p>
          )}
        </div>
        <Link
          href="/croupier"
          className="inline-flex min-h-[52px] items-center gap-2 rounded-[2px] bg-[#D9B66F] px-6 text-[13px] font-bold uppercase tracking-[0.1em] text-[#101827] hover:bg-[#e3c68a]"
        >
          {fr ? "S’asseoir à la table" : "Take a seat"}
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </Container>
    </section>
  );
}
