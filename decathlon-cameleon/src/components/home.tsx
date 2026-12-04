"use client";

import { useState } from "react";
import { BASE_PATH } from "@/lib/base";
import type { CompareRow } from "@/lib/compare";
import { MorphLink } from "./brand";
import { Icon } from "./icon";

type Mini = { slug: string; name: string; kind: string; score: number; image: string; color: string };

const MAX = 10.5;

/* ---------- colour helpers ---------- */
const hex = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const mix = (a: string, b: string, t: number) =>
  `rgb(${hex(a)
    .map((v, i) => Math.round(v + (hex(b)[i] - v) * t))
    .join(",")})`;

const TONE = [
  { max: 0.35, label: "Produit du quotidien", copy: "Confortable, pas cher, en lot de 3. On choisit sa pointure et c'est réglé." },
  { max: 0.7, label: "Produit de pratique", copy: "Les bénéfices d'abord, quelques chiffres pour comparer, un conseil de taille." },
  { max: 1.01, label: "Équipement engageant", copy: "Transmission 1x12 11-44T, disques 160 mm, cadre alu 6061 : cotes par taille, atelier, coût d'entretien." },
];

const SPECS = ["Prix / paire", "Pointure", "Renforts", "Lavage", "Géométrie", "Transmission", "Freinage", "Poids par taille", "Atelier", "Coût d'entretien"];

/**
 * Le « cadran de complexité » : montre en direct comment la même page
 * se transforme quand le score de complexité du produit augmente.
 */
