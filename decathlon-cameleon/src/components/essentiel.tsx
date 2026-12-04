"use client";

import { useState } from "react";
import type { Accessory, Cartel } from "@/data/extras";
import { GuidedTour, InnovationsRoom, type TourStep } from "./museum";
import type { Product, Review } from "@/lib/types";
import { ReadAloud } from "./a11y";
import { Accessories, AiCoach, SmartReviews } from "./experience";
import { euro, Gallery, Stars, TopBar } from "./shared";
import { Icon } from "./icon";

/**
 * Interface « Essentiel » : produit du quotidien.
 * Peu de texte, gros boutons, une question = une réponse.
 * Focus : choix de lots, taille, résistance, entretien, impact.
 */
const TOUR: TourStep[] = [
  { target: "titre", title: "Hall d'entrée : l'essentiel", text: "Une paire de chaussettes n'a pas besoin d'une fiche de 3 pages. Prix à la paire, couleur, pointure : tout tient sur un écran." },
  { target: "calc-title", title: "Salle 1 : le calcul malin", text: "Combien de lots acheter ? Indiquez vos séances par semaine, la page calcule la rotation idéale." },
  { target: "map-title", title: "Salle 2 : la carte des renforts", text: "Cliquez sur une zone de la chaussette pour découvrir pourquoi elle résiste au frottement." },
  { target: "musee-title", title: "Salle 3 : les innovations", text: "Même une chaussette raconte des réussites humaines : sport accessible, éco-conception, recyclage." },
  { target: "coach-title", title: "Salle 4 : le guide qui parle votre langue", text: "Choisissez votre niveau : l'intelligence artificielle réécrit la fiche pour vous." },
  { target: "life-title", title: "Salle 5 : entretien et seconde vie", text: "Lavage, impact carbone, recyclage : prendre soin du produit, c'est prendre soin de l'avenir." },
  { target: "reviews-title", title: "Salle 6 : la parole des sportifs", text: "Les avis sont triés pour mettre en avant ceux des personnes qui vous ressemblent." },
]

