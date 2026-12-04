"use client";

import { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";
import { Icon } from "./icon";

type Prefs = {
  scale: number; // 0.9 – 1.5
  calm: boolean; // lecture épurée / anti-surcharge cognitive
  contrast: boolean;
  lisible: boolean; // police Atkinson Hyperlegible + espacement
  reduceMotion: boolean;
};

const DEFAULT: Prefs = { scale: 1, calm: false, contrast: false, lisible: false, reduceMotion: false };
const KEY = "cameleon-a11y";

const Ctx = createContext<{ prefs: Prefs; set: (p: Partial<Prefs>) => void }>({
  prefs: DEFAULT,
  set: () => {},
});

export const useA11y = () => useContext(Ctx);

export function A11yProvider({ children }: { children: React.ReactNode }) {
  const [prefs, setPrefs] = useState<Prefs>(DEFAULT);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(KEY);
      // eslint-disable-next-line react-hooks/set-state-in-effect -- hydrate from storage once
      if (saved) setPrefs({ ...DEFAULT, ...JSON.parse(saved) });
    } catch {}
  }, []);

  useEffect(() => {
    const h = document.documentElement;
    h.style.setProperty("--font-scale", String(prefs.scale));
    h.dataset.calm = prefs.calm ? "on" : "off";
    h.dataset.contrast = prefs.contrast ? "high" : "normal";
    h.dataset.font = prefs.lisible ? "lisible" : "normal";
    h.dataset.motion = prefs.reduceMotion ? "reduce" : "normal";
    localStorage.setItem(KEY, JSON.stringify(prefs));
  }, [prefs]);

  const set = useCallback((p: Partial<Prefs>) => setPrefs((s) => ({ ...s, ...p })), []);

  return (
    <Ctx.Provider value={{ prefs, set }}>
      {children}
      <A11yPanel />
    </Ctx.Provider>
  );
}

function Toggle({ label, hint, on, onChange }: { label: string; hint: string; on: boolean; onChange: (v: boolean) => void }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={on}
      onClick={() => onChange(!on)}
      className="flex w-full items-center justify-between gap-4 rounded-xl border border-black/10 px-4 py-3 text-left hover:bg-black/5"
    >
      <span>
        <span className="block font-semibold">{label}</span>
        <span className="block text-sm text-neutral-600">{hint}</span>
      </span>
      <span aria-hidden className={`relative h-7 w-12 shrink-0 rounded-full transition ${on ? "bg-[#3643ba]" : "bg-neutral-300"}`}>
        <span className={`absolute top-1 h-5 w-5 rounded-full bg-white shadow transition ${on ? "left-6" : "left-1"}`} />
      </span>
    </button>
  );
}

function A11yPanel() {
  const { prefs, set } = useA11y();
  const [open, setOpen] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);
  const btnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    panelRef.current?.querySelector<HTMLElement>("button, input")?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        btnRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <>
      <button
        ref={btnRef}
        type="button"
        aria-expanded={open}
        aria-controls="a11y-panel"
        onClick={() => setOpen((o) => !o)}
        className="fixed bottom-5 left-5 z-50 flex items-center gap-2 rounded-full bg-[#ffd23f] px-5 py-3 font-bold text-black shadow-lg ring-2 ring-black/80 hover:scale-105"
      >
        <Icon name="eye" /> Confort de lecture
      </button>
      {open && (
        <div
          ref={panelRef}
          id="a11y-panel"
          role="dialog"
          aria-modal="false"
          aria-labelledby="a11y-title"
          className="fixed bottom-20 left-5 z-50 w-[min(92vw,380px)] space-y-3 rounded-2xl bg-white p-5 text-neutral-900 shadow-2xl ring-1 ring-black/10"
        >
          <h2 id="a11y-title" className="text-lg font-bold">
            Confort de lecture
          </h2>
          <label className="block">
            <span className="flex justify-between font-semibold">
              Taille du texte <output>{Math.round(prefs.scale * 100)} %</output>
            </span>
            <input
              type="range"
              min={0.9}
              max={1.5}
              step={0.05}
              value={prefs.scale}
              onChange={(e) => set({ scale: Number(e.target.value) })} aria-label="Taille du texte"
              className="w-full accent-[#3643ba]"
            />
          </label>
          <Toggle label="Lecture épurée" hint="Masque le superflu, une info à la fois" on={prefs.calm} onChange={(v) => set({ calm: v })} />
          <Toggle label="Police très lisible" hint="Atkinson Hyperlegible, espacement accru" on={prefs.lisible} onChange={(v) => set({ lisible: v })} />
          <Toggle label="Contraste élevé" hint="Noir, blanc et jaune" on={prefs.contrast} onChange={(v) => set({ contrast: v })} />
          <Toggle label="Réduire les animations" hint="Aucun mouvement à l'écran" on={prefs.reduceMotion} onChange={(v) => set({ reduceMotion: v })} />
          <button type="button" onClick={() => set(DEFAULT)} className="text-sm font-semibold underline">
            Réinitialiser
          </button>
        </div>
      )}
    </>
  );
}

/** Synthèse vocale du produit (Web Speech API, voix française du navigateur). */
export function ReadAloud({ text, className = "" }: { text: string; className?: string }) {
  const [speaking, setSpeaking] = useState(false);
  const [supported, setSupported] = useState(false);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- feature detection after mount
    setSupported("speechSynthesis" in window);
    return () => window.speechSynthesis?.cancel();
  }, []);

  if (!supported) return null;

  const toggle = () => {
    const synth = window.speechSynthesis;
    if (speaking) {
      synth.cancel();
      setSpeaking(false);
      return;
    }
    const u = new SpeechSynthesisUtterance(text);
    u.lang = "fr-FR";
    u.rate = 0.95;
    const fr = synth.getVoices().find((v) => v.lang.startsWith("fr"));
    if (fr) u.voice = fr;
    u.onend = () => setSpeaking(false);
    u.onerror = () => setSpeaking(false);
    synth.speak(u);
    setSpeaking(true);
  };

  return (
    <button type="button" onClick={toggle} aria-pressed={speaking} className={className}>
      <Icon name={speaking ? "stop" : "speak"} /> {speaking ? "Arrêter la lecture" : "Écouter le produit"}
    </button>
  );
}