export function MorphDial({ products }: { products: Mini[] }) {
  const [score, setScore] = useState(products[0]?.score ?? 2);
  const t = Math.min(1, score / MAX);
  // Courbe en S : la peau reste "essentiel" puis bascule nettement autour du milieu
  const k = Math.min(1, Math.max(0, (t - 0.38) / 0.3));
  const c = k * k * (3 - 2 * k);
  const tone = TONE.find((x) => t <= x.max)!;
  const nearest = [...products].sort((a, b) => Math.abs(a.score - score) - Math.abs(b.score - score))[0];
  const visibleSpecs = SPECS.slice(0, 2 + Math.round(t * 8));
  const dark = c > 0.5;

  return (
    <section aria-labelledby="dial-title" className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-14 sm:px-6 lg:grid-cols-[1fr_1.15fr]">
      <div>
        <p className="font-mono text-xs uppercase tracking-[0.25em] text-[#3643ba]">Le principe en 1 geste</p>
        <h2 id="dial-title" className="mt-2 font-display text-4xl font-extrabold tracking-tight">
          Faites glisser la complexité.
        </h2>
        <p className="mt-3 text-[#555b6b]">
          Chaque produit reçoit un score calculé depuis son JSON : prix, sections techniques, caractéristiques, famille. La page change de forme au
          fur et à mesure.
        </p>
        <label htmlFor="dial" className="mt-8 flex justify-between font-semibold">
          Score de complexité <output className="font-mono">{score.toFixed(1)} / {MAX}</output>
        </label>
        <div className="relative mt-3">
          <input
            id="dial"
            type="range"
            min={0}
            max={MAX}
            step={0.1}
            value={score}
            onChange={(e) => setScore(Number(e.target.value))}
            aria-valuetext={`${score.toFixed(1)}, ${tone.label}`}
            className="h-3 w-full cursor-grab appearance-none rounded-full"
            style={{ background: `linear-gradient(90deg, #3643ba, #ffd23f 50%, #0f1113)` }}
          />
          <div className="mt-3 flex justify-between gap-2">
            {products.map((p) => (
              <button
                key={p.slug}
                type="button"
                onClick={() => setScore(p.score)}
                className="flex items-center gap-2 rounded-full border border-[#e6dfd0] bg-white px-3 py-1.5 text-sm font-semibold hover:border-[#3643ba]"
              >
                <Icon name={p.kind === "technique" ? "bike" : "socks"} className="text-[#3643ba]" />
                {p.kind === "technique" ? "Vélo gravel" : "Chaussettes"} · {p.score}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Live preview */}
      <div
        aria-live="polite"
        className="relative overflow-hidden border p-6 shadow-2xl transition-[border-radius] duration-300"
        style={{
          background: mix("#ffffff", "#0f1113", c),
          color: mix("#16181d", "#ecebe6", c),
          borderColor: mix("#e6dfd0", "#2c3036", c),
          borderRadius: `${30 - c * 24}px`,
          fontFamily: dark ? "var(--font-archivo)" : "var(--font-bricolage)",
        }}
      >
        <div className={`pointer-events-none absolute inset-0 ${dark ? "blueprint opacity-40" : "knit"}`} style={dark ? ({ "--line": "#1d2125" } as React.CSSProperties) : undefined} />
        <div className="relative grid gap-5 sm:grid-cols-[150px_1fr]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={nearest.image}
            alt=""
            className="aspect-square w-full object-contain transition-all duration-500"
            style={{ background: dark ? "#e9e6df" : "#e9ecff", borderRadius: `${24 - c * 20}px` }}
          />
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.22em]" style={{ color: mix("#3643ba", "#c8f169", c) }}>
              {tone.label}
            </p>
            <p
              className="mt-1 text-2xl font-black leading-tight transition-all"
              style={{ fontStretch: `${100 + c * 25}%`, textTransform: dark ? "uppercase" : "none", letterSpacing: dark ? "-0.01em" : "-0.02em" }}
            >
              {nearest.name}
            </p>
            <p className="mt-2 text-sm opacity-80">{tone.copy}</p>
          </div>
        </div>
        <ul className={`relative mt-5 grid gap-px overflow-hidden text-sm ${dark ? "grid-cols-2 font-mono" : "grid-cols-2"}`} style={{ borderRadius: `${16 - c * 12}px`, background: mix("#e6dfd0", "#2c3036", c) }}>
          {visibleSpecs.map((s) => (
            <li key={s} className="morph-in px-3 py-2" style={{ background: mix("#f6f3ec", "#181b1f", c) }}>
              {s}
            </li>
          ))}
        </ul>
        <MorphLink
          href={`/produit/${nearest.slug}`}
          color={nearest.color}
          className="relative mt-5 inline-flex items-center gap-2 px-5 py-3 font-bold transition-all"
          style={{
            background: mix("#3643ba", "#decdbb", c),
            color: dark ? "#0f1113" : "#fff",
            borderRadius: `${18 - c * 14}px`,
            textTransform: dark ? "uppercase" : "none",
          }}
        >
          Ouvrir la vraie fiche <Icon name="arrow" />
        </MorphLink>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Conseiller : besoin en langage naturel → produit + comparatif       */
/* ------------------------------------------------------------------ */

type Reco = { recommended: string | null; verdict: string; reasons: string[]; highlights: string[]; source: "ia" | "regles" };

const EXAMPLES = ["Je joue au padel 3 fois par semaine et j'ai des ampoules", "Je veux partir 3 jours en bikepacking sur des chemins", "Un cadeau pour un ado qui débute le badminton"];

export function Advisor({ products, rows }: { products: Mini[]; rows: CompareRow[] }) {
  const [need, setNeed] = useState("");
  const [reco, setReco] = useState<Reco | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const ask = async (text = need) => {
    if (text.trim().length < 3) return setError("Décrivez votre besoin en quelques mots.");
    setNeed(text);
    setError("");
    setLoading(true);
    try {
      const r = await fetch(`${BASE_PATH}/api/recommend`, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ need: text }) });
      const j = await r.json();
      if (!r.ok) setError(j.error ?? "Erreur");
      else setReco(j);
    } finally {
      setLoading(false);
    }
  };

  const winner = products.findIndex((p) => p.slug === reco?.recommended);
  const isHighlighted = (c: string) => reco?.highlights.some((h) => h.toLowerCase().includes(c.toLowerCase()) || c.toLowerCase().includes(h.toLowerCase()));

  return (
    <section aria-labelledby="advisor-title" className="bg-[#16181d] text-[#f6f3ec]" style={{ "--focus": "#ffd23f" } as React.CSSProperties}>
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <p className="font-mono text-xs uppercase tracking-[0.25em] text-[#ffd23f]">
          <Icon name="robot" /> Conseiller IA · comparatif intelligent
        </p>
        <h2 id="advisor-title" className="mt-2 max-w-3xl font-display text-4xl font-extrabold tracking-tight">
          Dites-nous ce que vous voulez faire. On vous dit quoi prendre, et pourquoi.
        </h2>

        <form
          className="mt-8 flex flex-col gap-2 sm:flex-row"
          onSubmit={(e) => {
            e.preventDefault();
            ask();
          }}
        >
          <label htmlFor="need" className="sr-only">
            Votre besoin
          </label>
          <input
            id="need"
            value={need}
            onChange={(e) => setNeed(e.target.value)}
            maxLength={400}
            placeholder="ex. : je débute le tennis et je veux éviter les ampoules"
            className="min-w-0 flex-1 rounded-2xl border border-white/15 bg-white/5 px-5 py-4 text-lg text-white placeholder:text-white/55"
          />
          <button type="submit" disabled={loading} className="inline-flex items-center justify-center gap-2 rounded-2xl bg-[#ffd23f] px-6 py-4 font-extrabold text-black disabled:opacity-60">
            <Icon name="search" /> {loading ? "Analyse…" : "Me conseiller"}
          </button>
        </form>
        <div className="mt-3 flex flex-wrap gap-2">
          {EXAMPLES.map((ex) => (
            <button key={ex} type="button" onClick={() => ask(ex)} className="rounded-full border border-white/15 px-3 py-1.5 text-sm text-white/70 hover:border-[#ffd23f] hover:text-white">
              {ex}
            </button>
          ))}
        </div>
        {error && (
          <p role="alert" className="mt-3 text-[#ffb4a8]">
            {error}
          </p>
        )}

        <div aria-live="polite" aria-busy={loading}>
          {reco && (
            <div className={`morph-in mt-8 rounded-3xl bg-white/5 p-6 ring-1 ring-white/10 ${loading ? "opacity-50" : ""}`}>
              <div className="flex flex-wrap items-start justify-between gap-3">
                <p className="max-w-3xl text-xl font-bold">{reco.verdict}</p>
                <span className="rounded-full border border-white/15 px-3 py-1 text-xs text-white/60">
                  <Icon name={reco.source === "ia" ? "ai" : "gear"} /> {reco.source === "ia" ? "Analyse IA" : "Mode hors-ligne"}
                </span>
              </div>
              {reco.reasons.length > 0 && (
                <ul className="mt-4 grid gap-2 sm:grid-cols-2">
                  {reco.reasons.map((r, i) => (
                    <li key={i} className="flex gap-2 text-white/80">
                      <Icon name="check" className="mt-1 text-[#c8f169]" /> {r}
                    </li>
                  ))}
                </ul>
              )}
              {reco.recommended && (
                <MorphLink
                  href={`/produit/${reco.recommended}`}
                  color={products[winner]?.color ?? "#3643ba"}
                  className="mt-5 inline-flex items-center gap-2 rounded-2xl bg-[#ffd23f] px-5 py-3 font-extrabold text-black"
                >
                  Voir {products[winner]?.name} <Icon name="arrow" />
                </MorphLink>
              )}
            </div>
          )}
        </div>

        {/* Comparatif */}
        <div className="mt-10 overflow-x-auto rounded-3xl ring-1 ring-white/10">
          <table className="w-full min-w-[640px] border-collapse text-left">
            <caption className="px-5 py-4 text-left font-display text-xl font-bold">
              <Icon name="compare" className="text-[#ffd23f]" /> Comparatif construit depuis les JSON
              {reco?.highlights.length ? <span className="ml-2 text-sm font-normal text-white/60">· critères clés pour vous surlignés</span> : null}
            </caption>
            <thead>
              <tr className="border-y border-white/10 text-sm">
                <th scope="col" className="px-5 py-3 font-normal text-white/50">
                  Critère
                </th>
                {products.map((p, i) => (
                  <th key={p.slug} scope="col" className={`px-5 py-3 ${i === winner ? "bg-[#ffd23f]/10 text-[#ffd23f]" : ""}`}>
                    <Icon name={p.kind === "technique" ? "bike" : "socks"} /> {p.name}
                    {i === winner && <span className="ml-2 rounded-full bg-[#ffd23f] px-2 py-0.5 text-xs text-black">recommandé</span>}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((r) => (
                <tr key={r.criterion} className={`border-b border-white/5 ${isHighlighted(r.criterion) ? "bg-white/[0.06]" : ""}`}>
                  <th scope="row" className="px-5 py-3 text-sm font-normal text-white/60">
                    {isHighlighted(r.criterion) && <Icon name="check" className="mr-1 text-[#c8f169]" />}
                    {r.criterion}
                  </th>
                  {r.values.map((v, i) => (
                    <td key={i} className={`px-5 py-3 ${i === winner ? "bg-[#ffd23f]/5" : ""}`}>
                      {v}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
