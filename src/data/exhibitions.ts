import type { Exhibition } from "@/types/museum";

export const EXHIBITIONS: Exhibition[] = [
  {
    id: "room-01",
    slug: "technology-ai",
    number: "01",
    title: { fr: "Technologie & IA", en: "Technology & AI" },
    shortTitle: { fr: "Technologie", en: "Technology" },
    category: "technology",
    categoryLabel: { fr: "Technologie & IA", en: "Technology & AI" },
    mode: "permanent",
    description: {
      fr: "Robots, calcul avancé, éducation intelligente.",
      en: "Robots, advanced computing, intelligent education.",
    },
    intro: {
      fr: "Des premiers ordinateurs de poche tactiles aux systèmes d’apprentissage ouverts, cette salle retrace comment les outils numériques se sont mis au service de l’humain.",
      en: "From the first touchscreen pocket computers to open learning companions, this room traces how digital tools evolved to serve humanity.",
    },
    historicalContext: {
      fr: "2006–2026 : démocratisation du smartphone, calcul distribué et IA générative. 2027–2046 : projections imaginées centrées sur l’assistance et l’éducation (✦).",
      en: "2006–2026: democratization of smartphones, cloud computing, and generative AI. 2027–2046: imagined projections focused on care and education (✦).",
    },
    coverImageId: "ROOM-01",
    theme: { gradientTop: "#27364B", accentColor: "cyan" },
    featuredArtifactSlugs: [
      "iphone-smartphone-2007",
      "generative-ai",
      "universal-teacher",
    ],
    artifactSlugs: [
      "iphone-smartphone-2007",
      "generative-ai",
      "assistive-robots",
      "universal-teacher",
      "pocket-translator",
    ],
  },
  {
    id: "room-02",
    slug: "health-medicine",
    number: "02",
    title: { fr: "Santé & Médecine", en: "Health & Medicine" },
    shortTitle: { fr: "Santé", en: "Health" },
    category: "health",
    categoryLabel: { fr: "Santé & Médecine", en: "Health & Medicine" },
    mode: "permanent",
    description: {
      fr: "Soins personnalisés et nouveaux traitements.",
      en: "Personalized care and breakthrough therapies.",
    },
    intro: {
      fr: "En vingt ans, la génomique, l’ARN messager et l’édition moléculaire ont transformé notre capacité à prévenir et soigner des maladies longtemps incurables.",
      en: "In twenty years, genomics, mRNA platforms, and gene editing transformed our capacity to prevent and treat once-incurable conditions.",
    },
    historicalContext: {
      fr: "2006–2026 : séquençage génomique accessible, vaccins ARNm, thérapies CRISPR. 2027–2046 : prévention décentralisée imaginée (✦).",
      en: "2006–2026: accessible genome sequencing, mRNA vaccines, CRISPR therapies. 2027–2046: imagined decentralized preventive care (✦).",
    },
    coverImageId: "ROOM-02",
    theme: { gradientTop: "#1D4A52", accentColor: "cyan" },
    featuredArtifactSlugs: [
      "accessible-genome-sequencing",
      "mrna-vaccines",
      "smart-doctor",
    ],
    artifactSlugs: [
      "accessible-genome-sequencing",
      "mrna-vaccines",
      "crispr-therapies",
      "smart-doctor",
    ],
  },
  {
    id: "room-03",
    slug: "space-exploration",
    number: "03",
    title: { fr: "Exploration spatiale", en: "Space Exploration" },
    shortTitle: { fr: "Espace", en: "Space" },
    category: "space",
    categoryLabel: { fr: "Exploration spatiale", en: "Space Exploration" },
    mode: "permanent",
    description: {
      fr: "Bases lunaires, sondes, regard vers Mars.",
      en: "Lunar bases, deep-space probes, looking toward Mars.",
    },
    intro: {
      fr: "De la réutilisation des lanceurs aux yeux infrarouges du télescope James-Webb, l’exploration spatiale éclaire à la fois les origines du cosmos et la fragilité de la Terre.",
      en: "From reusable orbital boosters to the infrared gaze of the James Webb telescope, space exploration illuminates both cosmic origins and Earth’s fragility.",
    },
    historicalContext: {
      fr: "2006–2026 : lanceurs réutilisables (2015) et télescope James-Webb (2021). 2027–2046 : habitats lunaires et martiens imaginés (✦).",
      en: "2006–2026: reusable rockets (2015) and James Webb Space Telescope (2021). 2027–2046: imagined lunar and Martian habitats (✦).",
    },
    coverImageId: "ROOM-03",
    theme: { gradientTop: "#4A3320", accentColor: "gold" },
    featuredArtifactSlugs: [
      "reusable-orbital-rockets",
      "jwst-telescope",
      "mars-home",
    ],
    artifactSlugs: [
      "reusable-orbital-rockets",
      "jwst-telescope",
      "lunar-gateway",
      "mars-home",
      "fast-radio-bursts",
    ],
  },
  {
    id: "room-04",
    slug: "environment-climate",
    number: "04",
    title: { fr: "Environnement & Climat", en: "Environment & Climate" },
    shortTitle: { fr: "Climat", en: "Climate" },
    category: "environment",
    categoryLabel: { fr: "Environnement & Climat", en: "Environment & Climate" },
    mode: "permanent",
    description: {
      fr: "Énergies renouvelables, villes durables.",
      en: "Renewable energy, sustainable cities and clean water.",
    },
    intro: {
      fr: "Cette salle réunit des réalisations réelles et des expositions imaginées autour de l’énergie, de l’eau et des villes durables.",
      en: "This gallery brings together documented achievements and imagined future inventions centered on clean energy, water, and resilient cities.",
    },
    historicalContext: {
      fr: "2006–2026 : essor du solaire et de l’éolien, premières villes bas carbone. 2027–2046 : projections imaginées, signalées par ✦.",
      en: "2006–2026: rapid growth of solar and wind power, circular recycling. 2027–2046: imagined future concepts, marked with ✦.",
    },
    coverImageId: "ROOM-04",
    theme: { gradientTop: "#1F4A3A", accentColor: "cyan" },
    featuredArtifactSlugs: ["solar-rise", "smart-recycling", "aquafuture"],
    artifactSlugs: [
      "solar-rise",
      "smart-recycling",
      "aquafuture",
      "solar-cooker",
      "solar-desalination",
      "green-city",
      "compact-fusion",
      "breathing-concrete",
      "solar-lamp-tree",
      "plastic-eating-bacteria",
      "fog-catcher-bottle",
    ],
  },
  {
    id: "room-05",
    slug: "agriculture-food",
    number: "05",
    title: { fr: "Agriculture & Alimentation", en: "Agriculture & Food" },
    shortTitle: { fr: "Agriculture", en: "Agriculture" },
    category: "agriculture",
    categoryLabel: { fr: "Agriculture & Alimentation", en: "Agriculture & Food" },
    mode: "permanent",
    description: {
      fr: "Fermes intelligentes, sécurité alimentaire.",
      en: "Smart farming, water stewardship, food security.",
    },
    intro: {
      fr: "Nourrir l’humanité en respectant les sols et l’eau : de la micro-irrigation solaire aux cultures désertiques et jardins flottants.",
      en: "Nourishing humanity while safeguarding soils and water: from solar micro-irrigation to desert agroecology and floating farms.",
    },
    historicalContext: {
      fr: "2006–2026 : irrigation solaire de précision et agroécologie. 2027–2046 : fermes du désert et jardins flottants imaginés (✦).",
      en: "2006–2026: solar precision irrigation and agroecology. 2027–2046: imagined desert farms and floating gardens (✦).",
    },
    coverImageId: "ROOM-05",
    theme: { gradientTop: "#4A4220", accentColor: "gold" },
    featuredArtifactSlugs: [
      "solar-micro-irrigation",
      "desert-agriculture",
      "floating-garden",
    ],
    artifactSlugs: [
      "solar-micro-irrigation",
      "desert-agriculture",
      "floating-garden",
    ],
  },
  {
    id: "room-06",
    slug: "human-achievements",
    number: "06",
    title: { fr: "Réussites humaines", en: "Human Achievements" },
    shortTitle: { fr: "Humanité", en: "Humanity" },
    category: "humanity",
    categoryLabel: { fr: "Réussites humaines", en: "Human Achievements" },
    mode: "ephemeral",
    modeNote: {
      fr: "Édition 2026 · Voix de l’Humanité",
      en: "2026 Edition · Voices of Humanity",
    },
    description: {
      fr: "Éducation, solidarité, patrimoine commun.",
      en: "Education, solidarity, shared cultural heritage.",
    },
    intro: {
      fr: "Au-delà des machines, nos plus grandes réussites restent la préservation des savoirs, la coopération écologique et la transmission entre générations.",
      en: "Beyond machines, our greatest achievements remain knowledge preservation, ecological solidarity, and intergenerational transmission.",
    },
    historicalContext: {
      fr: "2006–2026 : Grande Muraille Verte et sauvegarde des manuscrits de Chinguetti. 2027–2046 : bibliothèque sonore des langues (✦).",
      en: "2006–2026: Great Green Wall and Chinguetti manuscript digitization. 2027–2046: imagined Library of Vanished Languages (✦).",
    },
    coverImageId: "ROOM-06",
    theme: { gradientTop: "#3B2A2A", accentColor: "gold" },
    featuredArtifactSlugs: [
      "great-green-wall",
      "chinguetti-manuscripts",
      "lost-languages-library",
    ],
    artifactSlugs: [
      "great-green-wall",
      "chinguetti-manuscripts",
      "lost-languages-library",
      "nuit-de-l-info",
    ],
  },
];

