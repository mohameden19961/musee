import type { BilingualText, CategorySlug } from "@/types/museum";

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
