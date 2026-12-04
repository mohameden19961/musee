import type { Review } from "@/lib/types";

/**
 * Données d'enrichissement ajoutées par l'équipe (non présentes dans les JSON fournis).
 * Les avis ci-dessous sont des AVIS FICTIFS rédigés pour la démo : le JSON ne fournit
 * que la note moyenne et le nombre d'avis. Ils sont affichés comme tels dans l'interface.
 */
export const DEMO_REVIEWS: Record<string, Review[]> = {
  chaussettes: [
    { id: "c1", author: "Inès", rating: 5, profile: "debutant", date: "2026-10-02", title: "Parfaites pour commencer", body: "Je joue au tennis une fois par semaine, elles sont confortables et ne glissent pas dans la chaussure. Le lot de 3 est très pratique.", tags: ["confort", "prix"] },
    { id: "c2", author: "Marc", rating: 4, profile: "intermediaire", date: "2026-09-14", title: "Solides mais un peu chaudes", body: "Après 6 mois et beaucoup de lavages, le talon tient bien. En été le coton garde un peu la chaleur pendant les longs matchs.", tags: ["durabilite", "chaleur"] },
    { id: "c3", author: "Yasmine", rating: 5, profile: "debutant", date: "2026-08-30", title: "Pas d'ampoules", body: "J'avais des ampoules avec des chaussettes de ville, plus du tout avec celles-ci grâce à la bouclette sous le pied.", tags: ["confort", "ampoules"] },
    { id: "c4", author: "Thomas", rating: 3, profile: "expert", date: "2026-07-11", title: "Bien pour l'entraînement", body: "Pour 3 séances par semaine et du padel intensif je préfère une chaussette technique synthétique qui sèche plus vite. Pour le prix, rien à redire.", tags: ["transpiration", "intensite"] },
    { id: "c5", author: "Claire", rating: 5, profile: "intermediaire", date: "2026-06-20", title: "Toujours blanches", body: "Lavées à 40 °C chaque semaine, elles restent blanches et gardent leur forme. J'en rachète un lot par saison.", tags: ["entretien", "durabilite"] },
    { id: "c6", author: "Hugo", rating: 4, profile: "debutant", date: "2026-05-03", title: "Taille bien", body: "Je chausse du 42, le 39/42 est pile. Un peu épaisses pour mes chaussures de ville mais parfaites au sport.", tags: ["taille"] },
  ],
  velo: [
    { id: "v1", author: "Julien", rating: 5, profile: "intermediaire", date: "2026-10-18", title: "Le bon compromis", body: "Passage d'un vélo de route alu. Le 1x12 en 40x11-44 passe partout, les freins hydrauliques sont rassurants dans les descentes caillouteuses.", tags: ["transmission", "freinage"] },
    { id: "v2", author: "Sarah", rating: 4, profile: "debutant", date: "2026-09-27", title: "Mon premier gravel", body: "Je mesure 1m66, entre XS et S j'ai pris le S comme conseillé par l'atelier. Les pédales plates fournies suffisent pour débuter.", tags: ["taille", "debut"] },
    { id: "v3", author: "Antoine", rating: 5, profile: "expert", date: "2026-09-02", title: "Prêt pour le bikepacking", body: "Inserts sur la fourche carbone, passage de pneus 50 mm, potence -7°... Passé en tubeless dès la première semaine : 2,3 bar à l'avant, plus aucune crevaison.", tags: ["bikepacking", "tubeless", "geometrie"] },
    { id: "v4", author: "Léa", rating: 4, profile: "intermediaire", date: "2026-08-12", title: "Confortable sur la durée", body: "180 km sur deux jours sans douleur. Le flare du cintre aide beaucoup en descente. Seul bémol : poids un peu élevé dans les côtes raides.", tags: ["confort", "poids"] },
    { id: "v5", author: "Karim", rating: 3, profile: "expert", date: "2026-07-05", title: "Bonne base à upgrader", body: "Les roues alu de 1877 g sont la première chose que je changerai. Cadre très bien fini, la géométrie est stable mais moins nerveuse qu'un gravel racing.", tags: ["roues", "performance"] },
    { id: "v6", author: "Pauline", rating: 5, profile: "debutant", date: "2026-06-21", title: "Facile à prendre en main", body: "Une seule manette de vitesse à droite, c'est beaucoup plus simple que je ne le pensais. Je fais 30 km le week-end sur les chemins.", tags: ["simplicite", "debut"] },
  ],
};

import type { IconName } from "@/components/icon";

export type Accessory = { name: string; why: string; when: string[]; icon: IconName };

