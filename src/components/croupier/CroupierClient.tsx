"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Brain,
  Coins,
  Dices,
  Eye,
  RotateCcw,
  Sparkles,
  Volume2,
  VolumeX,
} from "lucide-react";
import { useMuseum } from "@/components/providers/MuseumProvider";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Container } from "@/components/layout/Container";
import { ImagePlaceholder } from "@/components/ui/ImagePlaceholder";
import { ClassificationBadge } from "@/components/ui/Badge";
import { useIsFading } from "@/components/experience/Memory";
import { CroupierAvatar, type CroupierMood } from "@/components/croupier/CroupierAvatar";
import { CroupierInsights } from "@/components/croupier/CroupierInsights";
import { CATEGORIES } from "@/lib/constants";
import { reviveMemory, useRevivedMemories, readRevivedMemories } from "@/lib/memories";
import {
  dealRound,
  difficultyFor,
  getArtifactOrThrow,
  JACKPOT_BONUS,
  JACKPOT_STREAK,
  localRoundText,
  pickArtifact,
  profileOf,
  resolveBet,
  type Answer,
  type Resolution,
  type RoundSpec,
  type RoundText,
  type Stake,
} from "@/lib/croupier/engine";
import {
  readGameState,
  resetGame,
  saveGameState,
  setSoundEnabled,
  useGameState,
  useSoundEnabled,
} from "@/lib/croupier/state";
import { sounds } from "@/lib/croupier/sound";
import type { Locale } from "@/types/museum";
import { cn } from "@/lib/utils";

type Round = { spec: RoundSpec; text: RoundText };
type Phase = "idle" | "dealing" | "betting" | "revealed";

/** After this many failed calls, the table stays on the local croupier. */
const MAX_AI_FAILURES = 2;
const AI_TIMEOUT_MS = 10_000;

/** The server has no language model configured: stop asking for this session. */
class AiNotConfigured extends Error {}

async function fetchAiText(
  spec: RoundSpec,
  locale: Locale,
  profile: ReturnType<typeof profileOf>
): Promise<RoundText | null> {
  try {
    const response = await fetch("/api/croupier", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ spec, locale, profile }),
      signal: AbortSignal.timeout(AI_TIMEOUT_MS),
    });
    if (!response.ok) {
      const body = (await response.json().catch(() => null)) as { error?: string } | null;
      if (body?.error === "ai_not_configured") throw new AiNotConfigured();
      return null;
    }
    const data = (await response.json()) as Partial<RoundText>;
    if (!data.claim || !data.explanation || !data.tell || !data.croupierLine) return null;
    return {
      claim: data.claim,
      explanation: data.explanation,
      tell: data.tell,
      croupierLine: data.croupierLine,
      source: "ai",
      model: typeof data.model === "string" ? data.model.slice(0, 60) : undefined,
    };
  } catch (error) {
    if (error instanceof AiNotConfigured) throw error;
    return null;
  }
}

/** Reads ?objet=<slug> once, so "Défier le croupier" on an exhibit page deals that exhibit. */
function takeRequestedSlug(): string | null {
  const params = new URLSearchParams(window.location.search);
  const slug = params.get("objet");
  if (!slug) return null;
  params.delete("objet");
  const query = params.toString();
  window.history.replaceState(null, "", `${window.location.pathname}${query ? `?${query}` : ""}`);
  try {
    getArtifactOrThrow(slug);
    return slug;
  } catch {
    return null;
  }
}