export const SPECIAL_MAURITANIA_ROOM: Exhibition = {
  id: "room-mauritania",
  slug: "mauritanie",
  number: "SPÉCIALE",
  title: {
    fr: "Mauritanie : contributions à l’humanité",
    en: "Mauritania: Contributions to Humanity",
  },
  shortTitle: { fr: "Salle Mauritanie", en: "Mauritania Room" },
  category: "humanity",
  categoryLabel: { fr: "Salle spéciale", en: "Special Room" },
  mode: "ephemeral",
  modeNote: {
    fr: "Exposition thématique · Sahel & Sahara",
    en: "Thematic Exhibition · Sahel & Sahara",
  },
  description: {
    fr: "Désert, océan, savoirs : ce que le Sahel offre au monde.",
    en: "Desert, ocean, knowledge: what the Sahel offers to the world.",
  },
  intro: {
    fr: "Entre les bibliothèques millénaires de Chinguetti, la Grande Muraille Verte et les futurs solaires de la côte atlantique, cette salle célèbre l’ingéniosité sahélienne.",
    en: "From the centuries-old libraries of Chinguetti and the Great Green Wall to solar futures along the Atlantic coast, this room celebrates Sahelian ingenuity.",
  },
  historicalContext: {
    fr: "Réalisations documentées (Grande Muraille Verte 2007, manuscrits de Chinguetti) et projections imaginées pour 2030–2040 (✦).",
    en: "Documented achievements (Great Green Wall 2007, Chinguetti manuscripts) alongside imagined 2030–2040 Sahelian concepts (✦).",
  },
  coverImageId: "ROOM-MR",
  theme: { gradientTop: "#4A3320", accentColor: "gold" },
  featuredArtifactSlugs: [
    "great-green-wall",
    "chinguetti-manuscripts",
    "solar-desalination",
  ],
  artifactSlugs: [
    "great-green-wall",
    "chinguetti-manuscripts",
    "solar-desalination",
    "desert-agriculture",
    "green-city",
  ],
  isSpecial: true,
};

