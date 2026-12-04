import type { Product } from "./types";

export type CompareRow = { criterion: string; values: string[] };

/** Tableau comparatif déterministe, construit uniquement à partir des JSON. */
export function compareTable(products: Product[]): CompareRow[] {
  const price = (p: Product) => p.colors[0].skus[0];
  return [
    { criterion: "Prix", values: products.map((p) => `${price(p).price.toLocaleString("fr-FR")} €${price(p).itemQuantity > 1 ? ` (lot de ${price(p).itemQuantity})` : ""}`) },
    { criterion: "Interface", values: products.map((p) => `${p.kind} · score ${p.complexityScore}`) },
    { criterion: "Niveau visé", values: products.map((p) => p.levels.join(", ") || "—") },
    { criterion: "Sports", values: products.map((p) => p.sports.slice(0, 3).join(", ")) },
    { criterion: "Poids", values: products.map((p) => p.weight) },
    { criterion: "Garantie", values: products.map((p) => (p.guaranteeText ? p.guaranteeText : `${p.guaranteeYears ?? "—"} an(s)`)) },
    { criterion: "Note clients", values: products.map((p) => `${p.rating.value.toFixed(2)}/5 (${p.rating.count.toLocaleString("fr-FR")} avis)`) },
    { criterion: "Impact carbone", values: products.map((p) => (p.climate ? `${p.climate.total} kg CO₂e` : "non communiqué")) },
    { criterion: "Entretien", values: products.map((p) => p.maintenance.split("\n")[0].slice(0, 90)) },
  ];
}

/** Recommandation par mots-clés (fallback sans IA). */
const KEYWORDS: Record<string, RegExp> = {
  velo: /v[ée]lo|gravel|rouler|cycl|km|bikepacking|chemin|aventure|balade|trajet|route|vtt|sortie/i,
  chaussettes: /tennis|badminton|padel|squash|chaussette|ampoule|pied|raquette|salle|petit budget|pas cher|frottement/i,
};

export function ruleBasedRecommend(products: Product[], need: string) {
  const scored = products.map((p) => ({ p, s: (need.match(new RegExp(KEYWORDS[p.slug]?.source ?? "$^", "gi")) ?? []).length }));
  scored.sort((a, b) => b.s - a.s);
  const best = scored[0].s > 0 ? scored[0].p : null;
  return {
    recommended: best?.slug ?? null,
    verdict: best
      ? `D'après votre besoin, « ${best.name} » est le plus adapté.`
      : "Je n'ai pas trouvé de lien clair avec nos produits. Précisez votre sport et votre fréquence de pratique.",
    reasons: best ? [best.designedFor, ...best.benefits.slice(0, 2).map((b) => b.value)] : [],
    highlights: [] as string[],
    source: "regles" as const,
  };
}