export function EssentielView({ product, reviews, accessories, cartels }: { product: Product; reviews: Review[]; accessories: Accessory[]; cartels: Cartel[] }) {
  const [colorId, setColorId] = useState(product.colors[0].id);
  const color = product.colors.find((c) => c.id === colorId)!;
  const [size, setSize] = useState<string | null>(null);
  const [lots, setLots] = useState(1);
  const [shoe, setShoe] = useState("");
  const [sessions, setSessions] = useState(2);

  const sku = color.skus.find((s) => s.size === size) ?? color.skus.find((s) => s.available) ?? color.skus[0];
  const perLot = sku.itemQuantity;
  const perPair = sku.price / perLot;

  // Conseil taille : pointure → plage
  const shoeN = Number(shoe.replace(",", "."));
  const advisedSize = shoeN
    ? color.skus.find((s) => {
        const [a, b] = s.size.split("/").map(Number);
        return shoeN >= a && shoeN <= b + 0.5;
      })?.size
    : null;

  // Rotation : 1 paire par séance + 1 au linge, arrondi au lot
  const pairsNeeded = sessions + 1;
  const lotsNeeded = Math.ceil(pairsNeeded / perLot);

  const summary = `${product.name}. ${product.catchline} ${euro(perPair)} la paire, vendues par lot de ${perLot}. ${product.benefits.map((b) => `${b.label} : ${b.value}`).join(". ")}`;

  const tint = color.hex.toUpperCase() === "#FFFFFF" || color.hex.toUpperCase() === "#F7F7FF" ? "#e9ecff" : "#2c2b2e";
  const darkTint = tint !== "#e9ecff";

  return (
    <div data-kind="essentiel" className="min-h-dvh bg-bg text-ink">
      <TopBar product={product} />

      <main id="contenu" className="mx-auto max-w-6xl space-y-16 px-4 py-8 sm:px-6 sm:py-12">
        {/* ---------- HERO ---------- */}
        <section aria-labelledby="titre" className="grid items-start gap-8 lg:grid-cols-[1.05fr_1fr] [&>*]:min-w-0">
          <div className="knit morph-in rounded-[34px] p-4 sm:p-6" style={{ backgroundColor: tint }}>
            <Gallery images={color.images} alt={`${product.name} ${color.label}`} />
            <p className={`mt-3 text-center font-display text-sm font-semibold ${darkTint ? "text-white" : "text-black"}`}>Coloris : {color.label}</p>
          </div>

          <div className="morph-in-2 space-y-6">
            <div className="space-y-2">
              <p className="inline-flex items-center gap-2 rounded-full bg-pop px-3 py-1 text-sm font-bold text-black">
                Lot de {perLot} paires · {product.sports.slice(0, 3).join(", ")}…
              </p>
              <h1 id="titre" className="font-display text-4xl font-extrabold leading-[1.02] tracking-tight sm:text-5xl">
                {product.name.split(" ").slice(0, -2).join(" ")}{" "}
                <span className="text-accent">{product.name.split(" ").slice(-2).join(" ").toUpperCase()}</span>
              </h1>
              <Stars value={product.rating.value} count={product.rating.count} />
            </div>

            <p className="text-lg">{product.catchline.split("\n")[0]}</p>

            <div className="flex items-end gap-3">
              <p className="font-display text-5xl font-extrabold">{euro(perPair)}</p>
              <p className="pb-2 text-muted">
                la paire · <span className="font-semibold text-ink">{euro(sku.price)}</span> le lot
              </p>
            </div>

            <fieldset>
              <legend className="mb-2 font-bold">Couleur</legend>
              <div className="flex flex-wrap gap-3">
                {product.colors.map((c) => (
                  <label key={c.id} className="group cursor-pointer has-[:focus-visible]:outline has-[:focus-visible]:outline-3 has-[:focus-visible]:outline-pop rounded-full">
                    <input type="radio" name="color" className="sr-only" checked={c.id === colorId} onChange={() => setColorId(c.id)} />
                    <span
                      className={`flex items-center gap-2 rounded-full border-2 py-1 pl-1 pr-3 text-sm font-semibold ${c.id === colorId ? "border-ink" : "border-line"} ${!c.available ? "opacity-50" : ""}`}
                    >
                      <span aria-hidden className="h-7 w-7 rounded-full border border-black/20" style={{ background: c.hex }} />
                      {c.label}
                      {!c.available && <span className="text-xs">(en magasin)</span>}
                    </span>
                  </label>
                ))}
              </div>
            </fieldset>

            <fieldset>
              <legend className="mb-2 font-bold">Pointure</legend>
              <div className="flex flex-wrap gap-2">
                {color.skus.map((s) => (
                  <button
                    key={s.size}
                    type="button"
                    disabled={!s.available}
                    aria-pressed={size === s.size}
                    onClick={() => setSize(s.size)}
                    className={`min-w-24 rounded-2xl border-2 px-4 py-3 text-lg font-bold disabled:cursor-not-allowed disabled:line-through disabled:opacity-40 ${
                      size === s.size ? "border-accent bg-accent text-accent-ink" : advisedSize === s.size ? "border-accent" : "border-line bg-card"
                    }`}
                  >
                    {s.size}
                  </button>
                ))}
              </div>
              <div className="mt-3 flex flex-wrap items-center gap-2 text-sm">
                <label htmlFor="shoe" className="font-semibold">
                  Je chausse du
                </label>
                <input
                  id="shoe"
                  inputMode="decimal"
                  value={shoe}
                  onChange={(e) => setShoe(e.target.value)}
                  className="w-20 rounded-xl border border-line bg-card px-3 py-2"
                  placeholder="42"
                />
                <span aria-live="polite">
                  {advisedSize ? (
                    <button type="button" className="font-bold text-accent underline" onClick={() => setSize(advisedSize)}>
                      → prenez le {advisedSize}
                    </button>
                  ) : shoe ? (
                    "Pointure hors grille"
                  ) : null}
                </span>
              </div>
            </fieldset>

            <div className="flex flex-wrap items-center gap-3">
              <div className="flex items-center rounded-2xl border-2 border-line bg-card" role="group" aria-label="Nombre de lots">
                <button type="button" onClick={() => setLots((l) => Math.max(1, l - 1))} className="px-4 py-3 text-xl font-bold" aria-label="Un lot de moins">
                  −
                </button>
                <output className="min-w-28 text-center font-bold" aria-live="polite">
                  {lots} lot{lots > 1 ? "s" : ""} · {lots * perLot} paires
                </output>
                <button type="button" onClick={() => setLots((l) => Math.min(10, l + 1))} className="px-4 py-3 text-xl font-bold" aria-label="Un lot de plus">
                  +
                </button>
              </div>
              <a
                href={product.decathlonUrl}
                target="_blank"
                rel="noreferrer"
                aria-disabled={!size}
                className={`flex-1 rounded-2xl px-6 py-4 text-center text-lg font-extrabold ${size ? "bg-accent text-accent-ink hover:brightness-110" : "pointer-events-none bg-line text-muted"}`}
              >
                {size ? `Ajouter · ${euro(sku.price * lots)}` : "Choisissez une pointure"}
              </a>
            </div>
            <div className="flex flex-wrap gap-2">
              <ReadAloud text={summary} className="rounded-full border-2 border-ink px-4 py-2 font-semibold" />
              <GuidedTour steps={TOUR} kind="essentiel" />
            </div>
          </div>
        </section>

        {/* ---------- LOT CALCULATOR ---------- */}
        <section aria-labelledby="calc-title" className="calm-hide grid gap-6 rounded-[34px] bg-accent p-6 text-accent-ink sm:p-10 md:grid-cols-2">
          <div>
            <h2 id="calc-title" className="font-display text-3xl font-extrabold">
              Combien de lots me faut-il ?
            </h2>
            <label htmlFor="sessions" className="mt-4 block font-semibold">
              Séances de sport par semaine : <output className="text-pop">{sessions}</output>
            </label>
            <input id="sessions" type="range" min={1} max={7} value={sessions} onChange={(e) => setSessions(Number(e.target.value))} className="mt-2 w-full accent-[var(--pop)]" />
            <p className="mt-2 opacity-80">Une paire par séance, plus une au linge pour tourner sereinement.</p>
          </div>
          <div className="flex flex-col justify-center rounded-3xl bg-white/10 p-6" aria-live="polite">
            <p className="font-display text-6xl font-extrabold text-pop">{lotsNeeded}</p>
            <p className="text-xl font-bold">
              lot{lotsNeeded > 1 ? "s" : ""} = {lotsNeeded * perLot} paires pour {euro(lotsNeeded * sku.price)}
            </p>
            <button type="button" onClick={() => setLots(lotsNeeded)} className="mt-4 self-start rounded-full bg-pop px-5 py-2 font-bold text-black">
              Prendre {lotsNeeded} lot{lotsNeeded > 1 ? "s" : ""}
            </button>
          </div>
        </section>

        {/* ---------- RESISTANCE MAP ---------- */}
        <SockMap product={product} />

        <InnovationsRoom cartels={cartels} kind="essentiel" />

        {/* ---------- AI ---------- */}
        <AiCoach product={product} compact />

        {/* ---------- CARE + IMPACT + SECOND LIFE ---------- */}
        <section aria-labelledby="life-title" className="grid gap-4 md:grid-cols-3">
          <h2 id="life-title" className="sr-only">
            Entretien, impact et seconde vie
          </h2>
          <div className="rounded-[26px] border border-line bg-card p-6">
            <Icon name="wash" className="text-3xl text-accent" />
            <h3 className="mt-2 font-display text-xl font-bold">Entretien facile</h3>
            <ul className="mt-2 space-y-1 text-muted">
              {product.maintenance.split("\n").map((m) => (
                <li key={m}>{m}</li>
              ))}
              <li>40 °C max · pas de repassage · sèche-linge basse température</li>
            </ul>
          </div>
          {product.climate && (
            <div className="calm-hide rounded-[26px] border border-line bg-card p-6">
              <Icon name="earth" className="text-3xl text-accent" />
              <h3 className="mt-2 font-display text-xl font-bold">{product.climate.total} kg CO₂e par lot</h3>
              <p className="text-muted">≈ {(product.climate.total / perLot).toFixed(2)} kg par paire. Le lavage pèse le plus : lavez à 30 °C quand c&apos;est possible.</p>
              <ImpactBars climate={product.climate} />
            </div>
          )}
          <div className="rounded-[26px] border border-line bg-card p-6">
            <Icon name="recycle" className="text-3xl text-accent" />
            <h3 className="mt-2 font-display text-xl font-bold">Seconde vie</h3>
            <p className="text-muted">
              Talon et pointe renforcés pour durer. Trouée ? Elle devient chiffon d&apos;entretien pour votre raquette, puis va dans un point de collecte textile
              (Refashion) — jamais à la poubelle.
              <span className="mt-2 block text-sm">Pas de revente en seconde main pour ce produit (hygiène) : la durabilité passe par les renforts et un lavage à 40 °C max.</span>
            </p>
          </div>
        </section>

        <SmartReviews product={product} reviews={reviews} />
        <Accessories items={accessories} />
      </main>
    </div>
  );
}