export function CroupierClient() {
  const { locale } = useMuseum();
  const fr = locale === "fr";
  const game = useGameState();
  const soundOn = useSoundEnabled();
  useRevivedMemories(); // re-render when a memory is revived

  const [phase, setPhase] = useState<Phase>("idle");
  const [round, setRound] = useState<Round | null>(null);
  const [stake, setStake] = useState<Stake>(1);
  const [result, setResult] = useState<(Resolution & { answer: Answer; revived: boolean }) | null>(null);
  const aiFailures = useRef(0);
  const claimRef = useRef<HTMLParagraphElement>(null);
  const resultRef = useRef<HTMLHeadingElement>(null);

  const sfx = useCallback(
    (name: keyof typeof sounds) => {
      if (soundOn) sounds[name]();
    },
    [soundOn]
  );

  const deal = useCallback(async () => {
    setPhase("dealing");
    setResult(null);
    sfx("deal");

    const state = readGameState();
    const profile = profileOf(state);
    const requested = takeRequestedSlug();
    const artifact = requested
      ? getArtifactOrThrow(requested)
      : pickArtifact(state, readRevivedMemories());
    const difficulty = difficultyFor(state);
    const aiUsable = aiFailures.current < MAX_AI_FAILURES && navigator.onLine;

    let spec = dealRound(artifact, difficulty, aiUsable);
    let text: RoundText | null = null;
    if (aiUsable) {
      try {
        text = await fetchAiText(spec, locale, profile);
        if (!text) aiFailures.current += 1;
      } catch {
        aiFailures.current = MAX_AI_FAILURES; // no model on the server: local croupier only
      }
    }
    if (!text && spec.kind === "fact") {
      // Only the AI can write "fact" bluffs: deal a data-based claim instead.
      spec = dealRound(artifact, difficulty, false);
    }
    text ??= localRoundText(spec, profile, locale);

    setRound({ spec, text });
    setStake((s) => (s > state.chips ? 1 : s));
    setPhase("betting");
    requestAnimationFrame(() => claimRef.current?.focus());
  }, [locale, sfx]);

  const bet = useCallback(
    (answer: Answer) => {
      if (!round || phase !== "betting") return;
      const state = readGameState();
      const resolution = resolveBet(state, round.spec, answer, stake);
      saveGameState(resolution.next);

      const artifact = getArtifactOrThrow(round.spec.slug);
      const revived =
        resolution.correct &&
        artifact.type === "fictional" &&
        !readRevivedMemories().includes(artifact.slug);
      if (resolution.correct && artifact.type === "fictional") reviveMemory(artifact.slug);

      setResult({ ...resolution, answer, revived });
      setPhase("revealed");
      sfx(resolution.jackpot ? "jackpot" : resolution.correct ? "win" : "lose");
      requestAnimationFrame(() => resultRef.current?.focus());
    },
    [phase, round, stake, sfx]
  );

  const chooseStake = (value: Stake) => {
    setStake(value);
    sfx("chip");
  };

  // Keyboard shortcuts: V / B to answer, 1–3 to stake, N for the next card.
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      if (target && ["INPUT", "TEXTAREA", "SELECT"].includes(target.tagName)) return;
      if (event.ctrlKey || event.metaKey || event.altKey) return;
      const key = event.key.toLowerCase();
      if (phase === "betting") {
        if (key === "v" || key === "t") bet("truth");
        else if (key === "b") bet("bluff");
        else if (["1", "2", "3"].includes(key) && Number(key) <= game.chips) {
          setStake(Number(key) as Stake);
        }
      } else if ((phase === "idle" || phase === "revealed") && key === "n") {
        void deal();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [phase, bet, deal, game.chips]);

  const artifact = round ? getArtifactOrThrow(round.spec.slug) : null;
  const mood: CroupierMood =
    phase === "dealing" ? "thinking"
    : phase === "revealed" && result ? (result.correct ? "impressed" : "smug")
    : "neutral";

  return (
    <div className="flex min-h-screen flex-col bg-[#101827] text-white">
      <Header tone="dark" />

      <main className="flex-1 pb-24 pt-10 lg:pt-14">
        <Container>
          {/* Intro */}
          <div className="max-w-3xl">
            <p className="inline-flex items-center gap-2 text-[12px] font-bold uppercase tracking-[0.2em] text-[#D9B66F]">
              <Dices className="h-4 w-4" aria-hidden="true" />
              {fr ? "Salle des jeux du temps" : "The time games room"}
            </p>
            <h1 className="mt-3 font-heading text-[36px] font-semibold leading-[1.08] tracking-[-0.02em] md:text-[48px] lg:text-[56px]">
              {fr ? "Le Bluff du Croupier 2046" : "The 2046 Croupier’s Bluff"}
            </h1>
            <p className="mt-4 text-[16px] leading-[1.6] text-[#DDE3EA] sm:text-[18px]">
              {fr
                ? "Le croupier retourne une carte du musée et affirme quelque chose. Vérité ou bluff ? Misez vos jetons de mémoire selon votre certitude. Chaque bonne réponse sur un objet ✦ imaginé ravive son souvenir dans tout le musée."
                : "The croupier turns over a museum card and makes a claim. Truth or bluff? Bet your memory chips according to how sure you are. Every right answer on an ✦ imagined exhibit revives its memory across the whole museum."}
            </p>
            <p className="mt-2 text-[13px] text-[#B8C0CC]">
              {fr
                ? "Aucun argent réel : les jetons ne s’achètent pas et ne se gagnent qu’en jouant. Pas de chronomètre, jouable entièrement au clavier."
                : "No real money: chips can’t be bought and are only won by playing. No timer, fully playable with the keyboard."}
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* ─────────── The table ─────────── */}
            <section
              aria-labelledby="table-title"
              className="croupier-felt rounded-[8px] border border-[#D9B66F]/40 p-5 sm:p-8 lg:col-span-8"
            >
              <h2 id="table-title" className="sr-only">
                {fr ? "Table de jeu" : "Game table"}
              </h2>

              {/* Croupier speech */}
              <div className="flex items-start gap-4">
                <CroupierAvatar mood={mood} className="h-16 w-16 sm:h-20 sm:w-20" />
                <div className="rounded-[6px] bg-[#101827]/80 px-4 py-3">
                  <p className="text-[12px] font-bold uppercase tracking-[0.14em] text-[#D9B66F]">
                    {fr ? "Le croupier" : "The croupier"}
                  </p>
                  <p className="mt-1 text-[16px] leading-[1.5] text-[#F3F0E8]">
                    {phase === "dealing"
                      ? fr ? "Je bats les cartes… et je prépare mon affirmation." : "Shuffling… and preparing my claim."
                      : round
                      ? round.text.croupierLine
                      : fr
                      ? "Rien ne va plus ? Au contraire : tout commence. Distribuez la première carte."
                      : "Rien ne va plus? On the contrary: it all begins. Deal the first card."}
                  </p>
                  {round && (
                    <p className="mt-2 inline-flex items-center gap-1.5 text-[12px] text-[#B8C0CC]">
                      <Brain className="h-3.5 w-3.5" aria-hidden="true" />
                      {round.text.source === "ai"
                        ? fr ? `Voix du croupier : IA ${round.text.model ?? ""}` : `Croupier voice: ${round.text.model ?? ""} AI`
                        : fr ? "Croupier : IA algorithmique locale (modèle bayésien, sans serveur)" : "Croupier: local algorithmic AI (Bayesian model, no server)"}
                    </p>
                  )}
                </div>
              </div>

              {/* Card */}
              {phase === "idle" || !artifact || !round ? (
                <div className="mt-8 flex flex-col items-center gap-6 py-6 text-center">
                  <div className="croupier-card-back h-[220px] w-[156px] rounded-[10px] border-2 border-[#D9B66F]" aria-hidden="true" />
                  <button
                    type="button"
                    onClick={() => void deal()}
                    disabled={phase === "dealing"}
                    className="inline-flex min-h-[52px] cursor-pointer items-center gap-2 rounded-[2px] bg-[#D9B66F] px-8 text-[14px] font-bold uppercase tracking-[0.12em] text-[#101827] hover:bg-[#e3c68a] disabled:cursor-wait disabled:opacity-70"
                  >
                    <Dices className="h-5 w-5" aria-hidden="true" />
                    {phase === "dealing"
                      ? fr ? "Distribution…" : "Dealing…"
                      : fr ? "Faites vos jeux : distribuer" : "Place your bets: deal"}
                  </button>
                </div>
              ) : (
                <RoundView
                  key={round.text.claim}
                  artifactSlug={artifact.slug}
                  round={round}
                  phase={phase}
                  stake={stake}
                  chips={game.chips}
                  result={result}
                  locale={locale}
                  claimRef={claimRef}
                  resultRef={resultRef}
                  onStake={chooseStake}
                  onBet={bet}
                  onNext={() => void deal()}
                />
              )}

              <p className="mt-6 text-[12px] text-[#B8C0CC]">
                {fr
                  ? "Raccourcis : V = vrai · B = bluff · 1, 2, 3 = mise · N = carte suivante"
                  : "Shortcuts: V = truth · B = bluff · 1, 2, 3 = stake · N = next card"}
              </p>
            </section>

            {/* ─────────── Side panel ─────────── */}
            <aside className="flex flex-col gap-6 lg:col-span-4" aria-label={fr ? "Votre jeu" : "Your game"}>
              <div className="rounded-[6px] border border-[#27364B] bg-[#0A101B] p-6">
                <p className="inline-flex items-center gap-2 text-[13px] font-semibold uppercase tracking-[0.14em] text-[#D9B66F]">
                  <Coins className="h-4 w-4" aria-hidden="true" />
                  {fr ? "Jetons de mémoire" : "Memory chips"}
                </p>
                <p className="mt-2 font-heading text-[48px] font-semibold leading-none" aria-live="polite">
                  {game.chips}
                </p>
                <dl className="mt-4 grid grid-cols-3 gap-2 text-center text-[13px]">
                  <div className="rounded-[4px] bg-[#27364B]/60 p-2">
                    <dt className="text-[#B8C0CC]">{fr ? "Série" : "Streak"}</dt>
                    <dd className="mt-1 text-[18px] font-semibold">{game.streak}</dd>
                  </div>
                  <div className="rounded-[4px] bg-[#27364B]/60 p-2">
                    <dt className="text-[#B8C0CC]">{fr ? "Record" : "Best"}</dt>
                    <dd className="mt-1 text-[18px] font-semibold">{game.bestStreak}</dd>
                  </div>
                  <div className="rounded-[4px] bg-[#27364B]/60 p-2">
                    <dt className="text-[#B8C0CC]">Jackpots</dt>
                    <dd className="mt-1 text-[18px] font-semibold">{game.jackpots}</dd>
                  </div>
                </dl>
                <p className="mt-3 text-[13px] leading-[1.5] text-[#B8C0CC]">
                  {fr
                    ? `${JACKPOT_STREAK} bonnes réponses d’affilée = jackpot : +${JACKPOT_BONUS} jetons.`
                    : `${JACKPOT_STREAK} right answers in a row = jackpot: +${JACKPOT_BONUS} chips.`}
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => setSoundEnabled(!soundOn)}
                    aria-pressed={soundOn}
                    className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-[2px] border border-[#4A5A72] px-3 text-[13px] font-semibold hover:border-[#8EDCE8]"
                  >
                    {soundOn ? <Volume2 className="h-4 w-4" aria-hidden="true" /> : <VolumeX className="h-4 w-4" aria-hidden="true" />}
                    {fr ? "Sons du casino" : "Casino sounds"}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      resetGame();
                      setRound(null);
                      setResult(null);
                      setPhase("idle");
                    }}
                    className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-[2px] border border-[#4A5A72] px-3 text-[13px] font-semibold hover:border-[#D9B66F]"
                  >
                    <RotateCcw className="h-4 w-4" aria-hidden="true" />
                    {fr ? "Nouvelle partie" : "New game"}
                  </button>
                </div>
              </div>

              <CroupierInsights state={game} locale={locale} />
            </aside>
          </div>
        </Container>
      </main>
      <Footer />
    </div>
  );
}