export function getExhibitionBySlug(slug: string): Exhibition | undefined {
  if (slug === "mauritanie") return SPECIAL_MAURITANIA_ROOM;
  return EXHIBITIONS.find((e) => e.slug === slug);
}

export const ALL_EXHIBITIONS: Exhibition[] = [
  ...EXHIBITIONS,
  SPECIAL_MAURITANIA_ROOM,
];

export const CURATED_PERMANENT_SHOWCASES = [
  {
    id: "perm-renewables",
    title: {
      fr: "L’essor des énergies renouvelables",
      en: "The Rise of Renewable Energy",
    },
    subtitle: {
      fr: "2006–2026 puis projections",
      en: "2006–2026 and future projections",
    },
    type: "historical" as const,
    imageId: "EXPO-RENEWABLES",
    href: "/exhibitions/environment-climate",
  },
  {
    id: "perm-medicine",
    title: {
      fr: "Cinquante ans de progrès médicaux",
      en: "Fifty Years of Medical Progress",
    },
    subtitle: {
      fr: "Des soins plus précis",
      en: "More precise, personalized care",
    },
    type: "historical" as const,
    imageId: "EXPO-MEDICINE",
    href: "/exhibitions/health-medicine",
  },
  {
    id: "perm-internet",
    title: {
      fr: "Le grand voyage de l’Internet",
      en: "The Great Journey of the Internet",
    },
    subtitle: {
      fr: "Du réseau au monde connecté",
      en: "From early networks to a connected world",
    },
    type: "historical" as const,
    imageId: "EXPO-INTERNET",
    href: "/exhibitions/technology-ai",
  },
];

export const CURATED_EPHEMERAL_SHOWCASES = [
  {
    id: "eph-2046",
    title: {
      fr: "Innovations de l’année 2046",
      en: "Innovations of the Year 2046",
    },
    subtitle: {
      fr: "Les nouveautés de la dernière édition",
      en: "Highlights of the 2046 edition",
    },
    edition: {
      fr: "⏱ Édition 2046 · exposition imaginée",
      en: "⏱ 2046 Edition · imagined exhibition",
    },
    type: "fictional" as const,
    imageId: "EXPO-2046",
    href: "/timeline?year=2042",
  },
  {
    id: "eph-voices",
    title: {
      fr: "Voix de l’Humanité",
      en: "Voices of Humanity",
    },
    subtitle: {
      fr: "Éducation, solidarité, culture",
      en: "Education, solidarity, shared culture",
    },
    edition: {
      fr: "⏱ Édition 2026 · jusqu’à la fin de l’année",
      en: "⏱ 2026 Edition · open through year-end",
    },
    type: "historical" as const,
    imageId: "ROOM-06",
    href: "/exhibitions/human-achievements",
  },
  {
    id: "eph-desert-water",
    title: {
      fr: "Eaux du désert",
      en: "Waters of the Desert",
    },
    subtitle: {
      fr: "Sahel et Sahara : l’ingéniosité face à la soif",
      en: "Sahel & Sahara: ingenuity overcoming water scarcity",
    },
    edition: {
      fr: "⏱ Édition 2042 · exposition imaginée",
      en: "⏱ 2042 Edition · imagined exhibition",
    },
    type: "fictional" as const,
    imageId: "EXPO-DESERT-WATER",
    href: "/exhibitions/mauritanie",
  },
];