export const ACCESSORIES: Record<string, Accessory[]> = {
  chaussettes: [
    { name: "Chaussures de tennis", why: "La bouclette donne le meilleur dans une chaussure adaptée aux appuis latéraux.", when: ["debutant", "intermediaire"], icon: "shoe" },
    { name: "Grip de raquette", why: "Un grip neuf évite les ampoules aux mains, comme la chaussette les évite aux pieds.", when: ["intermediaire", "expert"], icon: "racket" },
    { name: "Chaussettes techniques séchage rapide", why: "Au-delà de 3 séances par semaine, une matière synthétique évacue mieux la transpiration.", when: ["expert"], icon: "drop" },
    { name: "Sac de sport avec compartiment ventilé", why: "Sépare les affaires humides après le match.", when: ["debutant", "intermediaire", "expert"], icon: "bag" },
  ],
  velo: [
    { name: "Casque gravel", why: "Indispensable dès la première sortie sur chemin.", when: ["debutant", "intermediaire", "expert"], icon: "helmet" },
    { name: "Pédales automatiques + chaussures", why: "Le vélo est livré avec des pédales plates ; la fiche conseille les automatiques pour exploiter le vélo.", when: ["intermediaire", "expert"], icon: "pedal" },
    { name: "Kit tubeless (valves + liquide préventif)", why: "Roues tubeless ready, kit non fourni : moins de crevaisons à basse pression.", when: ["intermediaire", "expert"], icon: "tyre" },
    { name: "Sacoches de cadre et de fourche", why: "Trois inserts sur la fourche carbone : prêt pour vos premières aventures en bikepacking.", when: ["intermediaire", "expert"], icon: "luggage" },
    { name: "Stickers de protection de cadre", why: "Recommandés par la fiche produit dès que vous montez des sacoches.", when: ["intermediaire", "expert"], icon: "shield" },
    { name: "Pompe avec manomètre", why: "Pression des pneus entre 2,5 et 3,5 bar : à vérifier avant chaque sortie.", when: ["debutant", "intermediaire", "expert"], icon: "pump" },
    { name: "Gants de vélo rembourrés", why: "Les chemins gravel transmettent des vibrations : les gants protègent les mains et améliorent la prise en cas de chute.", when: ["debutant", "intermediaire", "expert"], icon: "gloves" },
    { name: "Bidon + porte-bidon", why: "Le cadre et la fourche ont des inserts pour porte-bidons : buvez toutes les 15 à 20 minutes.", when: ["debutant", "intermediaire", "expert"], icon: "bottle" },
  ],
};

/**
 * Seconde Vie : annonces SIMULÉES pour la démo (pas d'API publique Decathlon Seconde Vie).
 * Prix calculés à partir du prix neuf du JSON × une décote selon l'état.
 */
export type SecondHandListing = { id: string; size: string; grade: "Comme neuf" | "Très bon état" | "Bon état"; discount: number; km?: number; store: string; note: string };

export const SECOND_HAND: Record<string, SecondHandListing[]> = {
  velo: [
    { id: "sv1", size: "M", grade: "Comme neuf", discount: 0.22, km: 180, store: "Decathlon Calais", note: "Retour sous 30 jours, révisé à l'atelier" },
    { id: "sv2", size: "S", grade: "Très bon état", discount: 0.32, km: 1450, store: "Decathlon Boulogne-sur-Mer", note: "Chaîne et plaquettes remplacées" },
    { id: "sv3", size: "L", grade: "Bon état", discount: 0.42, km: 3900, store: "Decathlon Calais", note: "Micro-rayures cadre, transmission révisée" },
  ],
  chaussettes: [],
};

/**
 * Coûts de réparation : ESTIMATIONS INDICATIVES (fourchettes atelier) pour aider à comparer
 * le coût de réparation au prix du neuf. Pas de données de prix atelier dans le JSON.
 */
export type RepairItem = { part: string; when: string; min: number; max: number; diy: boolean };

export const REPAIRS: Record<string, RepairItem[]> = {
  velo: [
    { part: "Crevaison (chambre à air)", when: "Imprévu", min: 8, max: 15, diy: true },
    { part: "Plaquettes de frein", when: "≈ 1 500 – 3 000 km", min: 20, max: 35, diy: true },
    { part: "Chaîne 12 vitesses", when: "≈ 3 000 – 5 000 km", min: 30, max: 50, diy: true },
    { part: "Purge des freins hydrauliques", when: "1 fois par an", min: 25, max: 40, diy: false },
    { part: "Cassette 11-44", when: "≈ 2 chaînes", min: 60, max: 95, diy: false },
    { part: "Pneu Touareg 45 mm", when: "≈ 3 000 – 5 000 km", min: 30, max: 45, diy: true },
  ],
  chaussettes: [],
};

