export type Locale = "fr" | "en";

export type BilingualText = {
  fr: string;
  en: string;
};

export type AchievementType = "historical" | "fictional";

/** Who or what made the achievement happen (from the 2026 challenge brief). */
export type InnovationOrigin =
  | "visionary" // savants un peu fous
  | "inventor" // inventeurs & concours Lépine
  | "collective" // collectifs passionnés
  | "team" // équipes engagées
  | "serendipity"; // hasards heureux

export type ExhibitionMode = "permanent" | "ephemeral";

export type CategorySlug =
  | "technology"
  | "health"
  | "space"
  | "environment"
  | "agriculture"
  | "humanity";

export type RoomTheme = {
  gradientTop: string;
  accentColor: "gold" | "cyan";
};

export type Artifact = {
  id: string;
  slug: string;
  name: BilingualText;
  year: number;
  yearDisplay?: BilingualText;
  category: CategorySlug;
  categoryLabel: BilingualText;
  type: AchievementType;
  origin: InnovationOrigin;
  exhibitionSlug: string;
  imageId: string;
  shortDescription: BilingualText;
  subtitle: BilingualText;
  context: BilingualText;
  problem: BilingualText;
  innovation: BilingualText;
  impact: BilingualText;
  relatedSlugs: string[];
  isUnusual?: boolean;
  isMauritania?: boolean;
};

export type Exhibition = {
  id: string;
  slug: string;
  number: string;
  title: BilingualText;
  shortTitle: BilingualText;
  category: CategorySlug;
  categoryLabel: BilingualText;
  mode: ExhibitionMode;
  modeNote?: BilingualText;
  description: BilingualText;
  intro: BilingualText;
  historicalContext: BilingualText;
  coverImageId: string;
  theme: RoomTheme;
  featuredArtifactSlugs: string[];
  artifactSlugs: string[];
  isSpecial?: boolean;
};

export type TimelinePeriod = {
  id: string;
  range: string;
  startYear: number;
  endYear: number;
  title: BilingualText;
  type: AchievementType;
  subtitle: BilingualText;
};

export type TimelineMilestone = {
  id: string;
  year: number;
  periodId: string;
  category: CategorySlug;
  categoryLabel: BilingualText;
  type: AchievementType;
  title: BilingualText;
  summary: BilingualText;
  artifactSlug?: string;
  imageId: string;
};

export type GuidedTourStep = {
  stepNumber: number;
  slug: string;
  shortLabel: BilingualText;
  title: BilingualText;
  description: BilingualText;
  classification: AchievementType;
  exhibitionSlug: string;
  imageId: string;
  artifactsToExplore: {
    name: BilingualText;
    year: number;
    type: AchievementType;
    artifactSlug?: string;
  }[];
};

export type QuizQuestion = {
  id: string;
  question: BilingualText;
  options: {
    id: string;
    label: BilingualText;
    isFictional?: boolean;
  }[];
  correctOptionId: string;
  explanation: BilingualText;
};