/* ───────────────────────── One round ───────────────────────── */

type RoundViewProps = {
  artifactSlug: string;
  round: Round;
  phase: Phase;
  stake: Stake;
  chips: number;
  result: (Resolution & { answer: Answer; revived: boolean }) | null;
  locale: Locale;
  claimRef: React.RefObject<HTMLParagraphElement | null>;
  resultRef: React.RefObject<HTMLHeadingElement | null>;
  onStake: (stake: Stake) => void;
  onBet: (answer: Answer) => void;
  onNext: () => void;
};

function RoundView({
  artifactSlug,
  round,
  phase,
  stake,
  chips,
  result,
  locale,
  claimRef,
  resultRef,
  onStake,
  onBet,
  onNext,
}: RoundViewProps) {
  const fr = locale === "fr";
  const artifact = getArtifactOrThrow(artifactSlug);
  const fading = useIsFading(artifact);
  const revealed = phase === "revealed" && result;
  const category = CATEGORIES.find((c) => c.slug === artifact.category);

  return (
    <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-[220px_1fr]">
      {/* The card */}
      <div className="croupier-card-in mx-auto w-[220px] overflow-hidden rounded-[10px] border-2 border-[#D9B66F] bg-[#F3F0E8] text-[#101827] shadow-[0_12px_30px_rgba(0,0,0,0.45)]">
        <div className="relative">
          <ImagePlaceholder imageId={artifact.imageId} className="h-[150px] w-full" sizes="220px" fading={fading} />
          <div className="absolute left-2 top-2 z-10">
            {revealed ? (
              <ClassificationBadge type={artifact.type} />
            ) : (
              <span className="inline-flex items-center rounded-full bg-[#101827] px-3 py-1 text-[12px] font-bold uppercase tracking-[0.08em] text-[#F3F0E8]">
                {fr ? "? Classement caché" : "? Label hidden"}
              </span>
            )}
          </div>
        </div>
        <div className="p-3">
          <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#7A5C17]">
            {category?.label[locale]}
          </p>
          <p className="mt-1 font-heading text-[17px] font-semibold leading-[1.2]">{artifact.name[locale]}</p>
          <p className="mt-1 text-[12px] text-[#4A5568]">♠ ♥ ♦ ♣</p>
        </div>
      </div>

      {/* Claim and bet */}
      <div>
        <p className="text-[12px] font-bold uppercase tracking-[0.16em] text-[#8EDCE8]">
          {fr ? "L’affirmation du croupier" : "The croupier’s claim"}
        </p>
        <p
          ref={claimRef}
          tabIndex={-1}
          className="mt-2 font-heading text-[22px] font-semibold leading-[1.3] text-white outline-none sm:text-[24px]"
        >
          {round.text.claim}
        </p>

        {phase === "betting" && (
          <div className="mt-6">
            <fieldset>
              <legend className="text-[14px] font-semibold text-[#F3F0E8]">
                {fr ? "Votre mise = votre certitude" : "Your stake = your certainty"}
              </legend>
              <div className="mt-3 flex flex-wrap gap-3">
                {([1, 2, 3] as Stake[]).map((value) => (
                  <label
                    key={value}
                    className={cn(
                      "croupier-chip inline-flex min-h-[56px] min-w-[96px] cursor-pointer flex-col items-center justify-center rounded-full border-2 px-4 text-center text-[13px] font-semibold transition-colors has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-[#8EDCE8]",
                      stake === value
                        ? "border-[#D9B66F] bg-[#D9B66F] text-[#101827]"
                        : "border-[#F3F0E8]/50 bg-[#101827]/70 text-white hover:border-[#D9B66F]",
                      value > chips && "cursor-not-allowed opacity-40"
                    )}
                  >
                    <input
                      type="radio"
                      name="stake"
                      value={value}
                      checked={stake === value}
                      disabled={value > chips}
                      onChange={() => onStake(value)}
                      className="sr-only"
                    />
                    <span className="text-[16px] font-bold">
                      {value} {fr ? (value > 1 ? "jetons" : "jeton") : value > 1 ? "chips" : "chip"}
                    </span>
                    <span className="text-[11px] font-medium">
                      {value === 1 ? (fr ? "j’hésite (60 %)" : "unsure (60%)") : value === 2 ? (fr ? "plutôt sûr (75 %)" : "fairly sure (75%)") : fr ? "certain (90 %)" : "certain (90%)"}
                    </span>
                  </label>
                ))}
              </div>
            </fieldset>

            <div className="mt-6 grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => onBet("truth")}
                className="min-h-[56px] cursor-pointer rounded-[2px] bg-[#8EDCE8] px-4 text-[15px] font-bold uppercase tracking-[0.1em] text-[#101827] hover:bg-[#b2e9f1]"
              >
                ✔ {fr ? "Vrai" : "Truth"}
              </button>
              <button
                type="button"
                onClick={() => onBet("bluff")}
                className="min-h-[56px] cursor-pointer rounded-[2px] border-2 border-[#D9B66F] bg-[#101827] px-4 text-[15px] font-bold uppercase tracking-[0.1em] text-[#D9B66F] hover:bg-[#27364B]"
              >
                ✖ {fr ? "Bluff" : "Bluff"}
              </button>
            </div>
          </div>
        )}

        {revealed && (
          <div className="mt-6 rounded-[6px] border border-[#27364B] bg-[#101827]/90 p-5" role="status">
            <h3
              ref={resultRef}
              tabIndex={-1}
              className={cn(
                "font-heading text-[22px] font-semibold outline-none",
                result.correct ? "text-[#8EDCE8]" : "text-[#F0A3A3]"
              )}
            >
              {result.correct ? (fr ? "Bien joué ! " : "Well played! ") : fr ? "Le croupier l’emporte. " : "The croupier wins. "}
              {round.spec.bluff ? (fr ? "C’était un bluff." : "It was a bluff.") : fr ? "C’était la vérité." : "It was the truth."}
            </h3>
            <p className="mt-1 text-[14px] font-semibold text-[#D9B66F]">
              {result.delta >= 0 ? "+" : ""}
              {result.delta} {fr ? "jetons" : "chips"}
              {result.credit && (fr ? " · La maison vous prête 5 jetons pour continuer." : " · The house lends you 5 chips to keep playing.")}
            </p>

            {result.jackpot && (
              <p className="croupier-jackpot mt-3 rounded-[4px] bg-[#D9B66F] px-4 py-3 text-center font-heading text-[20px] font-bold tracking-[0.08em] text-[#101827]">
                🎰 JACKPOT ! +{JACKPOT_BONUS} {fr ? "jetons de mémoire" : "memory chips"}
              </p>
            )}
            {result.revived && (
              <p className="mt-3 inline-flex items-center gap-2 text-[14px] text-[#8EDCE8]">
                <Sparkles className="h-4 w-4" aria-hidden="true" />
                {fr ? "Souvenir ravivé : son image reprend ses couleurs dans tout le musée." : "Memory revived: its picture regains its colours across the museum."}
              </p>
            )}

            <dl className="mt-4 space-y-3 text-[15px] leading-[1.55]">
              <div>
                <dt className="font-semibold text-[#F3F0E8]">{fr ? "La vérité" : "The truth"}</dt>
                <dd className="text-[#DDE3EA]">{round.text.explanation}</dd>
              </div>
              <div>
                <dt className="inline-flex items-center gap-1.5 font-semibold text-[#F3F0E8]">
                  <Eye className="h-4 w-4" aria-hidden="true" />
                  {fr ? "L’indice à repérer" : "The clue to spot"}
                </dt>
                <dd className="text-[#DDE3EA]">{round.text.tell}</dd>
              </div>
            </dl>

            <div className="mt-5 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={onNext}
                className="inline-flex min-h-[48px] cursor-pointer items-center gap-2 rounded-[2px] bg-[#D9B66F] px-6 text-[13px] font-bold uppercase tracking-[0.1em] text-[#101827] hover:bg-[#e3c68a]"
              >
                {fr ? "Carte suivante" : "Next card"}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
              <Link
                href={`/artifacts/${artifact.slug}`}
                className="inline-flex min-h-[48px] items-center rounded-[2px] border border-white/70 px-6 text-[13px] font-bold uppercase tracking-[0.1em] text-white hover:border-[#D9B66F] hover:text-[#D9B66F]"
              >
                {fr ? "Vérifier dans la salle" : "Check in the room"}
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
