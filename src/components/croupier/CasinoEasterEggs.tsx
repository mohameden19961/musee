"use client";

import React, { useEffect, useState } from "react";
import { useMuseum } from "@/components/providers/MuseumProvider";
import { awardChips, useSoundEnabled } from "@/lib/croupier/state";
import { sounds } from "@/lib/croupier/sound";

const KONAMI = [
  "arrowup", "arrowup", "arrowdown", "arrowdown",
  "arrowleft", "arrowright", "arrowleft", "arrowright", "b", "a",
];
const KONAMI_BONUS = 7;

/**
 * Hidden casino references, mounted once in the root layout:
 * - the Konami code anywhere in the museum triggers a jackpot (+7 memory chips);
 * - a croupier greets curious developers in the browser console.
 */
export function CasinoEasterEggs() {
  const { locale } = useMuseum();
  const soundOn = useSoundEnabled();
  const [jackpot, setJackpot] = useState(false);

  useEffect(() => {
    console.log(
      "%c🎰 Les jeux sont faits, rien ne va plus.%c\nVous lisez le code ? Le croupier de /croupier vous attend. Indice : ↑ ↑ ↓ ↓ ← → ← → B A",
      "font-size:16px;font-weight:bold;color:#D9B66F",
      "color:#8EDCE8"
    );
  }, []);

  useEffect(() => {
    let progress = 0;
    const onKey = (event: KeyboardEvent) => {
      const key = event.key.toLowerCase();
      progress = key === KONAMI[progress] ? progress + 1 : key === KONAMI[0] ? 1 : 0;
      if (progress === KONAMI.length) {
        progress = 0;
        awardChips(KONAMI_BONUS);
        setJackpot(true);
        if (soundOn) sounds.jackpot();
        window.setTimeout(() => setJackpot(false), 4000);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [soundOn]);

  return (
    <div aria-live="assertive" className="pointer-events-none fixed inset-x-0 top-24 z-50 flex justify-center px-4">
      {jackpot && (
        <p className="croupier-jackpot rounded-[6px] border-2 border-[#101827] bg-[#D9B66F] px-6 py-4 text-center font-heading text-[22px] font-bold text-[#101827] shadow-2xl">
          🎰 JACKPOT ! 7 · 7 · 7 —{" "}
          {locale === "fr"
            ? `code secret trouvé : +${KONAMI_BONUS} jetons de mémoire`
            : `secret code found: +${KONAMI_BONUS} memory chips`}
        </p>
      )}
    </div>
  );
}
