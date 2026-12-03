import type { QuizQuestion } from "@/types/museum";

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: "q1",
    question: {
      fr: "Quelle période du musée présente des faits historiques réels et documentés ?",
      en: "Which period in the museum presents real, documented historical achievements?",
    },
    options: [
      { id: "a", label: { fr: "A. 1980–2005", en: "A. 1980–2005" } },
      { id: "b", label: { fr: "B. 2006–2026", en: "B. 2006–2026" } },
      { id: "c", label: { fr: "C. 2027–2046", en: "C. 2027–2046" } },
      { id: "d", label: { fr: "D. 2047–2066", en: "D. 2047–2066" } },
    ],
    correctOptionId: "b",
    explanation: {
      fr: "2006–2026 rassemble uniquement des réalisations réelles. Tout contenu 2027–2046 est signalé « ✦ FUTUR IMAGINÉ ».",
      en: "2006–2026 contains only real historical achievements. Anything from 2027–2046 is clearly marked '✦ IMAGINED FUTURE'.",
    },
  },
  {
    id: "q2",
    question: {
      fr: "Laquelle est une invention imaginée ?",
      en: "Which one is an imagined future invention?",
    },
    options: [
      { id: "a", label: { fr: "A. Cuisinière solaire", en: "A. Parabolic Solar Cooker" } },
      {
        id: "b",
        label: {
          fr: "B. Traducteur universel de poche ✦",
          en: "B. Pocket Universal Translator ✦",
        },
        isFictional: true,
      },
      {
        id: "c",
        label: { fr: "C. Manuscrits numérisés", en: "C. Digitized Manuscripts" },
      },
      { id: "d", label: { fr: "D. Essor du solaire", en: "D. Rise of Solar Power" } },
    ],
    correctOptionId: "b",
    explanation: {
      fr: "Le Traducteur universel de poche (2034) est une invention imaginée, signalée par ✦ FUTUR IMAGINÉ.",
      en: "The Pocket Universal Translator (2034) is an imagined invention marked with ✦ IMAGINED FUTURE.",
    },
  },
  {
    id: "q3",
    question: {
      fr: "Que permet le concept fictif AquaFuture (2042) dans la salle Environnement ?",
      en: "What does the fictional AquaFuture (2042) concept achieve in the Environment room?",
    },
    options: [
      {
        id: "a",
        label: {
          fr: "A. Extraire l’humidité de l’air désertique en eau potable",
          en: "A. Extract moisture from desert air into drinking water",
        },
      },
      {
        id: "b",
        label: {
          fr: "B. Propulser des fusées vers Jupiter",
          en: "B. Propel rockets toward Jupiter",
        },
      },
      {
        id: "c",
        label: {
          fr: "C. Séquencer l’ADN humain",
          en: "C. Sequence human DNA",
        },
      },
      {
        id: "d",
        label: {
          fr: "D. Numériser des manuscrits anciens",
          en: "D. Digitize ancient manuscripts",
        },
      },
    ],
    correctOptionId: "a",
    explanation: {
      fr: "AquaFuture est une machine fictive qui condense l’humidité de l’air du désert puis la purifie en eau potable.",
      en: "AquaFuture is an imagined concept that condenses desert air humidity and purifies it into drinking water.",
    },
  },
  {
    id: "q4",
    question: {
      fr: "Quelle percée médicale réelle de 2023 permet de traiter la drépanocytose par édition génique ?",
      en: "Which real 2023 medical breakthrough treats sickle cell disease via gene editing?",
    },
    options: [
      { id: "a", label: { fr: "A. Mars Home", en: "A. Mars Home" } },
      {
        id: "b",
        label: {
          fr: "B. Premières thérapies CRISPR approuvées",
          en: "B. First approved CRISPR therapies",
        },
      },
      { id: "c", label: { fr: "C. Jardin flottant", en: "C. Floating Garden" } },
      { id: "d", label: { fr: "D. Médecin intelligent", en: "D. Smart Preventive Pod" } },
    ],
    correctOptionId: "b",
    explanation: {
      fr: "Fin 2023, les premières thérapies basées sur CRISPR-Cas9 ont été approuvées pour traiter la drépanocytose et la bêta-thalassémie.",
      en: "In late 2023, the first CRISPR-Cas9 therapies were approved to treat sickle cell disease and beta thalassemia.",
    },
  },
  {
    id: "q5",
    question: {
      fr: "Quelle initiative sahélienne réelle lancée en 2007 lutte contre la désertification ?",
      en: "Which real Sahelian initiative launched in 2007 combats desertification?",
    },
    options: [
      {
        id: "a",
        label: { fr: "A. Ville solaire 2040", en: "A. Solar City 2040" },
      },
      {
        id: "b",
        label: { fr: "B. La Grande Muraille Verte", en: "B. The Great Green Wall" },
      },
      {
        id: "c",
        label: { fr: "C. Arbre-lampadaire à énergie", en: "C. Energy Streetlight Tree" },
      },
      {
        id: "d",
        label: { fr: "D. Base lunaire 2029", en: "D. Lunar Outpost 2029" },
      },
    ],
    correctOptionId: "b",
    explanation: {
      fr: "La Grande Muraille Verte (lancée en 2007) unit les pays du Sahel, dont la Mauritanie, pour restaurer les terres dégradées.",
      en: "The Great Green Wall (launched in 2007) unites Sahelian countries including Mauritania to restore degraded drylands.",
    },
  },
];
