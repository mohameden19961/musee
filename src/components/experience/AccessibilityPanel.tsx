"use client";

import React, { useId, useRef } from "react";
import { Accessibility, X } from "lucide-react";
import { useMuseum } from "@/components/providers/MuseumProvider";
import {
  resetA11yPrefs,
  updateA11yPrefs,
  useA11yPrefs,
  type A11yPrefs,
} from "@/lib/a11y-prefs";
import { cn } from "@/lib/utils";

type ToggleKey = "highContrast" | "readable" | "reduceMotion" | "noFade";

const TOGGLES: { key: ToggleKey; label: { fr: string; en: string }; hint: { fr: string; en: string } }[] = [
  {
    key: "highContrast",
    label: { fr: "Contraste renforcé", en: "Higher contrast" },
    hint: {
      fr: "Textes secondaires en blanc pur, liens soulignés.",
      en: "Secondary text in pure white, underlined links.",
    },
  },
  {
    key: "readable",
    label: { fr: "Lecture facilitée", en: "Easier reading" },
    hint: {
      fr: "Lettres, mots et lignes plus espacés (utile en cas de dyslexie).",
      en: "Wider letter, word and line spacing (helps with dyslexia).",
    },
  },
  {
    key: "reduceMotion",
    label: { fr: "Réduire les animations", en: "Reduce motion" },
    hint: {
      fr: "Coupe les transitions et les apparitions animées.",
      en: "Turns off transitions and animated reveals.",
    },
  },
  {
    key: "noFade",
    label: { fr: "Désactiver l’effacement des souvenirs", en: "Turn off fading memories" },
    hint: {
      fr: "Les images du futur gardent toujours leurs couleurs.",
      en: "Pictures of the future always keep their colours.",
    },
  },
];

const SIZES: { value: A11yPrefs["textSize"]; label: string }[] = [
  { value: 0, label: "100 %" },
  { value: 1, label: "115 %" },
  { value: 2, label: "130 %" },
];

export function AccessibilityPanel({ tone = "dark" }: { tone?: "dark" | "ivory" }) {
  const { locale } = useMuseum();
  const prefs = useA11yPrefs();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  const fr = locale === "fr";

  return (
    <>
      <button
        type="button"
        onClick={() => dialogRef.current?.showModal()}
        aria-haspopup="dialog"
        aria-label={fr ? "Réglages d’accessibilité" : "Accessibility settings"}
        title={fr ? "Accessibilité" : "Accessibility"}
        className={cn(
          "inline-flex min-h-[44px] min-w-[44px] cursor-pointer items-center justify-center rounded-full border transition-colors",
          tone === "ivory"
            ? "border-[#101827]/30 text-[#101827] hover:border-[#101827]"
            : "border-white/35 text-white hover:border-[#D9B66F] hover:text-[#D9B66F]"
        )}
      >
        <Accessibility className="h-5 w-5" aria-hidden="true" />
      </button>

      <dialog
        ref={dialogRef}
        aria-labelledby={titleId}
        className="m-auto w-[min(92vw,520px)] rounded-[6px] border border-[#D9B66F] bg-[#101827] p-0 text-white backdrop:bg-[#0A101B]/80"
        onClick={(e) => {
          if (e.target === dialogRef.current) dialogRef.current?.close();
        }}
      >
        <div className="p-6 sm:p-7">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-[12px] font-bold uppercase tracking-[0.18em] text-[#D9B66F]">
                {fr ? "Un musée ouvert à toutes et tous" : "A museum open to everyone"}
              </p>
              <h2 id={titleId} className="mt-1 font-heading text-[26px] font-semibold">
                {fr ? "Accessibilité" : "Accessibility"}
              </h2>
            </div>
            <button
              type="button"
              onClick={() => dialogRef.current?.close()}
              aria-label={fr ? "Fermer" : "Close"}
              className="inline-flex min-h-[44px] min-w-[44px] cursor-pointer items-center justify-center rounded-full text-white hover:text-[#D9B66F]"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>

          <fieldset className="mt-6">
            <legend className="text-[15px] font-semibold">
              {fr ? "Taille du texte" : "Text size"}
            </legend>
            <div className="mt-3 grid grid-cols-3 gap-2">
              {SIZES.map((s) => (
                <button
                  key={s.value}
                  type="button"
                  aria-pressed={prefs.textSize === s.value}
                  onClick={() => updateA11yPrefs({ textSize: s.value })}
                  className={cn(
                    "min-h-[44px] cursor-pointer rounded-[2px] border text-[15px] font-semibold transition-colors",
                    prefs.textSize === s.value
                      ? "border-[#D9B66F] bg-[#D9B66F] text-[#101827]"
                      : "border-[#4A5A72] text-white hover:border-[#D9B66F]"
                  )}
                >
                  {s.label}
                </button>
              ))}
            </div>
          </fieldset>

          <ul className="mt-6 space-y-3">
            {TOGGLES.map((t) => {
              const on = prefs[t.key];
              return (
                <li key={t.key}>
                  <button
                    type="button"
                    role="switch"
                    aria-checked={on}
                    onClick={() => updateA11yPrefs({ [t.key]: !on })}
                    className="flex w-full min-h-[56px] cursor-pointer items-center justify-between gap-4 rounded-[4px] border border-[#27364B] bg-[#27364B]/50 px-4 py-3 text-left hover:border-[#D9B66F]/70"
                  >
                    <span>
                      <span className="block text-[15px] font-semibold">{t.label[locale]}</span>
                      <span className="mt-0.5 block text-[13px] text-[#DDE3EA]">{t.hint[locale]}</span>
                    </span>
                    <span
                      aria-hidden="true"
                      className={cn(
                        "relative inline-flex h-7 w-12 shrink-0 items-center rounded-full border-2 transition-colors",
                        on ? "border-[#8EDCE8] bg-[#8EDCE8]" : "border-[#8791A0] bg-transparent"
                      )}
                    >
                      <span
                        className={cn(
                          "absolute h-4 w-4 rounded-full transition-transform",
                          on ? "translate-x-[22px] bg-[#101827]" : "translate-x-[4px] bg-[#B8C0CC]"
                        )}
                      />
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#27364B] pt-5">
            <p className="text-[13px] text-[#DDE3EA]">
              {fr
                ? "Vos réglages restent sur cet appareil."
                : "Your settings stay on this device."}
            </p>
            <button
              type="button"
              onClick={() => resetA11yPrefs()}
              className="min-h-[44px] cursor-pointer px-2 text-[14px] font-semibold text-[#D9B66F] underline-offset-4 hover:underline"
            >
              {fr ? "Réinitialiser" : "Reset"}
            </button>
          </div>
        </div>
      </dialog>
    </>
  );
}
