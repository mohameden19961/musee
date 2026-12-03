import type { GuidedTourStep } from "@/types/museum";

export const GUIDED_TOUR_STEPS: GuidedTourStep[] = [
  {
    stepNumber: 1,
    slug: "welcome",
    shortLabel: { fr: "Bienvenue", en: "Welcome" },
    title: {
      fr: "Bienvenue dans HUMANITY 2046",
      en: "Welcome to HUMANITY 2046",
    },
    description: {
      fr: "En 2026, une équipe de chercheurs et d’étudiants voyage vingt ans vers le futur et revient avec une mission : partager les réussites réelles de 2006–2026 et les horizons imaginés pour 2027–2046.",
      en: "In 2026, visitors travel twenty years into the future and return with a mission: celebrate documented achievements from 2006–2026 alongside imagined possibilities for 2027–2046.",
    },
    classification: "historical",
    exhibitionSlug: "human-achievements",
    imageId: "HERO-01",
    artifactsToExplore: [
      {
        name: { fr: "Grande Muraille Verte", en: "Great Green Wall" },
        year: 2007,
        type: "historical",
        artifactSlug: "great-green-wall",
      },
      {
        name: { fr: "Manuscrits de Chinguetti numérisés", en: "Digitized Chinguetti Manuscripts" },
        year: 2018,
        type: "historical",
        artifactSlug: "chinguetti-manuscripts",
      },
    ],
  },
  {
    stepNumber: 2,
    slug: "technology",
    shortLabel: { fr: "Technologie", en: "Technology" },
    title: { fr: "Technologie & IA", en: "Technology & AI" },
    description: {
      fr: "De 2006 à 2026, le calcul et l’IA ont changé la vie quotidienne. Au-delà, ce sont des projections imaginées.",
      en: "From 2006 to 2026, computing and AI transformed everyday life. Beyond 2026, every exhibit is an imagined projection.",
    },
    classification: "historical",
    exhibitionSlug: "technology-ai",
    imageId: "ROOM-01",
    artifactsToExplore: [
      {
        name: { fr: "IA générative", en: "Generative AI" },
        year: 2022,
        type: "historical",
        artifactSlug: "generative-ai",
      },
      {
        name: { fr: "Robots d’assistance", en: "Assistive Care Robots" },
        year: 2030,
        type: "fictional",
        artifactSlug: "assistive-robots",
      },
      {
        name: { fr: "Enseignant universel", en: "Universal Teacher" },
        year: 2032,
        type: "fictional",
        artifactSlug: "universal-teacher",
      },
    ],
  },
  {
    stepNumber: 3,
    slug: "medicine",
    shortLabel: { fr: "Médecine", en: "Medicine" },
    title: { fr: "Santé & Médecine", en: "Health & Medicine" },
    description: {
      fr: "Le séquençage abordable du génome, les vaccins à ARN messager et les thérapies CRISPR ont inauguré une médecine plus précise et plus humaine.",
      en: "Affordable genome sequencing, mRNA vaccines, and CRISPR therapies ushered in a new era of precise, compassionate medicine.",
    },
    classification: "historical",
    exhibitionSlug: "health-medicine",
    imageId: "ROOM-02",
    artifactsToExplore: [
      {
        name: { fr: "Séquençage génomique accessible", en: "Accessible Genome Sequencing" },
        year: 2014,
        type: "historical",
        artifactSlug: "accessible-genome-sequencing",
      },
      {
        name: { fr: "Vaccins à ARN messager", en: "mRNA Vaccines" },
        year: 2020,
        type: "historical",
        artifactSlug: "mrna-vaccines",
      },
      {
        name: { fr: "Médecin intelligent", en: "Smart Preventive Pod" },
        year: 2038,
        type: "fictional",
        artifactSlug: "smart-doctor",
      },
    ],
  },
  {
    stepNumber: 4,
    slug: "space",
    shortLabel: { fr: "Espace", en: "Space" },
    title: { fr: "Exploration spatiale", en: "Space Exploration" },
    description: {
      fr: "Des lanceurs réutilisables au télescope James-Webb, regarder loin dans le cosmos nous a aussi appris à mieux protéger notre propre planète.",
      en: "From reusable rockets to the James Webb telescope, looking deeper into space also taught us how to better protect Earth.",
    },
    classification: "historical",
    exhibitionSlug: "space-exploration",
    imageId: "ROOM-03",
    artifactsToExplore: [
      {
        name: { fr: "Lanceurs orbitaux réutilisables", en: "Reusable Orbital Rockets" },
        year: 2015,
        type: "historical",
        artifactSlug: "reusable-orbital-rockets",
      },
      {
        name: { fr: "Télescope spatial James-Webb", en: "James Webb Space Telescope" },
        year: 2021,
        type: "historical",
        artifactSlug: "jwst-telescope",
      },
      {
        name: { fr: "Mars Home", en: "Mars Home" },
        year: 2035,
        type: "fictional",
        artifactSlug: "mars-home",
      },
    ],
  },
  {
    stepNumber: 5,
    slug: "future",
    shortLabel: { fr: "Futur", en: "Future" },
    title: {
      fr: "Le futur que nous imaginons",
      en: "The Future We Imagine",
    },
    description: {
      fr: "Eau extraite de l’air du désert, cités solaires et jardins flottants : ces concepts fictifs (2027–2046) invitent la génération 2026 à bâtir un avenir durable.",
      en: "Water harvested from desert air, solar cities, and floating farms: these imagined concepts (2027–2046) invite today’s generation to build a sustainable tomorrow.",
    },
    classification: "fictional",
    exhibitionSlug: "environment-climate",
    imageId: "ART-AQUA",
    artifactsToExplore: [
      {
        name: { fr: "Dessalement solaire", en: "Solar Desalination" },
        year: 2030,
        type: "fictional",
        artifactSlug: "solar-desalination",
      },
      {
        name: { fr: "Ville solaire (Green City)", en: "Solar Green City" },
        year: 2040,
        type: "fictional",
        artifactSlug: "green-city",
      },
      {
        name: { fr: "AquaFuture", en: "AquaFuture" },
        year: 2042,
        type: "fictional",
        artifactSlug: "aquafuture",
      },
    ],
  },
];
