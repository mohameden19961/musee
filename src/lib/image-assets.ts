import type { BilingualText } from "@/types/museum";

export type ImageAssetConfig = {
  id: string;
  src: string;
  alt: BilingualText;
  gradientTop: string;
  accent: "gold" | "cyan";
  aspectRatio: string;
};

/**
 * Centralized registry of visual assets requested in docs/IMAGE-ASSET-REQUEST.md.
 * When user-provided .webp assets are placed under public/images/, ImagePlaceholder
 * automatically renders them via next/image with fallback to the architectural SVG placeholder.
 */
export const IMAGE_ASSETS: Record<string, ImageAssetConfig> = {
  "HERO-01": {
    id: "HERO-01",
    src: "/images/hero-museum.webp",
    alt: {
      fr: "Hall monumental du musée HUMANITY 2046 avec portail architectural lumineux",
      en: "Monumental hall of the HUMANITY 2046 museum with luminous architectural portal",
    },
    gradientTop: "#1B2A44",
    accent: "gold",
    aspectRatio: "16 / 9",
  },
  "ROOM-01": {
    id: "ROOM-01",
    src: "/images/technology-exhibition.webp",
    alt: {
      fr: "Salle 01 — Technologie et intelligence artificielle",
      en: "Room 01 — Technology and Artificial Intelligence",
    },
    gradientTop: "#27364B",
    accent: "cyan",
    aspectRatio: "4 / 3",
  },
  "ROOM-02": {
    id: "ROOM-02",
    src: "/images/health-exhibition.webp",
    alt: {
      fr: "Salle 02 — Santé et médecine de précision",
      en: "Room 02 — Health and Precision Medicine",
    },
    gradientTop: "#1D4A52",
    accent: "cyan",
    aspectRatio: "4 / 3",
  },
  "ROOM-03": {
    id: "ROOM-03",
    src: "/images/space-exhibition.webp",
    alt: {
      fr: "Salle 03 — Exploration spatiale et bases planétaires",
      en: "Room 03 — Space Exploration and Planetary Habitats",
    },
    gradientTop: "#4A3320",
    accent: "gold",
    aspectRatio: "4 / 3",
  },
  "ROOM-04": {
    id: "ROOM-04",
    src: "/images/environment-exhibition.webp",
    alt: {
      fr: "Salle 04 — Environnement, climat et énergies durables",
      en: "Room 04 — Environment, Climate and Sustainable Energy",
    },
    gradientTop: "#1F4A3A",
    accent: "cyan",
    aspectRatio: "16 / 9",
  },
  "ROOM-05": {
    id: "ROOM-05",
    src: "/images/agriculture-exhibition.webp",
    alt: {
      fr: "Salle 05 — Agriculture intelligente et sécurité alimentaire",
      en: "Room 05 — Smart Agriculture and Food Security",
    },
    gradientTop: "#4A4220",
    accent: "gold",
    aspectRatio: "4 / 3",
  },
  "ROOM-06": {
    id: "ROOM-06",
    src: "/images/humanity-exhibition.webp",
    alt: {
      fr: "Salle 06 — Réussites humaines, éducation et patrimoine",
      en: "Room 06 — Human Achievements, Education and Heritage",
    },
    gradientTop: "#3B2A2A",
    accent: "gold",
    aspectRatio: "4 / 3",
  },
  "ROOM-MR": {
    id: "ROOM-MR",
    src: "/images/mauritania-exhibition.webp",
    alt: {
      fr: "Salle spéciale Mauritanie — contributions du Sahel au monde",
      en: "Special Room Mauritania — Sahelian contributions to humanity",
    },
    gradientTop: "#4A3320",
    accent: "gold",
    aspectRatio: "16 / 9",
  },
  "ART-AQUA": {
    id: "ART-AQUA",
    src: "/images/aquafuture.webp",
    alt: {
      fr: "AquaFuture — Concept fictif d’extracteur d’eau potable depuis l’air du désert",
      en: "AquaFuture — Imagined concept of an atmospheric drinking water extractor",
    },
    gradientTop: "#1F4A3A",
    accent: "cyan",
    aspectRatio: "3 / 4",
  },
  "ART-CHINGUETTI": {
    id: "ART-CHINGUETTI",
    src: "/images/chinguetti-manuscripts.webp",
    alt: {
      fr: "Manuscrits anciens de Chinguetti numérisés sur berceau de conservation",
      en: "Digitized ancient Chinguetti manuscripts on a conservation cradle",
    },
    gradientTop: "#3B2A2A",
    accent: "gold",
    aspectRatio: "4 / 3",
  },
  "ART-SOLAR-COOKER": {
    id: "ART-SOLAR-COOKER",
    src: "/images/solar-cooker.webp",
    alt: {
      fr: "Cuisinière solaire parabolique fonctionnant par concentration lumineuse",
      en: "Parabolic solar cooker operating via concentrated sunlight",
    },
    gradientTop: "#4A4220",
    accent: "gold",
    aspectRatio: "4 / 3",
  },
  "ART-TRANSLATOR": {
    id: "ART-TRANSLATOR",
    src: "/images/pocket-translator.webp",
    alt: {
      fr: "Traducteur universel de poche — concept acoustique fictif",
      en: "Pocket universal translator — imagined acoustic concept",
    },
    gradientTop: "#27364B",
    accent: "cyan",
    aspectRatio: "4 / 3",
  },
  "ART-LANGUAGES": {
    id: "ART-LANGUAGES",
    src: "/images/lost-languages-library.webp",
    alt: {
      fr: "Bibliothèque acoustique des langues disparues",
      en: "Acoustic archive library of vanished languages",
    },
    gradientTop: "#3B2A2A",
    accent: "gold",
    aspectRatio: "4 / 3",
  },
  "ART-FLOATING-GARDEN": {
    id: "ART-FLOATING-GARDEN",
    src: "/images/floating-garden.webp",
    alt: {
      fr: "Jardin flottant hydroponique modulaire sur l’eau",
      en: "Modular floating hydroponic garden on water",
    },
    gradientTop: "#1F4A3A",
    accent: "cyan",
    aspectRatio: "4 / 3",
  },
  "ART-SOLAR-TREE": {
    id: "ART-SOLAR-TREE",
    src: "/images/solar-lamp-tree.webp",
    alt: {
      fr: "Arbre-lampadaire urbain à feuilles photovoltaïques",
      en: "Urban energy-producing streetlight tree with photovoltaic leaves",
    },
    gradientTop: "#1D4A52",
    accent: "cyan",
    aspectRatio: "4 / 3",
  },
  "ART-SOLAR-RISE": {
    id: "ART-SOLAR-RISE",
    src: "/images/solar-rise.webp",
    alt: {
      fr: "Essor mondial de l’énergie solaire photovoltaïque",
      en: "Global expansion of photovoltaic solar energy",
    },
    gradientTop: "#1F4A3A",
    accent: "cyan",
    aspectRatio: "3 / 2",
  },
  "ART-SMART-RECYCLING": {
    id: "ART-SMART-RECYCLING",
    src: "/images/smart-recycling.webp",
    alt: {
      fr: "Centre de tri et recyclage intelligent assisté par vision optique",
      en: "Optical AI-assisted smart recycling and sorting center",
    },
    gradientTop: "#1F4A3A",
    accent: "cyan",
    aspectRatio: "3 / 2",
  },
  "ART-DESALINATION": {
    id: "ART-DESALINATION",
    src: "/images/solar-desalination.webp",
    alt: {
      fr: "Unité côtière de dessalement solaire à haut rendement",
      en: "High-efficiency coastal solar desalination unit",
    },
    gradientTop: "#1D4A52",
    accent: "cyan",
    aspectRatio: "3 / 2",
  },
  "ART-GREEN-CITY": {
    id: "ART-GREEN-CITY",
    src: "/images/green-city.webp",
    alt: {
      fr: "Ville solaire durable adaptée aux climats arides",
      en: "Sustainable solar city adapted to arid climates",
    },
    gradientTop: "#27364B",
    accent: "cyan",
    aspectRatio: "3 / 2",
  },
  "ART-GREAT-GREEN-WALL": {
    id: "ART-GREAT-GREEN-WALL",
    src: "/images/great-green-wall.webp",
    alt: {
      fr: "La Grande Muraille Verte au Sahel, corridor de reforestation",
      en: "The Great Green Wall across the Sahel, ecological restoration corridor",
    },
    gradientTop: "#1F4A3A",
    accent: "cyan",
    aspectRatio: "3 / 2",
  },
  "ART-DESERT-AGRI": {
    id: "ART-DESERT-AGRI",
    src: "/images/desert-agriculture.webp",
    alt: {
      fr: "Agriculture intelligente économe en eau en zone désertique",
      en: "Water-efficient smart agriculture in desert environments",
    },
    gradientTop: "#4A4220",
    accent: "gold",
    aspectRatio: "3 / 2",
  },
  "ART-SMART-DOCTOR": {
    id: "ART-SMART-DOCTOR",
    src: "/images/smart-doctor.webp",
    alt: {
      fr: "Cabine médicale de diagnostic préventif assisté",
      en: "Assisted preventive diagnostic medical pod",
    },
    gradientTop: "#1D4A52",
    accent: "cyan",
    aspectRatio: "16 / 9",
  },
  "ART-MARS-HOME": {
    id: "ART-MARS-HOME",
    src: "/images/mars-home.webp",
    alt: {
      fr: "Habitat modulaire pressurisé Mars Home",
      en: "Pressurized modular Mars Home habitat",
    },
    gradientTop: "#4A3320",
    accent: "gold",
    aspectRatio: "16 / 9",
  },
  "EXPO-RENEWABLES": {
    id: "EXPO-RENEWABLES",
    src: "/images/expo-renewables.webp",
    alt: {
      fr: "Exposition permanente : L’essor des énergies renouvelables",
      en: "Permanent exhibition: The Rise of Renewable Energy",
    },
    gradientTop: "#1F4A3A",
    accent: "cyan",
    aspectRatio: "16 / 10",
  },
  "EXPO-MEDICINE": {
    id: "EXPO-MEDICINE",
    src: "/images/expo-medicine.webp",
    alt: {
      fr: "Exposition permanente : Cinquante ans de progrès médicaux",
      en: "Permanent exhibition: Fifty Years of Medical Progress",
    },
    gradientTop: "#1D4A52",
    accent: "cyan",
    aspectRatio: "16 / 10",
  },
  "EXPO-INTERNET": {
    id: "EXPO-INTERNET",
    src: "/images/expo-internet.webp",
    alt: {
      fr: "Exposition permanente : Le grand voyage de l’Internet",
      en: "Permanent exhibition: The Great Journey of the Internet",
    },
    gradientTop: "#27364B",
    accent: "cyan",
    aspectRatio: "16 / 10",
  },
  "EXPO-2046": {
    id: "EXPO-2046",
    src: "/images/expo-2046.webp",
    alt: {
      fr: "Exposition éphémère : Innovations de l’année 2046",
      en: "Ephemeral exhibition: Innovations of the Year 2046",
    },
    gradientTop: "#27364B",
    accent: "cyan",
    aspectRatio: "16 / 9",
  },
  "EXPO-DESERT-WATER": {
    id: "EXPO-DESERT-WATER",
    src: "/images/expo-desert-water.webp",
    alt: {
      fr: "Exposition éphémère : Eaux du désert au Sahel et au Sahara",
      en: "Ephemeral exhibition: Waters of the Desert in the Sahel and Sahara",
    },
    gradientTop: "#1F4A3A",
    accent: "cyan",
    aspectRatio: "16 / 9",
  },
};

export function getImageAsset(id: string): ImageAssetConfig {
  return IMAGE_ASSETS[id] ?? IMAGE_ASSETS["HERO-01"];
}
