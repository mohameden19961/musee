"use client";

import React, { useEffect, useState, useSyncExternalStore } from "react";
import { Square, Volume2 } from "lucide-react";
import { useMuseum } from "@/components/providers/MuseumProvider";

const noop = () => () => {};

/** Reads a text aloud with the browser's speech synthesis (hidden when unsupported). */
export function ReadAloudButton({ text }: { text: string }) {
  const { locale } = useMuseum();
  const supported = useSyncExternalStore(
    noop,
    () => "speechSynthesis" in window,
    () => false
  );
  const [speaking, setSpeaking] = useState(false);

  useEffect(() => {
    return () => {
      if ("speechSynthesis" in window) window.speechSynthesis.cancel();
    };
  }, []);

  if (!supported) return null;

  const toggle = () => {
    const synth = window.speechSynthesis;
    if (speaking) {
      synth.cancel();
      setSpeaking(false);
      return;
    }
    synth.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = locale === "fr" ? "fr-FR" : "en-GB";
    utterance.rate = 0.95;
    utterance.onend = () => setSpeaking(false);
    utterance.onerror = () => setSpeaking(false);
    synth.speak(utterance);
    setSpeaking(true);
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-pressed={speaking}
      className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-full border border-[#D9B66F]/70 px-4 text-[14px] font-semibold text-[#D9B66F] transition-colors hover:bg-[#D9B66F] hover:text-[#101827]"
    >
      {speaking ? (
        <Square className="h-4 w-4" aria-hidden="true" />
      ) : (
        <Volume2 className="h-4 w-4" aria-hidden="true" />
      )}
      {speaking
        ? locale === "fr"
          ? "Arrêter la lecture"
          : "Stop reading"
        : locale === "fr"
        ? "Écouter le cartel"
        : "Listen to the label"}
    </button>
  );
}
