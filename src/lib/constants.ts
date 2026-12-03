import type { BilingualText, CategorySlug, InnovationOrigin } from "@/types/museum";

export const SITE_META = {
  name: "HUMANITY 2046",
  tagline: {
    fr: "Le musée des réussites de l’Humanité · 2006–2046",
    en: "The Museum of Human Achievements · 2006–2046",
  },
  challengeNote: {
    fr: "Un projet de La Nuit de l’Info 2026.",
    en: "A La Nuit de l’Info 2026 project.",
  },
  fictionalDisclaimer: {
    fr: "Les contenus 2027–2046 sont des expositions imaginées.",
    en: "Content from 2027–2046 represents imagined future exhibitions.",
  },
};

export const CATEGORIES: {
  slug: CategorySlug;
  label: BilingualText;
  shortLabel: BilingualText;
}[] = [
  {
    slug: "technology",
    label: { fr: "Technologie & IA", en: "Technology & AI" },
    shortLabel: { fr: "Tech", en: "Tech" },
  },
  {
    slug: "health",
    label: { fr: "Santé & Médecine", en: "Health & Medicine" },
    shortLabel: { fr: "Santé", en: "Health" },
  },
  {
    slug: "space",
    label: { fr: "Exploration spatiale", en: "Space Exploration" },
    shortLabel: { fr: "Espace", en: "Space" },
  },
  {
    slug: "environment",
    label: { fr: "Environnement & Climat", en: "Environment & Climate" },
    shortLabel: { fr: "Climat", en: "Climate" },
  },
  {
    slug: "agriculture",
    label: { fr: "Agriculture & Alimentation", en: "Agriculture & Food" },
    shortLabel: { fr: "Agri", en: "Agri" },
  },
  {
    slug: "humanity",
    label: { fr: "Réussites humaines", en: "Human Achievements" },
    shortLabel: { fr: "Humanité", en: "Humanity" },
  },
];

export const CLASSIFICATION_LABELS = {
  historical: {
    fr: "HISTORIQUE",
    en: "HISTORICAL",
  },
  fictional: {
    fr: "✦ FUTUR IMAGINÉ",
    en: "✦ IMAGINED FUTURE",
  },
  permanent: {
    fr: "PERMANENTE",
    en: "PERMANENT",
  },
  ephemeral: {
    fr: "⏱ ÉPHÉMÈRE",
    en: "⏱ EPHEMERAL",
  },
} as const;

/** Who made it happen — the five kinds of achievers named in the 2026 brief. */
export const ORIGINS: {
  slug: InnovationOrigin;
  label: BilingualText;
  description: BilingualText;
}[] = [
  {
    slug: "visionary",
    label: { fr: "Savants un peu fous", en: "Slightly mad scientists" },
    description: {
      fr: "Des chercheuses et chercheurs qui ont cru à une idée des années avant tout le monde.",
      en: "Researchers who believed in an idea years before anyone else did.",
    },
  },
  {
    slug: "inventor",
    label: { fr: "Inventeurs & concours Lépine", en: "Inventors & Lépine contest" },
    description: {
      fr: "Des bricoleurs de génie qui transforment un problème du quotidien en objet simple.",
      en: "Ingenious tinkerers who turn an everyday problem into a simple object.",
    },
  },
  {
    slug: "collective",
    label: { fr: "Collectifs passionnés", en: "Passionate collectives" },
    description: {
      fr: "Des communautés, des pays ou des milliers de bénévoles qui avancent ensemble.",
      en: "Communities, countries or thousands of volunteers moving forward together.",
    },
  },
  {
    slug: "team",
    label: { fr: "Équipes engagées", en: "Committed teams" },
    description: {
      fr: "Des équipes d’ingénieurs, de soignants ou de techniciens tenaces.",
      en: "Persistent teams of engineers, carers or technicians.",
    },
  },
  {
    slug: "serendipity",
    label: { fr: "Hasards heureux", en: "Happy accidents" },
    description: {
      fr: "Des découvertes faites par surprise, en cherchant tout autre chose.",
      en: "Discoveries made by surprise, while looking for something else entirely.",
    },
  },
];

export function getOrigin(slug: InnovationOrigin) {
  return ORIGINS.find((o) => o.slug === slug) ?? ORIGINS[0];
}
