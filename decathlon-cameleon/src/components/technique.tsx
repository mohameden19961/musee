"use client";

import { useEffect, useMemo, useState } from "react";
import { REPAIRS, SECOND_HAND, WORKSHOP, type Accessory, type Cartel } from "@/data/extras";
import { GuidedTour, InnovationsRoom, type TourStep } from "./museum";
import type { Product, Review } from "@/lib/types";
import { ReadAloud } from "./a11y";
import { Accessories, AiCoach, SmartReviews } from "./experience";
import { euro, Gallery, Stars, TopBar } from "./shared";
import { Icon } from "./icon";

const SIZES = ["XS", "S", "M", "L", "XL", "XXL"];

/** Parse "XS/S - 165 mm", "M/L : 10,95 Kg", "XL - 460 mm" → { XS: "165 mm", S: "165 mm", ... } */
function perSize(body: string): Record<string, string> {
  const out: Record<string, string> = {};
  for (const line of body.split("\n")) {
    const m = line.match(/^\s*((?:XXS|XS|S|M|L|XL|XXL)(?:\s*\/\s*(?:XXS|XS|S|M|L|XL|XXL))*)\s*[-:]\s*(.+?)\s*$/);
    if (!m || /cm$/.test(m[2])) continue;
    for (const s of m[1].split("/")) out[s.trim()] = m[2].replace(/kg/i, "kg");
  }
  return out;
}

/**
 * Interface « Technique » : équipement engageant.
 * Densité d'information, navigation par chapitres, outils d'aide à la décision.
 */
const TOUR: TourStep[] = [
  { target: "titre", title: "Hall d'entrée : un équipement engageant", text: "À 1 149 euros, on veut comprendre avant d'acheter. La page passe en mode technique : sombre, dense, chiffrée." },
  { target: "geo-title", title: "Salle 1 : la géométrie", text: "Les cotes du vélo changent avec la taille choisie : cintre, manivelles, tige de selle et poids." },
  { target: "comp-title", title: "Salle 2 : les composants", text: "Toute la fiche technique du constructeur, rangée par chapitres que l'on ouvre à la demande." },
  { target: "ride-title", title: "Salle 3 : sur le terrain", text: "Indiquez votre poids, vos sacoches et le terrain : la page vérifie la charge maximale et conseille une pression de pneus." },
  { target: "ws-title", title: "Salle 4 : l'atelier", text: "Choisissez un magasin, une prestation et un créneau pour le montage, une étude posturale ou une révision." },
  { target: "sl-title", title: "Salle 5 : conçu pour durer", text: "Garanties, pièces détachées, vélos reconditionnés et coût d'entretien annuel : réparer plutôt que jeter." },
  { target: "musee-title", title: "Salle 6 : les innovations", text: "Gravel, freins à disque, mono-plateau, tubeless : les réussites humaines que ce vélo embarque." },
  { target: "coach-title", title: "Salle 7 : le guide qui parle votre langue", text: "Débutant ou expert ? L'intelligence artificielle réécrit la fiche selon votre niveau et votre objectif." },
]

