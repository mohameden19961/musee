import { GLOSSARY } from "@/data/extras";
import type { Adaptation, Product, Review, UserLevel } from "./types";

export const LEVEL_LABEL: Record<UserLevel, string> = {
  debutant: "Débutant",
  intermediaire: "Pratiquant régulier",
  expert: "Expert",
};

/** Contexte compact envoyé au LLM (évite d'envoyer 200 Ko de JSON brut). */
export function productContext(p: Product) {
  return {
    nom: p.name,
    marque: p.brand,
    nature: p.nature,
    accroche: p.catchline,
    concuPour: p.designedFor,
    sports: p.sports,
    niveaux: p.levels,
    benefices: p.benefits,
    caracteristiques: p.specs,
    sections: p.sections.map((s) => ({ titre: s.title, texte: s.body.slice(0, 600) })),
    poids: p.weight,
    garantie: [p.guaranteeYears && `${p.guaranteeYears} an(s)`, p.guaranteeText].filter(Boolean).join(" - "),
    restriction: p.usageRestriction,
    entretien: p.maintenance,
    tests: p.labTests,
    prix: p.colors[0]?.skus[0]?.price,
  };
}

const firstSentence = (s: string) => s.split(/(?<=[.!?])\s/)[0];

/** Fallback déterministe : fonctionne sans clé API, et sert de filet de sécurité. */
export function ruleBasedAdaptation(p: Product, level: UserLevel, goal: string): Adaptation {
  const corpus = [p.catchline, ...p.benefits.map((b) => b.value), ...p.sections.map((s) => s.body)].join(" ");
  const glossary = GLOSSARY.filter((g) => g.match.test(corpus)).map((g) => ({ term: g.term, definition: g.definition }));

  if (level === "debutant") {
    return {
      headline: `${p.nature[0].toUpperCase()}${p.nature.slice(1)} : l'essentiel en 30 secondes`,
      pitch: `${firstSentence(p.designedFor)} ${goal ? `Pour « ${goal} », voici ce qui compte vraiment.` : ""}`.trim(),
      keyPoints: p.benefits.slice(0, 3).map((b) => ({
        title: b.label[0].toUpperCase() + b.label.slice(1),
        text: firstSentence(b.value),
      })),
      watchOut: [p.usageRestriction, firstSentence(p.maintenance)].filter(Boolean) as string[],
      glossary,
      source: "regles",
    };
  }
  if (level === "expert") {
    return {
      headline: "Fiche technique détaillée",
      pitch: p.catchline,
      keyPoints: [
        ...p.specs.filter((s) => s.label !== "niveau de pratique").slice(0, 6).map((s) => ({ title: s.label, text: s.value })),
        ...p.sections.slice(1, 4).map((s) => ({ title: s.title, text: s.body.slice(0, 220) + (s.body.length > 220 ? "…" : "") })),
      ],
      watchOut: [p.usageRestriction, p.labTests && firstSentence(p.labTests.split("\n")[1] ?? p.labTests)].filter(Boolean) as string[],
      glossary: [],
      source: "regles",
    };
  }
  return {
    headline: "Ce que ce produit change pour votre pratique",
    pitch: p.catchline,
    keyPoints: p.benefits.map((b) => ({ title: b.label, text: b.value })),
    watchOut: [p.maintenance.split("\n")[0]].filter(Boolean),
    glossary: glossary.slice(0, 3),
    source: "regles",
  };
}

/** Tri d'avis déterministe : profil identique > mots du besoin > récence > note. */
export function ruleBasedReviewOrder(reviews: Review[], level: UserLevel, goal: string): string[] {
  const words = goal.toLowerCase().split(/\W+/).filter((w) => w.length > 3);
  return [...reviews]
    .map((r) => {
      const text = `${r.title} ${r.body} ${r.tags.join(" ")}`.toLowerCase();
      let s = r.profile === level ? 3 : 0;
      s += words.filter((w) => text.includes(w)).length * 2;
      s += r.rating / 5;
      return { id: r.id, s };
    })
    .sort((a, b) => b.s - a.s)
    .map((r) => r.id);
}
