"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import type { Cartel } from "@/data/extras";
import type { ProductKind } from "@/lib/types";
import { Icon } from "./icon";

/* ------------------------------------------------------------------ */
/* Salle des innovations : cartels de musée                            */
/* ------------------------------------------------------------------ */

export function InnovationsRoom({ cartels, kind }: { cartels: Cartel[]; kind: ProductKind }) {
  const tech = kind === "technique";
  return (
    <section id="musee" aria-labelledby="musee-title" className="scroll-mt-20">
      <p className={`font-mono text-xs uppercase tracking-[0.25em] ${tech ? "text-accent" : "text-muted"}`}>
        Nuit de l&apos;Info 2026 · Musée des réussites de l&apos;Humanité, 2006 → 2046
      </p>
      <h2 id="musee-title" className={`font-display text-3xl font-black sm:text-4xl ${tech ? "uppercase [font-stretch:115%]" : ""}`}>
        Salle des innovations
      </h2>
      <p className="mt-1 max-w-2xl text-muted">Ce produit ordinaire embarque des réussites humaines. Les voici exposées, cartel par cartel.</p>
      <ol className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {cartels.map((c, i) => (
          <li
            key={c.title}
            className={`relative flex flex-col rounded-skin border p-5 ${
              c.future ? "border-pop bg-[linear-gradient(135deg,var(--card),color-mix(in_srgb,var(--pop)_14%,var(--card)))]" : "border-line bg-card"
            }`}
          >
            <p className="flex items-center justify-between font-mono text-xs uppercase tracking-wider text-muted">
              <span>N° {String(i + 1).padStart(3, "0")}</span>
              <span className={c.future ? "font-bold text-star" : ""}>{c.period}</span>
            </p>
            <h3 className="mt-3 font-display text-lg font-bold leading-snug">{c.title}</h3>
            <p className="mt-2 text-sm text-muted">{c.text}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Visite guidée : la fiche produit se visite comme un musée           */
/* ------------------------------------------------------------------ */

export type TourStep = { target: string; title: string; text: string };

export function GuidedTour({ steps, kind }: { steps: TourStep[]; kind: ProductKind }) {
  const [step, setStep] = useState<number | null>(null);
  const [voice, setVoice] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);
  const openerRef = useRef<HTMLButtonElement>(null);

  const close = useCallback(() => {
    setStep(null);
    window.speechSynthesis?.cancel();
    document.querySelectorAll("[data-tour-active]").forEach((el) => el.removeAttribute("data-tour-active"));
    openerRef.current?.focus();
  }, []);

  useEffect(() => {
    if (step === null) return;
    document.querySelectorAll("[data-tour-active]").forEach((el) => el.removeAttribute("data-tour-active"));
    const heading = document.getElementById(steps[step].target);
    const el = (heading?.closest("section") ?? heading) as HTMLElement | null;
    if (el) {
      el.setAttribute("data-tour-active", "");
      const reduce = document.documentElement.dataset.motion === "reduce" || window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      el.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
    }
    panelRef.current?.focus();
    if (voice && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(`${steps[step].title}. ${steps[step].text}`);
      u.lang = "fr-FR";
      window.speechSynthesis.speak(u);
    }
  }, [step, steps, voice]);

  useEffect(() => {
    if (step === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") setStep((s) => (s !== null && s < steps.length - 1 ? s + 1 : s));
      if (e.key === "ArrowLeft") setStep((s) => (s ? s - 1 : s));
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [step, steps.length, close]);

  const tech = kind === "technique";

  return (
    <>
      <button
        ref={openerRef}
        type="button"
        onClick={() => setStep(0)}
        className={`inline-flex items-center gap-2 font-semibold ${
          tech ? "rounded-skin border border-pop px-4 py-2 font-mono text-sm uppercase tracking-wider text-pop" : "rounded-full border-2 border-accent px-4 py-2 text-accent"
        }`}
      >
        <Icon name="museum" /> Visite guidée
      </button>

      {step !== null &&
        createPortal(
        <div
          ref={panelRef}
          tabIndex={-1}
          role="dialog"
          aria-modal="false"
          aria-labelledby="tour-title"
          aria-describedby="tour-text"
          className="fixed inset-x-3 bottom-3 z-[60] mx-auto max-w-xl rounded-2xl bg-[#fffdf7] p-5 text-[#16181d] shadow-2xl ring-1 ring-black/10 outline-none sm:bottom-6"
        >
          <p className="flex items-center justify-between font-mono text-xs uppercase tracking-[0.2em] text-[#555b6b]">
            <span>
              <Icon name="museum" /> Visite guidée · œuvre {step + 1}/{steps.length}
            </span>
            <button type="button" onClick={close} className="rounded px-2 py-1 font-sans text-sm normal-case tracking-normal hover:bg-black/5">
              Quitter (Échap)
            </button>
          </p>
          <div aria-live="polite">
            <h2 id="tour-title" className="mt-2 font-display text-xl font-bold">
              {steps[step].title}
            </h2>
            <p id="tour-text" className="mt-1 text-[#3b3f4a]">
              {steps[step].text}
            </p>
          </div>
          <div className="mt-4 flex flex-wrap items-center gap-2">
            <button type="button" disabled={step === 0} onClick={() => setStep(step - 1)} className="rounded-xl border border-black/15 px-4 py-2 font-semibold disabled:opacity-40">
              ← Précédente
            </button>
            {step < steps.length - 1 ? (
              <button type="button" onClick={() => setStep(step + 1)} className="rounded-xl bg-[#3643ba] px-4 py-2 font-bold text-white">
                Suivante →
              </button>
            ) : (
              <button type="button" onClick={close} className="rounded-xl bg-[#3643ba] px-4 py-2 font-bold text-white">
                Fin de la visite
              </button>
            )}
            <label className="ml-auto flex items-center gap-2 text-sm font-semibold">
              <input type="checkbox" checked={voice} onChange={(e) => setVoice(e.target.checked)} className="h-4 w-4 accent-[#3643ba]" />
              <Icon name="speak" /> Audioguide
            </label>
          </div>
          <div className="mt-3 flex gap-1" aria-hidden>
            {steps.map((_, i) => (
              <span key={i} className={`h-1 flex-1 rounded-full ${i <= step ? "bg-[#3643ba]" : "bg-black/10"}`} />
            ))}
          </div>
        </div>,
          document.body,
        )}
    </>
  );
}
