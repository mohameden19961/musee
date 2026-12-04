"use client";

import { createContext, useContext, useEffect, useMemo, useState } from "react";
import type { Accessory } from "@/data/extras";
import { BASE_PATH } from "@/lib/base";
import type { Adaptation, Product, Review, UserLevel } from "@/lib/types";
import { Icon } from "./icon";

/* ------------------------------------------------------------------ */
/* Profil utilisateur partagé par toute la page                        */
/* ------------------------------------------------------------------ */

type AdaptResult = Adaptation & { reviewOrder: string[]; reviewInsight: string };

type Ctx = {
  level: UserLevel;
  setLevel: (l: UserLevel) => void;
  goal: string;
  setGoal: (g: string) => void;
  result: AdaptResult | null;
  loading: boolean;
  run: () => void;
};

const ProfileCtx = createContext<Ctx | null>(null);
export const useProfile = () => {
  const c = useContext(ProfileCtx);
  if (!c) throw new Error("useProfile outside provider");
  return c;
};

const LEVELS: { id: UserLevel; label: string; hint: string }[] = [
  { id: "debutant", label: "Je débute", hint: "Des mots simples" },
  { id: "intermediaire", label: "Je pratique", hint: "Bénéfices + chiffres" },
  { id: "expert", label: "Je suis expert", hint: "La fiche technique" },
];

export function ProfileProvider({ slug, defaultLevel, children }: { slug: string; defaultLevel: UserLevel; children: React.ReactNode }) {
  const [level, setLevel] = useState<UserLevel>(defaultLevel);
  const [goal, setGoal] = useState("");
  const [result, setResult] = useState<AdaptResult | null>(null);
  const [loading, setLoading] = useState(false);

  const run = async (lvl = level, g = goal) => {
    setLoading(true);
    try {
      const r = await fetch(`${BASE_PATH}/api/adapt`, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ slug, level: lvl, goal: g }),
      });
      if (r.ok) setResult(await r.json());
    } finally {
      setLoading(false);
    }
  };

  // Au chargement : restaure le niveau mémorisé et pré-remplit la fiche adaptée
  useEffect(() => {
    const saved = localStorage.getItem("cameleon-level") as UserLevel | null;
    const start = saved ?? defaultLevel;
    // eslint-disable-next-line react-hooks/set-state-in-effect -- restore saved profile once
    if (saved) setLevel(saved);
    run(start, "");
    // eslint-disable-next-line react-hooks/exhaustive-deps -- run once on mount
  }, []);

  const changeLevel = (l: UserLevel) => {
    setLevel(l);
    localStorage.setItem("cameleon-level", l);
    run(l, goal);
  };

  return (
    <ProfileCtx.Provider value={{ level, setLevel: changeLevel, goal, setGoal, result, loading, run: () => run() }}>
      {children}
    </ProfileCtx.Provider>
  );
}

/* ------------------------------------------------------------------ */
/* Coach IA : réécrit la fiche selon le niveau et l'objectif           */
/* ------------------------------------------------------------------ */