export function TechniqueView({ product, reviews, accessories, cartels }: { product: Product; reviews: Review[]; accessories: Accessory[]; cartels: Cartel[] }) {
  const color = product.colors[0];
  const [size, setSize] = useState<string | null>(null);
  const [height, setHeight] = useState("");

  const sku = color.skus.find((s) => s.size === size) ?? color.skus[0];

  const advised = useMemo(() => {
    const h = Number(height);
    if (!h) return null;
    const hits = product.sizeByHeight.filter((r) => h >= r.min && h <= r.max);
    if (!hits.length) return { size: null, note: "Hors de la grille de tailles : passez en magasin pour une étude posturale." };
    if (hits.length > 1) return { size: hits[0].size, note: `Entre ${hits[0].size} et ${hits[1].size} : la plus petite donne une position plus confortable et maniable sur les chemins.` };
    return { size: hits[0].size, note: "Pile dans la plage recommandée." };
  }, [height, product.sizeByHeight]);

  const tables = useMemo(() => {
    const find = (re: RegExp) => perSize(product.sections.find((s) => re.test(s.title))?.body ?? "");
    const pilot = product.sections.find((s) => /PILOTAGE/.test(s.title))?.body ?? "";
    return {
      cintre: perSize(pilot.split(/Longueur de potence/i)[0]),
      manivelle: find(/TRANSMISSION/),
      tige: find(/^POSITION/),
      poids: find(/POIDS/),
    };
  }, [product.sections]);

  const geoSize = size ?? advised?.size ?? "M";
  const benefitsShort = ["12 vitesses SRAM Apex", "Disques hydrauliques 160 mm", "Pneus 700×45C tubeless ready", tables.poids.M ? `${tables.poids.M} en M` : product.weight];

  const summary = `${product.name}. ${product.catchline} Prix : ${euro(sku.price)}. ${product.benefits.map((b) => b.value).join(". ")}. ${product.usageRestriction ?? ""}`;

  const chapters = [
    ["taille", "Taille"],
    ["geometrie", "Géométrie"],
    ["composants", "Composants"],
    ["sortie", "Préparer sa sortie"],
    ["atelier", "Atelier"],
    ["seconde-vie", "Seconde vie"],
    ["musee", "Musée"],
    ["coach", "Coach IA"],
    ["reviews-title", "Avis"],
  ];

  return (
    <div data-kind="technique" className="min-h-dvh bg-bg text-ink">
      <TopBar product={product} />

      <main id="contenu">
        {/* ---------- HERO ---------- */}
        <section aria-labelledby="titre" className="blueprint border-b border-line">
          <div className="mx-auto grid max-w-7xl gap-8 px-4 py-10 sm:px-6 lg:grid-cols-[1.4fr_1fr] [&>*]:min-w-0">
            <Gallery images={color.images} alt={product.name} className="morph-in [&_img]:bg-[#e9e6df]" />
            <div className="morph-in-2 space-y-6">
              <div>
                <p className="font-mono text-xs uppercase tracking-[0.25em] text-accent">
                  {product.brand} · {product.sports.join(" / ")} · niveau {product.levels.join(", ")}
                </p>
                <h1 id="titre" className="mt-2 font-display text-4xl font-black uppercase leading-[0.95] tracking-tight [font-stretch:125%] sm:text-6xl">
                  GRVL AF
                  <span className="block text-2xl font-semibold normal-case tracking-normal text-muted [font-stretch:100%] sm:text-3xl">SRAM Apex 1x12 · beige crème</span>
                </h1>
              </div>
              <Stars value={product.rating.value} count={product.rating.count} />
              <ul className="grid grid-cols-2 gap-px overflow-hidden rounded-skin border border-line bg-line font-mono text-sm">
                {benefitsShort.map((b) => (
                  <li key={b} className="bg-card px-3 py-3">
                    {b}
                  </li>
                ))}
              </ul>
              <Price sku={sku} />
              <div id="taille" className="scroll-mt-20 space-y-3">
                <fieldset>
                  <legend className="mb-2 font-bold">Taille du cadre</legend>
                  <div className="grid grid-cols-6 gap-1">
                    {color.skus.map((s) => (
                      <button
                        key={s.size}
                        type="button"
                        disabled={!s.available}
                        aria-pressed={size === s.size}
                        onClick={() => setSize(s.size)}
                        className={`rounded-skin border py-3 font-mono font-bold disabled:opacity-30 ${
                          size === s.size ? "border-accent bg-accent text-accent-ink" : advised?.size === s.size ? "border-pop text-pop" : "border-line"
                        }`}
                      >
                        {s.size}
                      </button>
                    ))}
                  </div>
                </fieldset>
                <div className="rounded-skin border border-line bg-card p-3">
                  <label htmlFor="height" className="text-sm font-semibold">
                    Votre taille (cm)
                  </label>
                  <div className="mt-1 flex gap-2">
                    <input
                      id="height"
                      inputMode="numeric"
                      value={height}
                      onChange={(e) => setHeight(e.target.value.replace(/\D/g, ""))}
                      placeholder="178"
                      className="w-24 rounded-skin border border-line bg-bg px-3 py-2 font-mono"
                    />
                    <p aria-live="polite" className="text-sm">
                      {advised?.size && (
                        <button type="button" onClick={() => setSize(advised.size!)} className="font-bold text-pop underline">
                          Taille {advised.size} recommandée
                        </button>
                      )}{" "}
                      <span className="text-muted">{advised?.note}</span>
                    </p>
                  </div>
                </div>
              </div>
              <div className="flex flex-wrap gap-2">
                <a
                  href={product.decathlonUrl}
                  target="_blank"
                  rel="noreferrer"
                  className={`flex-1 rounded-skin px-6 py-4 text-center font-bold uppercase tracking-wider ${size ? "bg-accent text-accent-ink hover:brightness-110" : "pointer-events-none border border-line text-muted"}`}
                  aria-disabled={!size}
                >
                  {size ? `Commander · taille ${size}` : "Choisissez une taille"}
                </a>
                <a href="#atelier" className="rounded-skin border border-accent px-4 py-4 font-bold text-accent">
                  Essayer en magasin
                </a>
              </div>
              <p className="font-mono text-xs text-muted">
                {sku.available ? "● En stock en ligne" : "○ Indisponible en ligne"} · disponible dans {sku.stores} magasin{sku.stores > 1 ? "s" : ""} · {product.usageRestriction}
              </p>
              <div className="flex flex-wrap items-center gap-4">
                <ReadAloud text={summary} className="font-mono text-sm text-accent underline" />
                <GuidedTour steps={TOUR} kind="technique" />
              </div>
            </div>
          </div>
        </section>

        {/* ---------- STICKY CHAPTERS ---------- */}
        <nav aria-label="Chapitres de la fiche" className="calm-hide sticky top-0 z-30 border-b border-line bg-bg/90 backdrop-blur">
          <ul className="mx-auto flex max-w-7xl gap-1 overflow-x-auto px-4 py-2 font-mono text-xs uppercase tracking-wider sm:px-6">
            {chapters.map(([id, label], i) => (
              <li key={id}>
                <a href={`#${id}`} className="block whitespace-nowrap rounded-skin px-3 py-2 text-muted hover:bg-card hover:text-ink">
                  <span className="text-accent">{String(i + 1).padStart(2, "0")}</span> {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="mx-auto max-w-7xl space-y-20 px-4 py-14 sm:px-6">
          <Geometry size={geoSize} tables={tables} />
          <Components product={product} />
          <RidePlanner product={product} />
          <Workshop />
          <SecondLife product={product} />
          <InnovationsRoom cartels={cartels} kind="technique" />
          <div id="coach" className="scroll-mt-20">
            <AiCoach product={product} />
          </div>
          <SmartReviews product={product} reviews={reviews} />
          <Accessories items={accessories} />
        </div>
      </main>
    </div>
  );
}

function Price({ sku }: { sku: Product["colors"][number]["skus"][number] }) {
  const [left, setLeft] = useState<string | null>(null);
  useEffect(() => {
    if (!sku.discountEnd) return;
    const tick = () => {
      const ms = new Date(sku.discountEnd!).getTime() - Date.now();
      if (ms <= 0) return setLeft(null);
      const h = Math.floor(ms / 3.6e6);
      const m = Math.floor((ms % 3.6e6) / 6e4);
      setLeft(h > 48 ? `${Math.floor(h / 24)} jours` : `${h} h ${String(m).padStart(2, "0")} min`);
    };
    tick();
    const t = setInterval(tick, 30_000);
    return () => clearInterval(t);
  }, [sku.discountEnd]);

  return (
    <div className="flex flex-wrap items-end gap-x-4 gap-y-1">
      <p className="font-display text-5xl font-black [font-stretch:110%]">{euro(sku.price)}</p>
      {sku.previousPrice && (
        <p className="pb-1">
          <s className="text-muted">{euro(sku.previousPrice)}</s> <span className="rounded-skin bg-pop px-2 py-0.5 font-mono text-sm font-bold text-black">−{sku.discountRate} %</span>
        </p>
      )}
      {left && <p className="w-full font-mono text-xs text-pop">Offre se termine dans {left}</p>}
    </div>
  );
}

function Geometry({ size, tables }: { size: string; tables: Record<string, Record<string, string>> }) {
  const rows = [
    { k: "Largeur de cintre", v: tables.cintre[size] },
    { k: "Longueur de manivelle", v: tables.manivelle[size] },
    { k: "Longueur de tige de selle", v: tables.tige[size] },
    { k: "Poids du vélo", v: tables.poids[size] },
  ];
  const scale = 0.9 + SIZES.indexOf(size) * 0.04;
  return (
    <section id="geometrie" aria-labelledby="geo-title" className="scroll-mt-20 grid items-center gap-10 lg:grid-cols-2">
      <div>
        <p className="font-mono text-xs uppercase tracking-[0.25em] text-accent">02 · Géométrie</p>
        <h2 id="geo-title" className="font-display text-3xl font-black uppercase [font-stretch:115%] sm:text-4xl">
          Cotes en taille {size}
        </h2>
        <p className="mt-2 text-muted">Les cotes changent avec la taille sélectionnée. Pneus jusqu&apos;à 50 mm, flare 16°, potence ±7°.</p>
        <table className="mt-6 w-full border-collapse font-mono text-sm">
          <caption className="sr-only">Cotes pour la taille {size}</caption>
          <tbody>
            {rows.map((r) => (
              <tr key={r.k} className="border-b border-line">
                <th scope="row" className="py-3 text-left font-normal text-muted">
                  {r.k}
                </th>
                <td className="py-3 text-right font-bold">{r.v ?? "—"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <svg viewBox="0 0 520 320" role="img" aria-label={`Schéma du vélo en taille ${size}`} className="blueprint w-full rounded-skin border border-line">
        <g style={{ transform: `scale(${scale})`, transformOrigin: "260px 200px" }} className="transition-transform duration-500" fill="none" stroke="var(--ink)" strokeWidth="3">
          <circle cx="120" cy="220" r="78" strokeWidth="6" stroke="var(--muted)" />
          <circle cx="400" cy="220" r="78" strokeWidth="6" stroke="var(--muted)" />
          <path d="M120 220 L235 225 L210 105 Z" stroke="var(--accent)" strokeWidth="5" />
          <path d="M235 225 L360 100 L210 105" stroke="var(--accent)" strokeWidth="5" />
          <path d="M360 100 L400 220" strokeWidth="5" />
          <path d="M210 105 L200 70" />
          <path d="M180 66 h46" strokeWidth="7" strokeLinecap="round" />
          <path d="M360 100 l8 -28 h30 c18 0 18 34 0 34" />
          <circle cx="235" cy="225" r="14" />
        </g>
        <text x="16" y="30" fill="var(--pop)" fontFamily="var(--font-jetbrains)" fontSize="14">
          TAILLE {size}
        </text>
      </svg>
    </section>
  );
}

function Components({ product }: { product: Product }) {
  const parts = product.sections.filter((s) => !/CHOISIR LA TAILLE|POIDS DU VELO/.test(s.title));
  return (
    <section id="composants" aria-labelledby="comp-title" className="scroll-mt-20">
      <p className="font-mono text-xs uppercase tracking-[0.25em] text-accent">03 · Composants</p>
      <h2 id="comp-title" className="font-display text-3xl font-black uppercase [font-stretch:115%] sm:text-4xl">
        Fiche technique
      </h2>
      <dl className="mt-6 grid gap-px overflow-hidden rounded-skin border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
        {product.specs.map((s) => (
          <div key={s.label} className="bg-card p-4">
            <dt className="font-mono text-xs uppercase text-muted">{s.label}</dt>
            <dd className="mt-1 font-bold">{s.value}</dd>
          </div>
        ))}
      </dl>
      <div className="mt-6 divide-y divide-line border-y border-line">
        {parts.map((p, i) => (
          <details key={p.title} className="group" open={i === 0}>
            <summary className="flex cursor-pointer items-center justify-between py-4 font-display font-bold uppercase tracking-wide">
              <span>
                <span className="mr-3 font-mono text-accent">{String(i + 1).padStart(2, "0")}</span>
                {p.title.toLowerCase().replace(/^./, (c) => c.toUpperCase())}
              </span>
              <span aria-hidden className="font-mono text-accent transition group-open:rotate-45">
                +
              </span>
            </summary>
            <p className="whitespace-pre-line pb-5 pl-10 text-muted">{p.body}</p>
          </details>
        ))}
      </div>
      <p className="mt-4 font-mono text-xs text-muted">{product.labTests.replace(/\n/g, " · ")}</p>
    </section>
  );
}

/** Préparer sa sortie : charge max 110 kg + pression conseillée dans la plage constructeur (2,5–3,5 bar). */
function RidePlanner({ product }: { product: Product }) {
  const [rider, setRider] = useState(75);
  const [bags, setBags] = useState(0);
  const [terrain, setTerrain] = useState<"route" | "gravier" | "boue">("gravier");
  const max = 110;
  const load = rider + bags + 10.9;
  const loadNoBike = rider + bags;
  const over = loadNoBike > max;
  const base = 2.5 + ((Math.min(Math.max(loadNoBike, 55), max) - 55) / (max - 55)) * 1.0;
  const adj = terrain === "route" ? 0.3 : terrain === "boue" ? -0.3 : 0;
  const rear = Math.min(3.5, Math.max(2.5, base + adj));
  const front = Math.max(2.5, rear - 0.2);

  return (
    <section id="sortie" aria-labelledby="ride-title" className="calm-hide scroll-mt-20">
      <p className="font-mono text-xs uppercase tracking-[0.25em] text-accent">04 · Mise en situation</p>
      <h2 id="ride-title" className="font-display text-3xl font-black uppercase [font-stretch:115%] sm:text-4xl">
        Préparer sa sortie
      </h2>
      <div className="mt-6 grid gap-6 lg:grid-cols-[1fr_1.2fr]">
        <div className="space-y-5 rounded-skin border border-line bg-card p-5">
          <label className="block">
            <span className="flex justify-between font-semibold">
              Poids cycliste + équipement <output className="font-mono text-accent">{rider} kg</output>
            </span>
            <input type="range" min={40} max={120} value={rider} onChange={(e) => setRider(Number(e.target.value))} aria-label="Poids cycliste et équipement en kilos" className="w-full accent-[var(--accent)]" />
          </label>
          <label className="block">
            <span className="flex justify-between font-semibold">
              Sacoches (bikepacking) <output className="font-mono text-accent">{bags} kg</output>
            </span>
            <input type="range" min={0} max={25} value={bags} onChange={(e) => setBags(Number(e.target.value))} aria-label="Poids des sacoches en kilos" className="w-full accent-[var(--accent)]" />
          </label>
          <fieldset>
            <legend className="font-semibold">Terrain</legend>
            <div className="mt-2 grid grid-cols-3 gap-1">
              {(["route", "gravier", "boue"] as const).map((t) => (
                <label key={t} className={`cursor-pointer rounded-skin border py-2 text-center font-mono text-sm capitalize has-[:focus-visible]:outline has-[:focus-visible]:outline-pop ${terrain === t ? "border-accent bg-accent text-accent-ink" : "border-line"}`}>
                  <input type="radio" name="terrain" className="sr-only" checked={terrain === t} onChange={() => setTerrain(t)} />
                  {t}
                </label>
              ))}
            </div>
          </fieldset>
        </div>
        <div className="grid gap-px overflow-hidden rounded-skin border border-line bg-line sm:grid-cols-2" aria-live="polite">
          <div className="bg-card p-5 sm:col-span-2">
            <p className="font-mono text-xs uppercase text-muted">Charge (cycliste + sacoches) / maximum</p>
            <p className={`font-display text-4xl font-black ${over ? "text-red-400" : ""}`}>
              {loadNoBike} / {max} kg
            </p>
            <div className="mt-2 h-2 overflow-hidden rounded-full bg-line" aria-hidden>
              <div className={`h-full ${over ? "bg-red-400" : "bg-pop"}`} style={{ width: `${Math.min(100, (loadNoBike / max) * 100)}%` }} />
            </div>
            <p className="mt-2 text-sm text-muted">{over ? <><Icon name="warn" /> Au-delà de la limite constructeur : allégez le chargement.</> : `Ensemble roulant ≈ ${load.toFixed(0)} kg vélo compris.`}</p>
          </div>
          <div className="bg-card p-5">
            <p className="font-mono text-xs uppercase text-muted">Pression avant</p>
            <p className="font-display text-4xl font-black">{front.toFixed(1)} bar</p>
          </div>
          <div className="bg-card p-5">
            <p className="font-mono text-xs uppercase text-muted">Pression arrière</p>
            <p className="font-display text-4xl font-black">{rear.toFixed(1)} bar</p>
          </div>
          <p className="bg-card p-5 text-sm text-muted sm:col-span-2">
            Valeurs indicatives, calculées dans la plage constructeur des pneus Hutchinson Touareg (2,5 à 3,5 bar avec chambre). {product.maintenance.split(".").slice(-2)[0]}.
          </p>
        </div>
      </div>
    </section>
  );
}

function Workshop() {
  // Calculé côté client uniquement (évite un écart de date/fuseau à l'hydratation)
  const [days, setDays] = useState<Date[]>([]);
  useEffect(() => {
    const out: Date[] = [];
    const d = new Date();
    while (out.length < 5) {
      d.setDate(d.getDate() + 1);
      if (d.getDay() !== 0) out.push(new Date(d));
    }
    // eslint-disable-next-line react-hooks/set-state-in-effect -- client-only dates
    setDays(out);
  }, []);
  const [store, setStore] = useState(WORKSHOP.stores[0].id);
  const [service, setService] = useState(WORKSHOP.services[0].id);
  const [day, setDay] = useState(0);
  const [booked, setBooked] = useState<string | null>(null);

  // Créneaux pseudo-aléatoires mais stables (simulation : pas d'API atelier publique)
  const slots = useMemo(() => {
    const seed = (store + service + day).split("").reduce((a, c) => a + c.charCodeAt(0), 0);
    return ["09:30", "10:30", "11:30", "14:00", "15:00", "16:30", "17:30"].filter((_, i) => (seed * (i + 3)) % 5 > 1);
  }, [store, service, day]);

  return (
    <section id="atelier" aria-labelledby="ws-title" className="scroll-mt-20">
      <p className="font-mono text-xs uppercase tracking-[0.25em] text-accent">05 · Disponibilité atelier</p>
      <h2 id="ws-title" className="font-display text-3xl font-black uppercase [font-stretch:115%] sm:text-4xl">
        Réserver l&apos;atelier
      </h2>
      <p className="text-muted">Simulation de prise de rendez-vous · magasins où le vélo est en stock.</p>
      <div className="mt-6 grid gap-4 lg:grid-cols-3">
        <fieldset className="space-y-2">
          <legend className="mb-2 font-semibold">Magasin</legend>
          {WORKSHOP.stores.map((s) => (
            <label key={s.id} className={`flex cursor-pointer justify-between rounded-skin border p-3 has-[:focus-visible]:outline has-[:focus-visible]:outline-pop ${store === s.id ? "border-accent" : "border-line"}`}>
              <span>
                <input type="radio" name="store" className="sr-only" checked={store === s.id} onChange={() => setStore(s.id)} />
                {s.name}
              </span>
              <span className="font-mono text-sm text-muted">{s.distanceKm} km</span>
            </label>
          ))}
        </fieldset>
        <fieldset className="space-y-2">
          <legend className="mb-2 font-semibold">Prestation</legend>
          {WORKSHOP.services.map((s) => (
            <label key={s.id} className={`flex cursor-pointer justify-between rounded-skin border p-3 has-[:focus-visible]:outline has-[:focus-visible]:outline-pop ${service === s.id ? "border-accent" : "border-line"}`}>
              <span>
                <input type="radio" name="service" className="sr-only" checked={service === s.id} onChange={() => setService(s.id)} />
                {s.name}
              </span>
              <span className="font-mono text-sm text-muted">{s.minutes} min</span>
            </label>
          ))}
        </fieldset>
        <div>
          <p className="mb-2 font-semibold">Créneau</p>
          <div className="flex gap-1 overflow-x-auto" role="group" aria-label="Jour">
            {days.map((d, i) => (
              <button
                key={i}
                type="button"
                aria-pressed={day === i}
                onClick={() => setDay(i)}
                className={`min-w-16 rounded-skin border px-2 py-2 font-mono text-xs uppercase ${day === i ? "border-accent bg-accent text-accent-ink" : "border-line"}`}
              >
                {d.toLocaleDateString("fr-FR", { weekday: "short" })}
                <span className="block text-base font-bold">{d.getDate()}</span>
              </button>
            ))}
          </div>
          <div className="mt-3 grid grid-cols-3 gap-1">
            {slots.map((s) => (
              <button
                key={s}
                type="button"
                disabled={!days.length}
                onClick={() => setBooked(`${days[day].toLocaleDateString("fr-FR", { weekday: "long", day: "numeric", month: "long" })} à ${s}`)}
                className="rounded-skin border border-line py-2 font-mono hover:border-pop hover:text-pop"
              >
                {s}
              </button>
            ))}
          </div>
          <p aria-live="polite" className="mt-3 text-sm">
            {booked && (
              <span className="text-pop">
                ✓ Créneau retenu (démo) : {WORKSHOP.services.find((s) => s.id === service)?.name}, {booked}, {WORKSHOP.stores.find((s) => s.id === store)?.name}.
              </span>
            )}
          </p>
        </div>
      </div>
    </section>
  );
}

function SecondLife({ product }: { product: Product }) {
  const color = product.colors[0];
  const items = [
    { k: "Cadre", v: "Garantie à vie", d: "Le cadre aluminium 6061 est garanti à vie." },
    { k: "Fourche carbone", v: "5 ans", d: "Garantie 5 ans sur la fourche." },
    { k: "Peinture & composants", v: `${product.guaranteeYears ?? 2} ans`, d: "Pièces standard SRAM : faciles à trouver et à remplacer." },
  ];
  return (
    <section id="seconde-vie" aria-labelledby="sl-title" className="scroll-mt-20">
      <p className="font-mono text-xs uppercase tracking-[0.25em] text-accent">06 · Réparabilité & seconde vie</p>
      <h2 id="sl-title" className="font-display text-3xl font-black uppercase [font-stretch:115%] sm:text-4xl">
        Conçu pour durer
      </h2>
      <div className="mt-6 grid gap-px overflow-hidden rounded-skin border border-line bg-line md:grid-cols-3">
        {items.map((i) => (
          <div key={i.k} className="bg-card p-5">
            <p className="font-mono text-xs uppercase text-muted">{i.k}</p>
            <p className="font-display text-3xl font-black text-pop">{i.v}</p>
            <p className="text-sm text-muted">{i.d}</p>
          </div>
        ))}
      </div>
      <div className="mt-4 flex flex-wrap gap-2">
        {color.sparePartsUrl && (
          <a href={color.sparePartsUrl} target="_blank" rel="noreferrer" className="rounded-skin border border-line px-4 py-3 font-semibold hover:border-accent">
            <Icon name="wrench" /> Pièces détachées compatibles
          </a>
        )}
        {product.notice && (
          <a href={product.notice} target="_blank" rel="noreferrer" className="rounded-skin border border-line px-4 py-3 font-semibold hover:border-accent">
            <Icon name="pdf" /> Notice d&apos;utilisation (PDF)
          </a>
        )}
        <a href="#atelier" className="rounded-skin border border-line px-4 py-3 font-semibold hover:border-accent">
          <Icon name="workshop" /> Révision en atelier
        </a>
        <span className="rounded-skin border border-dashed border-line px-4 py-3 text-muted"><Icon name="recycle" /> Reprise en magasin quand vous changez de vélo</span>
      </div>
      {product.storage && <p className="mt-4 text-sm text-muted">{product.storage}</p>}

      <div className="mt-10 grid gap-8 lg:grid-cols-2">
        <SecondHand product={product} />
        <RepairCosts product={product} />
      </div>
    </section>
  );
}

function SecondHand({ product }: { product: Product }) {
  const listings = SECOND_HAND[product.slug] ?? [];
  const newPrice = product.colors[0].skus[0].price; // prix actuel (promo comprise) pour une économie honnête
  if (!listings.length) return null;
  return (
    <div>
      <h3 className="font-display text-xl font-black uppercase [font-stretch:115%]">Le même, en seconde vie</h3>
      <p className="text-sm text-muted">Annonces simulées pour la démo · révisées en atelier, garantie conservée.</p>
      <ul className="mt-4 space-y-2">
        {listings.map((l) => {
          const price = Math.round(newPrice * (1 - l.discount));
          return (
            <li key={l.id} className="flex flex-wrap items-center justify-between gap-3 rounded-skin border border-line bg-card p-4">
              <div>
                <p className="font-bold">
                  Taille {l.size} · <span className="text-pop">{l.grade}</span>
                </p>
                <p className="font-mono text-xs text-muted">
                  {l.km?.toLocaleString("fr-FR")} km · {l.store} · {l.note}
                </p>
              </div>
              <p className="text-right">
                <span className="block font-display text-2xl font-black">{euro(price)}</span>
                <span className="font-mono text-xs text-muted">
                  −{Math.round(l.discount * 100)} % vs neuf · {euro(newPrice - price)} économisés
                </span>
              </p>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

function RepairCosts({ product }: { product: Product }) {
  const items = REPAIRS[product.slug] ?? [];
  const [km, setKm] = useState(3000);
  if (!items.length) return null;
  // Pièces dont le seuil d'usure est atteint pour le kilométrage choisi
  const threshold = (when: string) => {
    if (/an|Imprévu/.test(when)) return 0; // toujours à budgéter
    const chains = when.match(/(\d) chaînes/);
    if (chains) return Number(chains[1]) * 4000;
    const m = when.match(/(\d)\s?(\d{3})/);
    return m ? Number(m[1] + m[2]) : Infinity;
  };
  const due = items.filter((i) => threshold(i.when) <= km);
  const min = due.reduce((s, i) => s + i.min, 0);
  const max = due.reduce((s, i) => s + i.max, 0);
  return (
    <div>
      <h3 className="font-display text-xl font-black uppercase [font-stretch:115%]">Combien coûte l&apos;entretien ?</h3>
      <p className="text-sm text-muted">Estimations indicatives en atelier · <Icon name="wrench" /> = faisable soi-même.</p>
      <label className="mt-4 block">
        <span className="flex justify-between font-semibold">
          Kilomètres par an <output className="font-mono text-accent">{km.toLocaleString("fr-FR")} km</output>
        </span>
        <input type="range" min={500} max={8000} step={250} value={km} onChange={(e) => setKm(Number(e.target.value))} aria-label="Kilomètres parcourus par an" className="w-full accent-[var(--accent)]" />
      </label>
      <table className="mt-3 w-full border-collapse font-mono text-sm">
        <caption className="sr-only">Coûts de réparation estimés</caption>
        <thead>
          <tr className="border-b border-line text-left text-xs uppercase text-muted">
            <th scope="col" className="py-2 font-normal">Pièce</th>
            <th scope="col" className="py-2 font-normal">Fréquence</th>
            <th scope="col" className="py-2 text-right font-normal">Coût</th>
          </tr>
        </thead>
        <tbody>
          {items.map((i) => (
            <tr key={i.part} className={`border-b border-line ${due.includes(i) ? "" : "opacity-40"}`}>
              <th scope="row" className="py-2 text-left font-normal">
                {i.diy && <Icon name="wrench" label="faisable soi-même" className="mr-1 text-pop" />}
                {i.part}
              </th>
              <td className="py-2 text-muted">{i.when}</td>
              <td className="py-2 text-right">
                {i.min}–{i.max} €
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <p aria-live="polite" className="mt-3 rounded-skin bg-card p-3">
        Budget annuel estimé : <span className="font-bold text-pop">{min}–{max} €</span>, soit {((max / (product.colors[0].skus[0].price || 1)) * 100).toFixed(1)} % du prix du vélo au maximum.
      </p>
    </div>
  );
}