function ImpactBars({ climate }: { climate: NonNullable<Product["climate"]> }) {
  const parts = [
    { k: "Lavages (usage)", v: climate.use },
    { k: "Transport", v: climate.transport },
    { k: "Fin de vie", v: climate.endOfLife },
  ];
  const max = Math.max(...parts.map((p) => p.v));
  return (
    <ul className="mt-3 space-y-2 text-sm">
      {parts.map((p) => (
        <li key={p.k}>
          <span className="flex justify-between">
            <span>{p.k}</span>
            <span className="font-mono">{p.v} kg</span>
          </span>
          <span aria-hidden className="mt-1 block h-2 rounded-full bg-accent" style={{ width: `${Math.max(4, (p.v / max) * 100)}%` }} />
        </li>
      ))}
    </ul>
  );
}

/** Carte interactive de la chaussette : chaque zone renvoie au bénéfice produit correspondant. */
function SockMap({ product }: { product: Product }) {
  const zones = [
    { id: "talon", label: "Talon renforcé", benefit: product.benefits[0], x: 132, y: 228 },
    { id: "pointe", label: "Pointe renforcée", benefit: product.benefits[0], x: 300, y: 262 },
    { id: "bouclette", label: "Bouclette sous le pied", benefit: product.benefits[1], x: 215, y: 268 },
    { id: "tige", label: "Maintien élasthanne", benefit: product.benefits[2], x: 118, y: 90 },
  ];
  const [active, setActive] = useState(zones[2].id);
  const z = zones.find((x) => x.id === active)!;

  return (
    <section aria-labelledby="map-title" className="grid items-center gap-8 md:grid-cols-2">
      <div>
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted">Résistance · testée en labo</p>
        <h2 id="map-title" className="font-display text-3xl font-extrabold sm:text-4xl">
          Là où ça frotte, c&apos;est renforcé.
        </h2>
        <div className="mt-4 flex flex-wrap gap-2" role="tablist" aria-label="Zones de la chaussette">
          {zones.map((x) => (
            <button
              key={x.id}
              role="tab"
              aria-selected={x.id === active}
              aria-controls="zone-panel"
              onClick={() => setActive(x.id)}
              className={`rounded-full border-2 px-4 py-2 font-semibold ${x.id === active ? "border-ink bg-ink text-bg" : "border-line"}`}
            >
              {x.label}
            </button>
          ))}
        </div>
        <div id="zone-panel" role="tabpanel" aria-live="polite" className="mt-4 rounded-[26px] bg-card p-5">
          <p className="font-bold capitalize">{z.benefit?.label}</p>
          <p className="text-muted">{z.benefit?.value}</p>
        </div>
        <p className="calm-hide mt-3 text-sm text-muted">{product.labTests.split("\n")[1]}</p>
      </div>
      <svg viewBox="0 0 360 320" role="img" aria-label={`Schéma de la chaussette, zone mise en avant : ${z.label}`} className="mx-auto w-full max-w-md">
        <path
          d="M80 20 h80 v170 c0 20 10 30 30 34 l110 18 c30 6 40 40 10 58 c-10 6 -30 8 -50 8 h-150 c-40 0 -60 -30 -50 -70 c6 -24 20 -30 20 -60 z"
          fill="var(--card)"
          stroke="var(--ink)"
          strokeWidth="4"
        />
        <path d="M80 20 h80 v26 h-80z" fill="var(--accent)" />
        <path d="M90 270 c40 22 160 24 220 0" stroke="var(--muted)" strokeWidth="10" strokeDasharray="2 6" fill="none" />
        {zones.map((x) => (
          <g key={x.id} onClick={() => setActive(x.id)} className="cursor-pointer">
            <circle cx={x.x} cy={x.y} r={x.id === active ? 22 : 12} fill="var(--pop)" opacity={x.id === active ? 0.9 : 0.6} className="transition-all" />
            {x.id === active && <circle cx={x.x} cy={x.y} r="30" fill="none" stroke="var(--pop)" strokeWidth="3" className="animate-ping" style={{ transformOrigin: `${x.x}px ${x.y}px` }} />}
          </g>
        ))}
      </svg>
    </section>
  );
}
