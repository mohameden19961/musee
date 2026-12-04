import React from "react";
import { Brain, Target } from "lucide-react";
import { CATEGORIES } from "@/lib/constants";
import { profileOf, skillByCategory, type GameState, type Stake } from "@/lib/croupier/engine";
import { STAKE_CONFIDENCE } from "@/lib/croupier/probability";
import type { Locale } from "@/types/museum";

/**
 * "What the croupier knows about you": makes the adaptive model visible.
 * Shows the Bayesian estimate per theme (which drives the next card), the
 * player's bias toward « Vrai » or « Bluff », and calibration per stake level.
 */
export function CroupierInsights({ state, locale }: { state: GameState; locale: Locale }) {
  const fr = locale === "fr";
  const profile = profileOf(state);
  const skills = skillByCategory(state);

  const styleText: Record<typeof profile.style, string> = fr
    ? {
        newcomer: "Encore trop tôt pour vous cerner : jouez quelques cartes.",
        credulous: "Vous croyez la plupart de mes affirmations. Méfiez-vous des belles phrases.",
        skeptical: "Vous criez souvent au bluff. Parfois, la vérité est simple.",
        balanced: "Vous alternez vrai et bluff : difficile de vous piéger.",
      }
    : {
        newcomer: "Too early to read you: play a few cards.",
        credulous: "You believe most of my claims. Beware of nice-sounding sentences.",
        skeptical: "You often call a bluff. Sometimes the truth is simple.",
        balanced: "You alternate truth and bluff: hard to trap you.",
      };

  const byStake = ([1, 2, 3] as Stake[]).map((stake) => {
    const plays = state.history.filter((h) => h.stake === stake);
    const hits = plays.filter((h) => h.correct).length;
    return { stake, plays: plays.length, rate: plays.length ? hits / plays.length : null };
  });

  return (
    <div className="rounded-[6px] border border-[#27364B] bg-[#0A101B] p-6">
      <h2 className="inline-flex items-center gap-2 text-[13px] font-semibold uppercase tracking-[0.14em] text-[#8EDCE8]">
        <Brain className="h-4 w-4" aria-hidden="true" />
        {fr ? "Ce que le croupier sait de vous" : "What the croupier knows about you"}
      </h2>
      <p className="mt-3 text-[14px] leading-[1.5] text-[#DDE3EA]">{styleText[profile.style]}</p>

      <h3 className="mt-5 text-[13px] font-semibold text-[#F3F0E8]">
        {fr ? "Votre flair par thème (estimation bayésienne)" : "Your flair per theme (Bayesian estimate)"}
      </h3>
      <ul className="mt-2 space-y-2">
        {skills.map((s) => {
          const label = CATEGORIES.find((c) => c.slug === s.slug)?.shortLabel[locale] ?? s.slug;
          const pct = Math.round(s.mean * 100);
          return (
            <li key={s.slug} className="grid grid-cols-[80px_1fr_44px] items-center gap-2 text-[13px]">
              <span className="text-[#DDE3EA]">{label}</span>
              <span className="h-2 overflow-hidden rounded-full bg-white/10" aria-hidden="true">
                <span className="block h-full bg-[#D9B66F]" style={{ width: `${pct}%` }} />
              </span>
              <span className="text-right text-[#B8C0CC]">
                {pct} %<span className="sr-only">{fr ? `, ${s.answers} réponses` : `, ${s.answers} answers`}</span>
              </span>
            </li>
          );
        })}
      </ul>
      <p className="mt-2 text-[12px] leading-[1.5] text-[#B8C0CC]">
        {fr
          ? "Le croupier tire la prochaine carte dans le thème où vous avez le plus à apprendre (échantillonnage de Thompson, l’algorithme du « bandit manchot »)."
          : "The croupier draws the next card from the theme where you have most to learn (Thompson sampling, the “one-armed bandit” algorithm)."}
      </p>

      <h3 className="mt-5 inline-flex items-center gap-2 text-[13px] font-semibold text-[#F3F0E8]">
        <Target className="h-4 w-4 text-[#D9B66F]" aria-hidden="true" />
        {fr ? "Votre certitude est-elle juste ?" : "Is your certainty right?"}
      </h3>
      <table className="mt-2 w-full text-left text-[13px]">
        <thead className="text-[#B8C0CC]">
          <tr>
            <th scope="col" className="py-1 font-medium">{fr ? "Mise" : "Stake"}</th>
            <th scope="col" className="py-1 font-medium">{fr ? "Annoncé" : "Claimed"}</th>
            <th scope="col" className="py-1 font-medium">{fr ? "Réel" : "Actual"}</th>
          </tr>
        </thead>
        <tbody>
          {byStake.map((row) => (
            <tr key={row.stake} className="border-t border-[#27364B]">
              <td className="py-1.5">{row.stake}</td>
              <td className="py-1.5">{Math.round(STAKE_CONFIDENCE[row.stake] * 100)} %</td>
              <td className="py-1.5">
                {row.rate === null ? "—" : `${Math.round(row.rate * 100)} % (${row.plays})`}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      {profile.calibration !== null && (
        <p className="mt-2 text-[12px] text-[#B8C0CC]">
          {fr ? "Score de Brier récent" : "Recent Brier score"} : {profile.calibration.toFixed(2)}{" "}
          {fr ? "(0 = parfaitement lucide, 0,25 = pile ou face)" : "(0 = perfectly lucid, 0.25 = coin toss)"}
        </p>
      )}
    </div>
  );
}
