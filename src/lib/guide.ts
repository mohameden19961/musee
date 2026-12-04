import { ARTIFACTS } from "@/data/artifacts";
import { ALL_EXHIBITIONS } from "@/data/exhibitions";
import { CATEGORIES, ORIGINS } from "@/lib/constants";
import type { Artifact, InnovationOrigin, Locale } from "@/types/museum";

/**
 * The museum guide: a small offline question-answering engine over the
 * collections. No network, no model — accent-insensitive keyword search with
 * synonyms, a few intents (accessibility, tour, quiz…) and year / origin filters.
 */

export type GuideLink = { href: string; label: string };
export type GuideAnswer = {
  text: string;
  artifacts: Artifact[];
  links: GuideLink[];
};

export function normalize(input: string): string {
  return input
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[’']/g, " ")
    .replace(/[^a-z0-9\s-]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

const STOPWORDS = new Set(
  (
    "le la les un une des du de d l a au aux et ou en dans sur pour par avec sans ce cet cette ces " +
    "qui que quoi quel quelle quels quelles est sont etait ete etre a ont ai as avez avons il elle ils elles on " +
    "je tu nous vous me te se mon ma mes ton ta tes son sa ses leur leurs y ne pas plus moins tres " +
    "comment pourquoi quand combien montre montrez moi dis dites parle parlez veux voudrais voir savoir passe passee arrive existe " +
    "the a an of to in on for with and or is are was were be been what which who how why when show me tell about " +
    "i you we they it this that these those do does did can could would like want know happened happen any there"
  ).split(" ")
);

/** Words that should also match related vocabulary. */
const SYNONYMS: Record<string, string[]> = {
  vaccin: ["arn", "mrna", "vaccine", "vaccins", "pandemie"],
  vaccine: ["vaccin", "mrna", "arn"],
  ia: ["intelligence", "artificielle", "ai", "robot", "generative"],
  ai: ["ia", "intelligence", "artificial", "robot"],
  robot: ["robots", "robotique", "assistance"],
  espace: ["space", "mars", "lune", "moon", "fusee", "telescope", "orbite"],
  space: ["espace", "mars", "moon", "rocket", "telescope"],
  eau: ["water", "dessalement", "brume", "aquafuture", "irrigation", "potable"],
  water: ["eau", "desalination", "fog", "irrigation"],
  climat: ["climate", "solaire", "energie", "environnement", "co2"],
  energie: ["energy", "solaire", "solar", "eolien"],
  solaire: ["solar", "soleil", "photovoltaique"],
  sante: ["health", "medecine", "soin", "maladie", "genome"],
  health: ["sante", "medicine", "disease"],
  medecine: ["sante", "health", "medicine"],
  plastique: ["plastic", "pet", "recyclage", "dechets"],
  dechets: ["recyclage", "plastique", "waste"],
  mauritanie: ["mauritania", "sahel", "chinguetti", "desert", "sahara"],
  afrique: ["sahel", "mauritanie", "africa", "muraille"],
  desert: ["sahel", "sahara", "dune", "mauritanie"],
  agriculture: ["agri", "culture", "nourriture", "food", "irrigation", "jardin"],
  nourriture: ["food", "agriculture", "alimentation"],
  ecole: ["education", "enseignant", "apprendre", "teacher", "eleves"],
  education: ["ecole", "teacher", "apprendre"],
  langue: ["langues", "language", "traducteur", "translator", "manuscrits"],
  telephone: ["smartphone", "phone", "mobile", "iphone"],
  adn: ["dna", "genome", "crispr", "sequencage", "gene"],
  dna: ["adn", "genome", "crispr"],
  nuit: ["night", "nuitudiants", "info", "hackathon"],
};

const INTENTS: { test: RegExp; answer: (l: Locale) => Omit<GuideAnswer, "artifacts"> }[] = [
  {
    test: /\b(accessib|dyslex|contraste|contrast|malvoyant|aveugle|blind|taille du texte|text size|lecture audio|ecouter|listen)/,
    answer: (l) => ({
      text:
        l === "fr"
          ? "Le bouton ♿ en haut de chaque page ouvre les réglages : taille du texte, contraste renforcé, lecture facilitée, animations réduites, effacement des souvenirs. Chaque objet a aussi un bouton « Écouter le cartel »."
          : "The ♿ button at the top of every page opens the settings: text size, higher contrast, easier reading, reduced motion, fading memories. Every exhibit also has a “Listen to the label” button.",
      links: [{ href: "/about#accessibility", label: l === "fr" ? "Notre engagement accessibilité" : "Our accessibility commitment" }],
    }),
  },
  {
    test: /\b(souvenir|memoire|memory|memories|efface|fading|temps presse)/,
    answer: (l) => ({
      text:
        l === "fr"
          ? "Vos souvenirs de 2046 s’effacent : les images des inventions imaginées pâlissent minute après minute. Ouvrez chaque objet marqué ✦ pour raviver son souvenir. Votre carnet garde la trace de ceux que vous avez sauvés."
          : "Your memories of 2046 are fading: pictures of imagined inventions grow paler every minute. Open each ✦ exhibit to revive its memory. Your journal keeps track of the ones you saved.",
      links: [{ href: "/passport#souvenirs", label: l === "fr" ? "Mon carnet de souvenirs" : "My memory journal" }],
    }),
  },
  {
    test: /\b(visite|tour|parcours|itineraire|par ou commencer|where to start|commencer)/,
    answer: (l) => ({
      text:
        l === "fr"
          ? "Je vous conseille la visite guidée : cinq étapes, de la technologie au futur imaginé, avec un récapitulatif à la fin."
          : "I suggest the guided tour: five steps, from technology to the imagined future, with a summary at the end.",
      links: [
        { href: "/guided-tour", label: l === "fr" ? "Commencer la visite guidée" : "Start the guided tour" },
        { href: "/timeline", label: l === "fr" ? "Parcourir la chronologie" : "Browse the timeline" },
      ],
    }),
  },
  {
    test: /\b(casino|croupier|bluff|jetons?|chips?|parier|pari|bet|miser|mise|roulette|jackpot|cartes?|cards?)\b/,
    answer: (l) => ({
      text:
        l === "fr"
          ? "À la table du Croupier 2046, une IA affirme quelque chose sur un objet du musée : vérité ou bluff ? Misez 1 à 3 jetons de mémoire selon votre certitude (aucun argent réel). Gagner sur un objet ✦ ravive son souvenir."
          : "At the 2046 Croupier’s table, an AI makes a claim about an exhibit: truth or bluff? Bet 1 to 3 memory chips according to your certainty (no real money). Winning on an ✦ exhibit revives its memory.",
      links: [{ href: "/croupier", label: l === "fr" ? "S’asseoir à la table" : "Take a seat at the table" }],
    }),
  },
  {
    test: /\b(quiz|jeu|game|passeport|passport|tampon|stamp|score)/,
    answer: (l) => ({
      text:
        l === "fr"
          ? "Testez-vous avec le quiz du musée et collectionnez un tampon par salle visitée dans votre passeport."
          : "Test yourself with the museum quiz and collect a stamp for every room you visit in your passport.",
      links: [{ href: "/passport", label: l === "fr" ? "Quiz & passeport" : "Quiz & passport" }],
    }),
  },
  {
    test: /\b(atelier|workshop|proposer|propose|mon idee|my idea|inventer|invent my|contribuer|contribute)/,
    answer: (l) => ({
      text:
        l === "fr"
          ? "Le musée attend vos idées ! Dans l’Atelier des Nuitudiants, proposez l’invention que vous voulez voir exposée en 2046."
          : "The museum wants your ideas! In the Nuitudiants’ Workshop, propose the invention you want to see on display in 2046.",
      links: [{ href: "/atelier", label: l === "fr" ? "Ouvrir l’atelier" : "Open the workshop" }],
    }),
  },
  {
    test: /\b(vrai|reel|fiction|imagine|invente|real|fake|true|historique|historical)\b/,
    answer: (l) => ({
      text:
        l === "fr"
          ? "Tout ce qui date de 2006 à 2026 est réel et documenté (badge HISTORIQUE). De 2027 à 2046, ce sont des inventions imaginées, toujours signalées par le badge ✦ FUTUR IMAGINÉ."
          : "Everything from 2006 to 2026 is real and documented (HISTORICAL badge). From 2027 to 2046, exhibits are imagined inventions, always marked ✦ IMAGINED FUTURE.",
      links: [{ href: "/about", label: l === "fr" ? "À propos du musée" : "About the museum" }],
    }),
  },
];

const ORIGIN_WORDS: Record<InnovationOrigin, RegExp> = {
  serendipity: /\b(hasard|hasards|accident|surprise|par erreur|serendip|chance|luck)/,
  inventor: /\b(inventeur|inventeurs|inventor|lepine|bricol|tinker)/,
  visionary: /\b(savant|savants|scientifique|chercheu|scientist|fou|folle|mad)/,
  collective: /\b(collectif|collectifs|communaute|benevole|ensemble|collective|community|together)/,
  team: /\b(equipe|equipes|team|ingenieur|engineer)/,
};

type Indexed = { artifact: Artifact; strong: string; weak: string };

const INDEX: Indexed[] = ARTIFACTS.map((a) => {
  const room = ALL_EXHIBITIONS.find((e) => e.slug === a.exhibitionSlug);
  const origin = ORIGINS.find((o) => o.slug === a.origin);
  const cat = CATEGORIES.find((c) => c.slug === a.category);
  return {
    artifact: a,
    strong: normalize(`${a.name.fr} ${a.name.en} ${a.slug.replace(/-/g, " ")}`),
    weak: normalize(
      [
        a.subtitle.fr, a.subtitle.en, a.shortDescription.fr, a.shortDescription.en,
        a.context.fr, a.context.en, a.innovation.fr, a.innovation.en, a.impact.fr, a.impact.en,
        cat?.label.fr, cat?.label.en, origin?.label.fr, origin?.label.en,
        room?.title.fr, room?.title.en, a.isMauritania ? "mauritanie mauritania sahel" : "",
      ].join(" ")
    ),
  };
});

function tokens(q: string): string[] {
  const base = normalize(q)
    .split(" ")
    .filter((t) => t.length > 1 && !STOPWORDS.has(t));
  const expanded = new Set(base);
  for (const t of base) {
    for (const [key, list] of Object.entries(SYNONYMS)) {
      if (t === key || t.startsWith(key)) list.forEach((s) => expanded.add(s));
    }
  }
  return [...expanded];
}

function describe(a: Artifact, l: Locale): string {
  const kind =
    a.type === "fictional"
      ? l === "fr" ? "invention imaginée" : "imagined invention"
      : l === "fr" ? "réalisation réelle" : "real achievement";
  return `${a.name[l]} (${a.year}, ${kind})`;
}

export function askGuide(question: string, locale: Locale): GuideAnswer {
  const q = normalize(question);
  const fr = locale === "fr";

  if (!q) {
    return {
      text: fr ? "Posez-moi une question sur le musée !" : "Ask me a question about the museum!",
      artifacts: [],
      links: [],
    };
  }

  // 1. Practical intents
  for (const intent of INTENTS) {
    if (intent.test.test(q)) return { ...intent.answer(locale), artifacts: [] };
  }

  let pool = INDEX;
  const notes: string[] = [];

  // 2. Origin filter ("hasards heureux", "inventeurs"...)
  const origin = (Object.keys(ORIGIN_WORDS) as InnovationOrigin[]).find((o) => ORIGIN_WORDS[o].test(q));
  if (origin) {
    pool = pool.filter((i) => i.artifact.origin === origin);
    notes.push(ORIGINS.find((o) => o.slug === origin)!.label[locale]);
  }

  // 3. Year or decade filter
  const year = q.match(/\b(20[0-4]\d)\b/);
  if (year) {
    const y = Number(year[1]);
    const exact = pool.filter((i) => i.artifact.year === y);
    pool = exact.length ? exact : pool.filter((i) => Math.abs(i.artifact.year - y) <= 2);
    notes.push(exact.length ? String(y) : fr ? `autour de ${y}` : `around ${y}`);
  }

  // 4. Keyword scoring
  const words = tokens(q).filter((t) => !/^20[0-4]\d$/.test(t));
  const scored = pool
    .map((i) => {
      let score = 0;
      for (const w of words) {
        if (w.length < 3 && !["ia", "ai"].includes(w)) continue;
        const re = new RegExp(`\\b${w.replace(/[-]/g, "\\-")}`);
        if (re.test(i.strong)) score += 5;
        else if (re.test(i.weak)) score += 1;
      }
      return { artifact: i.artifact, score };
    })
    .filter((s) => (words.length ? s.score > 0 : true))
    .sort((a, b) => b.score - a.score || a.artifact.year - b.artifact.year);

  // A year or origin filter is a complete question on its own ("en 2020 ?").
  const ranked =
    !scored.length && (origin || year)
      ? [...pool].sort((x, y) => x.artifact.year - y.artifact.year).map((i) => ({ artifact: i.artifact, score: 0 }))
      : scored;
  const results = ranked.slice(0, 3).map((s) => s.artifact);

  if (!results.length) {
    return {
      text: fr
        ? "Ce souvenir m’échappe… Essayez avec un thème (« eau », « espace », « santé »), une année (« 2030 ») ou une origine (« hasards heureux »)."
        : "That memory escapes me… Try a theme (“water”, “space”, “health”), a year (“2030”) or an origin (“happy accidents”).",
      artifacts: [],
      links: [{ href: "/explorer", label: fr ? "Explorer toutes les salles" : "Explore every room" }],
    };
  }

  const top = results[0];
  const intro = notes.length ? `${notes.join(" · ")} — ` : "";
  const text = fr
    ? `${intro}Je vous emmène voir ${describe(top, locale)} : ${top.shortDescription.fr}${results.length > 1 ? " Voici aussi d’autres pistes." : ""}`
    : `${intro}Let me take you to ${describe(top, locale)}: ${top.shortDescription.en}${results.length > 1 ? " Here are a few more leads." : ""}`;

  return { text, artifacts: results, links: [] };
}

export function surpriseMe(locale: Locale, seed = Math.random()): GuideAnswer {
  const a = ARTIFACTS[Math.floor(seed * ARTIFACTS.length) % ARTIFACTS.length];
  return {
    text:
      locale === "fr"
        ? `Au hasard des couloirs : ${describe(a, locale)}. ${a.shortDescription.fr}`
        : `Wandering the halls: ${describe(a, locale)}. ${a.shortDescription.en}`,
    artifacts: [a],
    links: [],
  };
}

export const GUIDE_SUGGESTIONS: Record<Locale, string[]> = {
  fr: ["Des hasards heureux ?", "Que s’est-il passé en 2020 ?", "L’eau dans le désert", "Comment fonctionne l’accessibilité ?"],
  en: ["Any happy accidents?", "What happened in 2020?", "Water in the desert", "How does accessibility work?"],
};