export function AiCoach({ product, compact = false }: { product: Product; compact?: boolean }) {
  const { level, setLevel, goal, setGoal, result, loading, run } = useProfile();
  const placeholder =
    product.kind === "technique" ? "ex. : premier bikepacking de 3 jours, je mesure 1m78" : "ex. : 2 matchs de padel par semaine";

  return (
    <section aria-labelledby="coach-title" className="rounded-skin border border-line bg-card p-5 sm:p-7">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted">Niveau 4 · IA contextuelle</p>
          <h2 id="coach-title" className="font-display text-2xl font-bold sm:text-3xl">
            Cette fiche parle votre langue
          </h2>
        </div>
        {result && (
          <span className="rounded-full border border-line px-3 py-1 text-xs text-muted">
            {result.source === "ia" ? <><Icon name="ai" /> Réécrit par IA à partir des données produit</> : <><Icon name="gear" /> Mode hors-ligne (règles)</>}
          </span>
        )}
      </div>

      <fieldset className="mt-5">
        <legend className="mb-2 font-semibold">Votre niveau</legend>
        <div className="grid gap-2 sm:grid-cols-3">
          {LEVELS.map((l) => (
            <label
              key={l.id}
              className={`cursor-pointer rounded-skin border-2 px-4 py-3 transition has-[:focus-visible]:outline has-[:focus-visible]:outline-3 has-[:focus-visible]:outline-pop ${
                level === l.id ? "border-accent bg-accent text-accent-ink" : "border-line hover:border-muted"
              }`}
            >
              <input type="radio" name="level" value={l.id} checked={level === l.id} onChange={() => setLevel(l.id)} className="sr-only" />
              <span className="block font-bold">{l.label}</span>
              <span className={`block text-sm ${level === l.id ? "opacity-80" : "text-muted"}`}>{l.hint}</span>
            </label>
          ))}
        </div>
      </fieldset>

      <form
        className="mt-4 flex flex-col gap-2 sm:flex-row"
        onSubmit={(e) => {
          e.preventDefault();
          run();
        }}
      >
        <label htmlFor="goal" className="sr-only">
          Votre objectif
        </label>
        <input
          id="goal"
          value={goal}
          onChange={(e) => setGoal(e.target.value)}
          maxLength={200}
          placeholder={placeholder}
          className="min-w-0 flex-1 rounded-skin border border-line bg-bg px-4 py-3 text-ink placeholder:text-muted"
        />
        <button type="submit" disabled={loading} className="rounded-skin bg-ink px-5 py-3 font-bold text-bg disabled:opacity-60">
          {loading ? "J'adapte…" : "Adapter la fiche"}
        </button>
      </form>

      <div aria-live="polite" aria-busy={loading} className="mt-6">
        {loading && !result && <p className="text-muted">Lecture de la fiche et des avis en cours…</p>}
        {result && (
          <article className={`morph-in space-y-5 ${loading ? "opacity-50" : ""}`}>
            <header>
              <h3 className="font-display text-xl font-bold sm:text-2xl">{result.headline}</h3>
              <p className="mt-1 text-lg text-muted">{result.pitch}</p>
            </header>
            <ul className={`grid gap-3 ${compact ? "" : "sm:grid-cols-2"}`}>
              {result.keyPoints.map((k, i) => (
                <li key={i} className="rounded-skin border border-line p-4">
                  <p className="font-bold">{k.title}</p>
                  <p className="text-muted">{k.text}</p>
                </li>
              ))}
            </ul>
            {result.watchOut.length > 0 && (
              <div className="rounded-skin border-l-4 border-pop bg-bg p-4">
                <p className="font-bold">À savoir avant d&apos;acheter</p>
                <ul className="mt-1 list-disc pl-5 text-muted">
                  {result.watchOut.map((w, i) => (
                    <li key={i}>{w}</li>
                  ))}
                </ul>
              </div>
            )}
            {result.glossary.length > 0 && (
              <details className="rounded-skin border border-line p-4">
                <summary className="cursor-pointer font-bold">Petit lexique ({result.glossary.length} mots)</summary>
                <dl className="mt-3 grid gap-2">
                  {result.glossary.map((g) => (
                    <div key={g.term}>
                      <dt className="font-semibold">{g.term}</dt>
                      <dd className="text-muted">{g.definition}</dd>
                    </div>
                  ))}
                </dl>
              </details>
            )}
          </article>
        )}
        {!result && !loading && <p className="text-muted">Choisissez un niveau : la fiche se réécrit pour vous.</p>}
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Avis triés pour le profil                                           */
/* ------------------------------------------------------------------ */

const PROFILE_LABEL: Record<UserLevel, string> = { debutant: "Débutant", intermediaire: "Régulier", expert: "Expert" };

export function SmartReviews({ product, reviews }: { product: Product; reviews: Review[] }) {
  const { level, result } = useProfile();
  const [onlyMine, setOnlyMine] = useState(false);

  const ordered = useMemo(() => {
    const order = result?.reviewOrder ?? [];
    const rank = (id: string) => (order.includes(id) ? order.indexOf(id) : 99);
    const base = [...reviews].sort((a, b) => rank(a.id) - rank(b.id) || (b.profile === level ? 1 : 0) - (a.profile === level ? 1 : 0));
    return onlyMine ? base.filter((r) => r.profile === level) : base;
  }, [reviews, result, level, onlyMine]);

  return (
    <section aria-labelledby="reviews-title" className="space-y-4">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h2 id="reviews-title" className="font-display text-2xl font-bold sm:text-3xl">
            Avis triés pour vous
          </h2>
          <p className="text-muted">
            <span className="font-bold text-ink">{product.rating.value.toFixed(2)}/5</span> sur {product.rating.count.toLocaleString("fr-FR")} avis
            réels · exemples ci-dessous <abbr title="Avis rédigés pour la démonstration : le JSON fourni ne contient que la note et le nombre d'avis">fictifs</abbr>
          </p>
        </div>
        <label className="flex items-center gap-2 text-sm font-semibold">
          <input type="checkbox" checked={onlyMine} onChange={(e) => setOnlyMine(e.target.checked)} className="h-4 w-4 accent-[var(--accent)]" />
          Seulement les profils « {PROFILE_LABEL[level]} »
        </label>
      </div>
      {result?.reviewInsight && <p className="rounded-skin bg-accent px-4 py-3 font-semibold text-accent-ink"><Icon name="comment" /> {result.reviewInsight}</p>}
      <ol className="grid gap-3 md:grid-cols-2">
        {ordered.map((r, i) => (
          <li key={r.id} className="morph-in rounded-skin border border-line bg-card p-4">
            <div className="flex items-center justify-between gap-2">
              <span aria-label={`${r.rating} sur 5`} className="tracking-widest text-star">
                {"★".repeat(r.rating)}
                <span className="text-line">{"★".repeat(5 - r.rating)}</span>
              </span>
              <span className={`rounded-full px-2 py-0.5 text-xs font-semibold ${r.profile === level ? "bg-pop text-black" : "border border-line text-muted"}`}>
                {PROFILE_LABEL[r.profile]}
                {i === 0 && result ? " · le plus utile pour vous" : ""}
              </span>
            </div>
            <p className="mt-2 font-bold">{r.title}</p>
            <p className="text-muted">{r.body}</p>
            <p className="mt-2 text-xs text-muted">
              {r.author} · {new Date(r.date).toLocaleDateString("fr-FR", { month: "long", year: "numeric" })}
            </p>
          </li>
        ))}
      </ol>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Accessoires recommandés selon le niveau                             */
/* ------------------------------------------------------------------ */

export function Accessories({ items }: { items: Accessory[] }) {
  const { level } = useProfile();
  const shown = items.filter((a) => a.when.includes(level));
  return (
    <section aria-labelledby="acc-title" className="calm-hide">
      <h2 id="acc-title" className="font-display text-2xl font-bold sm:text-3xl">
        Ça va avec
      </h2>
      <p className="text-muted">Sélection adaptée à votre niveau · {shown.length} suggestions</p>
      <ul className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {shown.map((a) => (
          <li key={a.name} className="morph-in flex gap-3 rounded-skin border border-line bg-card p-4">
            <span className="grid h-12 w-12 shrink-0 place-items-center rounded-skin bg-accent text-xl text-accent-ink">
              <Icon name={a.icon} />
            </span>
            <span>
              <span className="block font-bold">{a.name}</span>
              <span className="block text-sm text-muted">{a.why}</span>
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}