/** Glossaire vulgarisé utilisé par le mode débutant (et fallback sans IA). */
export const GLOSSARY: { term: string; match: RegExp; definition: string }[] = [
  { term: "Mono plateau (1x12)", match: /mono plateau|1x12/i, definition: "Un seul plateau à l'avant et 12 pignons à l'arrière : une seule manette à gérer, impossible de se tromper." },
  { term: "Cassette 11/44", match: /11\/44|11-44/i, definition: "Le plus petit pignon (11 dents) pour aller vite, le plus grand (44) pour grimper sans forcer." },
  { term: "Freins à disque hydrauliques", match: /hydraulique/i, definition: "Freinage puissant et dosable avec un doigt, même sous la pluie ou dans la boue." },
  { term: "Tubeless ready", match: /tubeless/i, definition: "Possibilité de rouler sans chambre à air avec un liquide anti-crevaison." },
  { term: "Fourche carbone", match: /fourche carbone/i, definition: "Partie avant qui tient la roue : le carbone filtre les vibrations et allège le vélo." },
  { term: "Flare", match: /flare/i, definition: "Le bas du cintre s'écarte vers l'extérieur : plus de contrôle sur les chemins." },
  { term: "Bikepacking", match: /bikepacking/i, definition: "Partir plusieurs jours à vélo avec des sacoches fixées directement sur le cadre." },
  { term: "Bouclette", match: /bouclette/i, definition: "Maille plus épaisse sous le pied : amortit et limite les frottements." },
  { term: "Élasthanne", match: /lasthanne/i, definition: "Fibre élastique qui garde la chaussette bien en place." },
];

/** Créneaux d'atelier simulés (pas d'API atelier publique). */
export const WORKSHOP = {
  stores: [
    { id: "00072", name: "Decathlon Calais", distanceKm: 4 },
    { id: "00033", name: "Decathlon Boulogne-sur-Mer", distanceKm: 31 },
  ],
  services: [
    { id: "montage", name: "Montage & réglage offert", minutes: 45 },
    { id: "posture", name: "Étude posturale", minutes: 60 },
    { id: "tubeless", name: "Passage en tubeless", minutes: 30 },
    { id: "revision", name: "Révision 1er mois", minutes: 40 },
  ],
};

/**
 * Thème national Nuit de l'Info 2026 : « Musée des réussites de l'Humanité 2006–2046 ».
 * Chaque produit expose les innovations qu'il embarque, présentées comme des cartels de musée.
 * Dates volontairement données par période (années 2010…) ; le cartel 2046 est une fiction assumée.
 */
export type Cartel = { period: string; title: string; text: string; future?: boolean };

export const INNOVATIONS: Record<string, Cartel[]> = {
  velo: [
    { period: "Années 2010", title: "Le gravel, une pratique née sur les chemins", text: "Ni route, ni VTT : des cyclistes ont voulu tout parcourir avec un seul vélo. Ce GRVL AF en hérite : pneus jusqu'à 50 mm, géométrie confort, inserts pour l'aventure." },
    { period: "Années 2010", title: "Le freinage à disque hydraulique sur vélo à cintre", text: "Venu du VTT, il apporte un freinage puissant et dosable même sous la pluie. Ici : SRAM Apex D1, disques 160 mm à l'avant et à l'arrière." },
    { period: "Années 2010", title: "La transmission mono-plateau", text: "Un seul plateau, une cassette très étagée (11-44 dents), une seule manette : moins de pièces, moins de pannes, plus de simplicité." },
    { period: "Années 2010", title: "Le tubeless", text: "Rouler sans chambre à air avec un liquide qui rebouche les petites crevaisons. Les roues de ce vélo sont prêtes (kit non fourni)." },
    { period: "2046 · vu du futur", title: "Le vélo qu'on garde toute une vie", text: "Nos souvenirs du futur montrent un monde qui répare au lieu de jeter : cadre garanti à vie, pièces standard, atelier à côté de chez soi. Ce vélo en est déjà un prototype.", future: true },
  ],
  chaussettes: [
    { period: "2006 → 2026", title: "Le sport pour toutes et tous, à petit prix", text: "Rendre le sport accessible au plus grand nombre : 3 paires conçues pour débuter le tennis, au prix d'un café." },
    { period: "Années 2010", title: "La bouclette placée là où ça frotte", text: "Plus de matière sous le talon, les orteils et la plante du pied : moins d'ampoules, plus de confort, sans complexité." },
    { period: "Années 2020", title: "L'affichage de l'impact carbone", text: `Chaque produit affiche son impact : ici ${"1,45"} kg CO₂e par lot, dont l'essentiel vient… des lavages. Savoir, c'est pouvoir agir.` },
    { period: "2046 · vu du futur", title: "La chaussette qui ne finit plus à la poubelle", text: "Dans nos souvenirs de 2046, les textiles usés sont collectés et recyclés. Talon et pointe renforcés : la durabilité commence dès la conception.", future: true },
  ],
};
