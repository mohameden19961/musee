/**
 * Credits for the photos in public/images/ (all from Wikimedia Commons, under
 * free licences). CC BY / CC BY-SA require naming the author and licence:
 * shown on each exhibit page and on /about#credits. See docs/CREDITS.md.
 */
export type PhotoCredit = {
  author: string;
  license: string;
  sourceUrl: string;
  alt: { fr: string; en: string };
};

export const PHOTO_CREDITS: Record<string, PhotoCredit> = {
  "/images/chinguetti-manuscripts.webp": {
    author: "Ji-Elle",
    license: "CC BY-SA 3.0",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Chinguetti-Manuscrit_(1).jpg",
    alt: { fr: "Mains tenant un manuscrit ancien d’une bibliothèque de Chinguetti", en: "Hands holding an ancient manuscript from a Chinguetti library" },
  },
  "/images/crispr-therapy.webp": {
    author: "Thomas Splettstoesser (www.scistyle.com)",
    license: "CC BY-SA 4.0",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Cas9_5AXW.png",
    alt: { fr: "Modèle 3D de la protéine Cas9 guidée par un ARN vers l’ADN cible", en: "3D model of the Cas9 protein guided by RNA to its target DNA" },
  },
  "/images/fast-radio-bursts.webp": {
    author: "Amanda Slater",
    license: "CC BY-SA 2.0",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Parkes_Radio_Telescope_(CSIRO).jpg",
    alt: { fr: "Le radiotélescope de Parkes, en Australie, sous un ciel bleu", en: "The Parkes radio telescope in Australia under a blue sky" },
  },
  "/images/genome-sequencing.webp": {
    author: "Scotted400",
    license: "CC BY 3.0",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Illumina_Hiseq_2000_sequencers,_BGI_Hong_Kong_sequencing_room.JPG",
    alt: { fr: "Salle de séquenceurs d’ADN Illumina alignés dans un laboratoire", en: "Room of Illumina DNA sequencers lined up in a laboratory" },
  },
  "/images/great-green-wall.webp": {
    author: "Doultraf",
    license: "CC BY-SA 4.0",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Zone_d%27intervention_de_la_GMV_au_Niger_01.jpg",
    alt: { fr: "Carte de la zone d’intervention de la Grande Muraille Verte au Niger", en: "Map of the Great Green Wall intervention zone in Niger" },
  },
  "/images/jwst.webp": {
    author: "NASA/MSFC/David Higginbotham",
    license: "Public domain",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:James_Webb_Primary_Mirror.jpg",
    alt: { fr: "Le miroir doré du télescope James-Webb dans une chambre de test, un technicien devant", en: "James Webb Telescope’s golden mirror in a test chamber, a technician in front" },
  },
  "/images/mrna-vaccine.webp": {
    author: "Whispyhistory",
    license: "CC BY-SA 4.0",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Comirnaty_Omicron_XBB.1.5_vials_2023.jpg",
    alt: { fr: "Trois flacons du vaccin à ARN messager Comirnaty", en: "Three vials of the Comirnaty mRNA vaccine" },
  },
  "/images/plastic-eating-bacteria.webp": {
    author: "Keministi",
    license: "CC0",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:PETase_5XH3_with_HEMT-cartoon.png",
    alt: { fr: "Structure de l’enzyme PETase qui découpe le plastique PET", en: "Structure of the PETase enzyme that breaks down PET plastic" },
  },
  "/images/reusable-rocket.webp": {
    author: "SpaceX",
    license: "CC0",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Falcon_9_first_stage_landing_on_Droneship.jpg",
    alt: { fr: "Premier étage d’une fusée Falcon 9 se posant sur une barge en mer", en: "Falcon 9 first stage landing on a drone ship at sea" },
  },
  "/images/smart-recycling.webp": {
    author: "Greenville, NC",
    license: "Public domain",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Greenville_Public_Works,_ECVC_Recycling_Sorting_facility_-_17.jpg",
    alt: { fr: "Balles de bouteilles plastique compressées dans un centre de tri", en: "Compressed bales of plastic bottles at a sorting facility" },
  },
  "/images/smartphone.webp": {
    author: "Carl Berkeley from Riverside California",
    license: "CC BY-SA 2.0",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:IPhone_First_Generation_8GB_(3680480234).jpg",
    alt: { fr: "Le premier iPhone (2007), vu de dos, posé sur une table", en: "The first iPhone (2007), seen from the back, on a table" },
  },
  "/images/solar-cooker.webp": {
    author: "Nizar Kerkeni",
    license: "CC BY-SA 4.0",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Cuisson_du_th%C3%A9_avec_energie_solaire_-_1.JPG",
    alt: { fr: "Cuiseur solaire parabolique à miroirs faisant chauffer du thé en Tunisie", en: "Parabolic mirror solar cooker heating tea in Tunisia" },
  },
  "/images/solar-micro-irrigation.webp": {
    author: "SMMIMAGES",
    license: "CC BY-SA 4.0",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:SOLAR_POWER_IRRIGATION_RICE_FARMING.jpg",
    alt: { fr: "Panneau solaire alimentant l’irrigation d’une rizière", en: "Solar panel powering irrigation for a rice field" },
  },
  "/images/solar-rise.webp": {
    author: "Richard Allaway",
    license: "CC BY 2.0",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Noor_1_and_2_-_Ouarzazate_Solar_Power_Station_(48962353822).jpg",
    alt: { fr: "Vue aérienne de la centrale solaire Noor à Ouarzazate, au Maroc", en: "Aerial view of the Noor solar power station in Ouarzazate, Morocco" },
  },
};
