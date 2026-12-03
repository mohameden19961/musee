import type { Artifact } from "@/types/museum";

export const ARTIFACTS: Artifact[] = [
  // ROOM 01 — TECHNOLOGY & AI
  {
    id: "art-smartphone",
    slug: "iphone-smartphone-2007",
    name: {
      fr: "Ordinateur de poche tactile",
      en: "Touchscreen Pocket Computer",
    },
    year: 2007,
    category: "technology",
    categoryLabel: { fr: "Technologie", en: "Technology" },
    type: "historical",
    origin: "team",
    exhibitionSlug: "technology-ai",
    imageId: "ART-SMARTPHONE",
    subtitle: {
      fr: "L’informatique mobile accessible au quotidien",
      en: "Everyday mobile computing in every pocket",
    },
    shortDescription: {
      fr: "L’essor du smartphone en 2007 a transformé l’accès à l’information et aux services.",
      en: "The 2007 smartphone breakthrough transformed global access to information and services.",
    },
    context: {
      fr: "Au milieu des années 2000, les téléphones mobiles servaient surtout aux appels et SMS, tandis que le Web restait lié aux ordinateurs de bureau.",
      en: "In the mid-2000s, mobile phones were primarily for calls and text messages, while the Web remained tied to desktop computers.",
    },
    problem: {
      fr: "Des milliards de personnes n’avaient ni accès à un ordinateur personnel ni connexion internet mobile fluide.",
      en: "Billions of people lacked access to personal computers or fluid mobile internet connectivity.",
    },
    innovation: {
      fr: "La convergence d’un écran multipoint capacitif, d’un système d’exploitation mobile complet et d’applications dédiées.",
      en: "The convergence of a capacitive multi-touch display, a full mobile operating system, and an ecosystem of dedicated apps.",
    },
    impact: {
      fr: "Plusieurs milliards de citoyens accèdent aujourd’hui à l’éducation, la cartographie, la santé et la communication depuis un appareil de poche.",
      en: "Billions of people worldwide now access education, mapping, telemedicine, and communication from a pocket-sized device.",
    },
    relatedSlugs: ["generative-ai", "pocket-translator", "universal-teacher"],
  },
  {
    id: "art-genai",
    slug: "generative-ai",
    name: {
      fr: "IA générative",
      en: "Generative AI",
    },
    year: 2022,
    category: "technology",
    categoryLabel: { fr: "Technologie", en: "Technology" },
    type: "historical",
    origin: "collective",
    exhibitionSlug: "technology-ai",
    imageId: "ART-GEN-AI",
    subtitle: {
      fr: "Modèles de langage et création assistée à grande échelle",
      en: "Large-scale language models and assisted creation",
    },
    shortDescription: {
      fr: "En 2022, les grands modèles de langage deviennent des outils grand public d’aide à la recherche, au code et à la traduction.",
      en: "In 2022, large language models became widely accessible tools for research, coding, and translation.",
    },
    context: {
      fr: "Après l’invention de l’architecture Transformer en 2017, les capacités de compréhension et de synthèse de textes ont progressé rapidement.",
      en: "Following the 2017 Transformer architecture breakthrough, automated text comprehension and synthesis advanced rapidly.",
    },
    problem: {
      fr: "Les barrières techniques et linguistiques freinaient l’accès aux connaissances scientifiques et aux outils numériques.",
      en: "Technical and language barriers slowed access to scientific knowledge and digital tooling.",
    },
    innovation: {
      fr: "Des modèles fondation entraînés sur de vastes corpus et alignés par retour humain pour dialoguer en langage naturel.",
      en: "Foundation models trained at scale and aligned through human feedback to converse naturally across tasks.",
    },
    impact: {
      fr: "Accélération de la recherche scientifique, de la traduction multilingue et de l’apprentissage personnalisé.",
      en: "Accelerated scientific research, multilingual translation, and personalized learning worldwide.",
    },
    relatedSlugs: ["universal-teacher", "pocket-translator", "iphone-smartphone-2007"],
  },
  {
    id: "art-assistive-robots",
    slug: "assistive-robots",
    name: {
      fr: "Robots d’assistance",
      en: "Assistive Care Robots",
    },
    year: 2030,
    category: "technology",
    categoryLabel: { fr: "Technologie", en: "Technology" },
    type: "fictional",
    origin: "team",
    exhibitionSlug: "technology-ai",
    imageId: "ART-ROBOTS",
    subtitle: {
      fr: "Compagnons robotiques sûrs pour l’autonomie à domicile",
      en: "Safe robotic companions supporting independence at home",
    },
    shortDescription: {
      fr: "Concept fictif de robots tactiles conçus pour aider les personnes âgées ou à mobilité réduite.",
      en: "Imagined concept of tactile robots designed to assist older adults and people with reduced mobility.",
    },
    context: {
      fr: "Le vieillissement de la population mondiale demande de nouvelles formes d’accompagnement humain et matériel.",
      en: "Global population aging calls for new forms of human-centered support and daily care.",
    },
    problem: {
      fr: "Manque d’aides quotidiennes non intrusives pour préserver l’autonomie et la dignité à domicile.",
      en: "Shortage of gentle, non-intrusive daily assistance to preserve independence and dignity at home.",
    },
    innovation: {
      fr: "Une robotique souple à capteurs tactiles doux, pilotée localement sans surveillance cloud intrusive.",
      en: "Soft-touch compliant robotics running locally without intrusive cloud surveillance.",
    },
    impact: {
      fr: "Permet aux aidants familiaux et soignants de se concentrer sur le lien humain.",
      en: "Frees family caregivers and medical staff to focus on genuine human connection.",
    },
    relatedSlugs: ["generative-ai", "smart-doctor", "universal-teacher"],
  },
  {
    id: "art-universal-teacher",
    slug: "universal-teacher",
    name: {
      fr: "Enseignant universel",
      en: "Universal Teacher",
    },
    year: 2032,
    category: "technology",
    categoryLabel: { fr: "Technologie", en: "Technology" },
    type: "fictional",
    origin: "collective",
    exhibitionSlug: "technology-ai",
    imageId: "ART-TEACHER",
    subtitle: {
      fr: "Tuteur éducatif hors ligne dans toutes les langues locales",
      en: "Offline educational tutor in every local language",
    },
    shortDescription: {
      fr: "Invention imaginée d’un compagnon pédagogique autonome fonctionnant à l’énergie solaire sans connexion internet.",
      en: "Imagined invention of an autonomous educational companion powered by solar energy without internet dependency.",
    },
    context: {
      fr: "Dans de nombreuses zones rurales, la pénurie d’enseignants et de connectivité limite l’accès au savoir.",
      en: "In many rural regions, shortages of teachers and connectivity limit equal access to education.",
    },
    problem: {
      fr: "Comment offrir un accompagnement scolaire adapté à chaque enfant, même dans sa langue maternelle ?",
      en: "How can personalized tutoring reach every child in their native language, even offline?",
    },
    innovation: {
      fr: "Un module éducatif basse consommation embarquant des programmes ouverts et une synthèse vocale multilingue.",
      en: "A low-power educational module embedding open curricula and multilingual voice synthesis.",
    },
    impact: {
      fr: "Réduit les inégalités d’accès aux sciences, à la lecture et aux métiers d’avenir.",
      en: "Bridges global gaps in literacy, science, and future-ready skills.",
    },
    relatedSlugs: ["pocket-translator", "lost-languages-library", "generative-ai"],
  },
  {
    id: "art-pocket-translator",
    slug: "pocket-translator",
    name: {
      fr: "Traducteur universel de poche",
      en: "Pocket Universal Translator",
    },
    year: 2034,
    category: "technology",
    categoryLabel: { fr: "Technologie", en: "Technology" },
    type: "fictional",
    origin: "inventor",
    exhibitionSlug: "technology-ai",
    imageId: "ART-TRANSLATOR",
    subtitle: {
      fr: "Chacun parle sa langue, tous se comprennent",
      en: "Everyone speaks their own language, everyone understands",
    },
    shortDescription: {
      fr: "Dispositif fictif de traduction vocale instantanée et respectueuse des nuances culturelles.",
      en: "Imagined pocket device providing instant voice translation while preserving cultural nuance.",
    },
    context: {
      fr: "Plus de 7 000 langues vivantes enrichissent l’humanité, mais la barrière linguistique isole souvent les communautés.",
      en: "Over 7,000 living languages enrich humanity, yet language barriers often isolate communities.",
    },
    problem: {
      fr: "Les outils numériques historiques négligeaient les langues peu dotées et les échanges directs sans écran.",
      en: "Historical digital tools neglected under-resourced languages and natural screen-free dialogue.",
    },
    innovation: {
      fr: "Un galet acoustique hors ligne traduisant en temps réel avec restitution vocale naturelle et sous-titrage tactile.",
      en: "An offline acoustic pebble translating in real time with natural voice and tactile captioning.",
    },
    impact: {
      fr: "Facilite les échanges médicaux, scientifiques et culturels sans effacer la diversité linguistique.",
      en: "Enables medical, scientific, and cultural cooperation without erasing linguistic diversity.",
    },
    relatedSlugs: ["lost-languages-library", "universal-teacher", "chinguetti-manuscripts"],
    isUnusual: true,
  },

  // ROOM 02 — HEALTH & MEDICINE
  {
    id: "art-genome",
    slug: "accessible-genome-sequencing",
    name: {
      fr: "Séquençage génomique accessible",
      en: "Accessible Genome Sequencing",
    },
    year: 2014,
    category: "health",
    categoryLabel: { fr: "Santé", en: "Health" },
    type: "historical",
    origin: "team",
    exhibitionSlug: "health-medicine",
    imageId: "ART-GENOME",
    subtitle: {
      fr: "Passer de milliards d’euros à moins de 1 000 dollars par génome",
      en: "From billion-dollar projects to under $1,000 per genome",
    },
    shortDescription: {
      fr: "Vers 2014, le coût du séquençage complet d’un génome humain franchit à la baisse le seuil symbolique des 1 000 dollars.",
      en: "Around 2014, the cost of sequencing a full human genome crossed below the $1,000 threshold.",
    },
    context: {
      fr: "Le premier séquençage du génome humain (2003) avait nécessité plus d’une décennie et des milliards de dollars.",
      en: "The first Human Genome Project (2003) required over a decade and billions of dollars.",
    },
    problem: {
      fr: "Le coût prohibitif empêchait d’utiliser l’analyse génétique dans le diagnostic clinique courant.",
      en: "Prohibitive sequencing costs kept genomic insights out of everyday clinical diagnostics.",
    },
    innovation: {
      fr: "Séquençage massivement parallèle à haut débit permettant de lire des milliards de fragments d’ADN simultanément.",
      en: "Massively parallel high-throughput sequencing reading billions of DNA fragments simultaneously.",
    },
    impact: {
      fr: "Détection précoce des maladies rares, oncologie de précision et suivi épidémiologique mondial.",
      en: "Earlier detection of rare diseases, precision oncology, and global pathogen surveillance.",
    },
    relatedSlugs: ["mrna-vaccines", "crispr-therapies", "smart-doctor"],
  },
  {
    id: "art-mrna",
    slug: "mrna-vaccines",
    name: {
      fr: "Vaccins à ARN messager",
      en: "mRNA Vaccines",
    },
    year: 2020,
    category: "health",
    categoryLabel: { fr: "Santé", en: "Health" },
    type: "historical",
    origin: "visionary",
    exhibitionSlug: "health-medicine",
    imageId: "ART-MRNA",
    subtitle: {
      fr: "Une nouvelle plateforme biologique née de décennies de recherche",
      en: "A new biological platform built on decades of research",
    },
    shortDescription: {
      fr: "En 2020, les premiers vaccins à ARN messager approuvés démontrent leur efficacité face à une pandémie mondiale.",
      en: "In 2020, the first approved mRNA vaccines demonstrated rapid efficacy against a global pandemic.",
    },
    context: {
      fr: "Des travaux fondamentaux menés dès les années 1990–2000 (notamment sur l’ARN modifié et les nanoparticules lipidiques) ont préparé cette percée.",
      en: "Foundational breakthroughs in modified nucleosides and lipid nanoparticles across the 1990s–2000s paved the way.",
    },
    problem: {
      fr: "Les méthodes vaccinales classiques demandaient souvent plusieurs années de développement et de culture cellulaire.",
      en: "Conventional vaccine development often required years of biological culture and testing.",
    },
    innovation: {
      fr: "Transmettre directement aux cellules une instruction temporaire d’ARNm protégée par une enveloppe lipidique.",
      en: "Delivering a temporary genetic instruction via lipid-encapsulated mRNA directly to cells.",
    },
    impact: {
      fr: "Des millions de vies sauvées et l’ouverture de pistes thérapeutiques contre d’autres infections et certains cancers.",
      en: "Millions of lives saved and new therapeutic research opened for infectious diseases and oncology.",
    },
    relatedSlugs: ["accessible-genome-sequencing", "crispr-therapies", "smart-doctor"],
  },
  {
    id: "art-crispr",
    slug: "crispr-therapies",
    name: {
      fr: "Premières thérapies CRISPR approuvées",
      en: "First Approved CRISPR Therapies",
    },
    year: 2023,
    category: "health",
    categoryLabel: { fr: "Santé", en: "Health" },
    type: "historical",
    origin: "visionary",
    exhibitionSlug: "health-medicine",
    imageId: "ART-CRISPR",
    subtitle: {
      fr: "Éditer avec précision l’ADN pour traiter la drépanocytose",
      en: "Precision gene editing to treat sickle cell disease",
    },
    shortDescription: {
      fr: "Fin 2023, les autorités sanitaires approuvent la première thérapie génique utilisant les ciseaux moléculaires CRISPR-Cas9.",
      en: "In late 2023, regulators approved the first gene therapy built on CRISPR-Cas9 molecular editing.",
    },
    context: {
      fr: "Découvert en 2012 comme outil programmable d’édition génétique, CRISPR est passé du laboratoire au chevet du patient.",
      en: "Pioneered in 2012 as a programmable gene-editing tool, CRISPR transitioned from lab bench to bedside.",
    },
    problem: {
      fr: "Les maladies génétiques du sang comme la drépanocytose et la bêta-thalassémie causaient de lourdes souffrances à vie.",
      en: "Inherited blood disorders such as sickle cell disease caused lifelong pain and organ damage.",
    },
    innovation: {
      fr: "Correction ciblée des cellules souches du patient afin de réactiver la production d’hémoglobine saine.",
      en: "Targeted editing of patient stem cells to reactivate healthy fetal hemoglobin production.",
    },
    impact: {
      fr: "Un espoir concret de guérison durable pour des maladies héréditaires jusque-là incurables.",
      en: "Durable functional relief for inherited conditions long considered incurable.",
    },
    relatedSlugs: ["mrna-vaccines", "accessible-genome-sequencing", "smart-doctor"],
  },
  {
    id: "art-smart-doctor",
    slug: "smart-doctor",
    name: {
      fr: "Médecin intelligent",
      en: "Smart Preventive Pod",
    },
    year: 2038,
    category: "health",
    categoryLabel: { fr: "Santé", en: "Health" },
    type: "fictional",
    origin: "team",
    exhibitionSlug: "health-medicine",
    imageId: "ART-SMART-DOCTOR",
    subtitle: {
      fr: "Diagnostic préventif non invasif accessible dans chaque village",
      en: "Non-invasive preventive diagnostics accessible in every village",
    },
    shortDescription: {
      fr: "Station médicale imaginée réalisant un bilan complet sans prise de sang et connectée aux équipes soignantes.",
      en: "Imagined clinical pod performing non-invasive checkups connected directly to regional medical teams.",
    },
    context: {
      fr: "Les déserts médicaux privent encore des millions de citoyens d’un suivi préventif régulier.",
      en: "Medical deserts still deprive millions of citizens of regular preventive screenings.",
    },
    problem: {
      fr: "Détecter tôt les troubles cardiovasculaires, infectieux ou métaboliques loin des grands hôpitaux.",
      en: "Detecting cardiovascular, infectious, and metabolic risks early far from major hospitals.",
    },
    innovation: {
      fr: "Capteurs optiques et acoustiques couplés à une aide au triage validée par des médecins humains.",
      en: "Optical and acoustic biosensors paired with clinician-supervised diagnostic triage.",
    },
    impact: {
      fr: "Démocratise la prévention médicale sans jamais remplacer l’écoute du soignant.",
      en: "Democratizes preventive screening while keeping human clinicians at the center of care.",
    },
    relatedSlugs: ["accessible-genome-sequencing", "mrna-vaccines", "assistive-robots"],
  },

  // ROOM 03 — SPACE EXPLORATION
  {
    id: "art-reusable-rockets",
    slug: "reusable-orbital-rockets",
    name: {
      fr: "Lanceurs orbitaux réutilisables",
      en: "Reusable Orbital Rockets",
    },
    year: 2015,
    category: "space",
    categoryLabel: { fr: "Espace", en: "Space" },
    type: "historical",
    origin: "team",
    exhibitionSlug: "space-exploration",
    imageId: "ART-ROCKETS",
    subtitle: {
      fr: "Le premier retour contrôlé d’un propulseur orbital sur Terre",
      en: "First controlled return of an orbital-class rocket booster",
    },
    shortDescription: {
      fr: "En décembre 2015, un premier étage de fusée orbitale revient se poser verticalement, ouvrant l’ère de la réutilisation.",
      en: "In December 2015, an orbital-class first-stage booster landed vertically, ushering in reusable launch systems.",
    },
    context: {
      fr: "Pendant plus d’un demi-siècle, les fusées orbitales étaient détruites dans l’océan ou l’atmosphère après un seul vol.",
      en: "For over half a century, orbital rockets were discarded into the ocean after a single launch.",
    },
    problem: {
      fr: "Le coût du transport spatial freinait les missions scientifiques, climatiques et l’observation de la Terre.",
      en: "High launch costs constrained scientific satellites, climate monitoring, and deep-space missions.",
    },
    innovation: {
      fr: "Allumage rétropropulsif supersonique et guidage autonome de précision pour un atterrissage vertical.",
      en: "Supersonic retropropulsion and autonomous precision guidance for vertical recovery.",
    },
    impact: {
      fr: "Réduction majeure du coût d’accès à l’orbite pour la science, la météo et l’observation environnementale.",
      en: "Dramatically lowered the cost of reaching orbit for science, weather, and Earth observation.",
    },
    relatedSlugs: ["jwst-telescope", "lunar-gateway", "mars-home"],
  },
  {
    id: "art-jwst",
    slug: "jwst-telescope",
    name: {
      fr: "Télescope spatial James-Webb",
      en: "James Webb Space Telescope",
    },
    year: 2021,
    category: "space",
    categoryLabel: { fr: "Espace", en: "Space" },
    type: "historical",
    origin: "collective",
    exhibitionSlug: "space-exploration",
    imageId: "ART-JWST",
    subtitle: {
      fr: "Observer les premières galaxies et les atmosphères d’exoplanètes",
      en: "Observing the earliest galaxies and exoplanet atmospheres",
    },
    shortDescription: {
      fr: "Lancé fin 2021, ce télescope infrarouge international à miroir segmenté doré révèle l’univers primordial.",
      en: "Launched in late 2021, this international infrared observatory with a gold-coated segmented mirror reveals the early universe.",
    },
    context: {
      fr: "Fruit d’une collaboration entre la NASA, l’ESA et l’ASC mobilisant des milliers de scientifiques et d’ingénieurs.",
      en: "Built through a decades-long partnership between NASA, ESA, and CSA uniting thousands of engineers and astronomers.",
    },
    problem: {
      fr: "La lumière des galaxies les plus lointaines est décalée vers l’infrarouge et bloquée par l’atmosphère terrestre.",
      en: "Light from the most distant galaxies is redshifted into the infrared and absorbed by Earth’s atmosphere.",
    },
    innovation: {
      fr: "Un miroir déployable de 6,5 mètres protégé par un pare-soleil à cinq couches au point de Lagrange L2.",
      en: "A 6.5-meter unfolding mirror shielded by a five-layer sunshield orbiting at Lagrange point L2.",
    },
    impact: {
      fr: "Bouleverse notre compréhension de la formation des étoiles, des galaxies et des mondes habitables.",
      en: "Reshapes our understanding of star birth, early galaxies, and exoplanet chemistry.",
    },
    relatedSlugs: ["reusable-orbital-rockets", "lunar-gateway", "mars-home"],
  },
  {
    id: "art-lunar-gateway",
    slug: "lunar-gateway",
    name: {
      fr: "Base scientifique lunaire",
      en: "Lunar Science Outpost",
    },
    year: 2029,
    category: "space",
    categoryLabel: { fr: "Espace", en: "Space" },
    type: "fictional",
    origin: "collective",
    exhibitionSlug: "space-exploration",
    imageId: "ART-GATEWAY",
    subtitle: {
      fr: "Observatoire coopératif au pôle Sud lunaire",
      en: "Cooperative observatory at the lunar south pole",
    },
    shortDescription: {
      fr: "Station lunaire imaginée dédiée à l’astronomie radio sur la face cachée et à la vie en circuit fermé.",
      en: "Imagined lunar research station dedicated to far-side radio astronomy and closed-loop life support.",
    },
    context: {
      fr: "Les programmes internationaux d’exploration visent un retour durable sur la Lune dans les années 2020–2030.",
      en: "International exploration programs aim to establish a sustainable human presence around the Moon.",
    },
    problem: {
      fr: "Survivre aux nuits lunaires de 14 jours tout en recyclant intégralement l’eau et l’oxygène.",
      en: "Surviving 14-day lunar nights while recycling nearly 100% of water and breathable air.",
    },
    innovation: {
      fr: "Dômes en régolithe imprimés sur place et bioréacteurs à micro-algues fournissant oxygène et nutriments.",
      en: "In-situ sintered regolith domes and microalgae bioreactors regenerating oxygen and nutrients.",
    },
    impact: {
      fr: "Les technologies de recyclage extrême créées pour la Lune profitent directement aux zones arides sur Terre.",
      en: "Closed-loop recycling breakthroughs developed for the Moon directly benefit arid regions on Earth.",
    },
    relatedSlugs: ["mars-home", "jwst-telescope", "aquafuture"],
  },
  {
    id: "art-mars-home",
    slug: "mars-home",
    name: {
      fr: "Mars Home",
      en: "Mars Home",
    },
    year: 2035,
    category: "space",
    categoryLabel: { fr: "Espace", en: "Space" },
    type: "fictional",
    origin: "team",
    exhibitionSlug: "space-exploration",
    imageId: "ART-MARS-HOME",
    subtitle: {
      fr: "Habitat modulaire autosuffisant pour équipages scientifiques",
      en: "Self-sustaining modular habitat for scientific crews",
    },
    shortDescription: {
      fr: "Concept fictif d’architecture planétaire combinant protection contre les radiations et serres pressurisées.",
      en: "Imagined planetary architecture combining radiation shielding with pressurized botanical greenhouses.",
    },
    context: {
      fr: "Un voyage vers Mars impose une autonomie totale pendant plus de deux ans loin de tout ravitaillement.",
      en: "A mission to Mars requires complete self-sufficiency for over two years far from resupply.",
    },
    problem: {
      fr: "Protéger les chercheurs du rayonnement cosmique, des tempêtes de poussière et de l’isolement.",
      en: "Protecting researchers from cosmic radiation, dust storms, and psychological isolation.",
    },
    innovation: {
      fr: "Modules gonflables doublés de glace d’eau locale et jardins lumineux régulant l’air et le bien-être.",
      en: "Inflatable modules lined with local water-ice shielding and sunlit hydroponic domes.",
    },
    impact: {
      fr: "Inspire une architecture terrestre résiliente et sobre en ressources.",
      en: "Inspires ultra-efficient, resource-conscious architecture back on Earth.",
    },
    relatedSlugs: ["lunar-gateway", "aquafuture", "floating-garden"],
  },

  // ROOM 04 — ENVIRONMENT & CLIMATE
  {
    id: "art-solar-cooker",
    slug: "solar-cooker",
    name: {
      fr: "Cuisinière solaire",
      en: "Parabolic Solar Cooker",
    },
    year: 2010,
    category: "environment",
    categoryLabel: { fr: "Environnement", en: "Environment" },
    type: "historical",
    origin: "inventor",
    exhibitionSlug: "environment-climate",
    imageId: "ART-SOLAR-COOKER",
    subtitle: {
      fr: "Cuire sans bois ni gaz, avec le soleil",
      en: "Cooking cleanly with sunlight, without wood or gas",
    },
    shortDescription: {
      fr: "Solution low-tech éprouvée qui concentre les rayons du soleil pour cuisiner et stériliser l’eau sans déforestation.",
      en: "Proven low-tech reflector concentrating sunlight to cook food and pasteurize water without deforestation.",
    },
    context: {
      fr: "Dans de nombreuses régions ensoleillées, la cuisson au feu de bois pèse sur la santé respiratoire et les forêts.",
      en: "In many sunny regions, firewood cooking burdens respiratory health and accelerates desertification.",
    },
    problem: {
      fr: "Réduire les fumées domestiques toxiques et la coupe du bois sans nécessiter de réseau électrique.",
      en: "Eliminating toxic indoor smoke and wood harvesting without requiring grid electricity.",
    },
    innovation: {
      fr: "Un miroir parabolique simple et réparable localement qui porte l’eau à ébullition en quelques minutes.",
      en: "A simple, locally repairable parabolic reflector bringing water to a boil within minutes.",
    },
    impact: {
      fr: "Protège la santé des familles, préserve les arbres du Sahel et allège le budget énergétique.",
      en: "Protects family health, preserves Sahelian trees, and reduces household fuel costs.",
    },
    relatedSlugs: ["solar-rise", "great-green-wall", "aquafuture"],
    isUnusual: true,
  },
  {
    id: "art-solar-rise",
    slug: "solar-rise",
    name: {
      fr: "Essor du solaire",
      en: "Rise of Solar Power",
    },
    year: 2015,
    category: "environment",
    categoryLabel: { fr: "Environnement", en: "Environment" },
    type: "historical",
    origin: "collective",
    exhibitionSlug: "environment-climate",
    imageId: "ART-SOLAR-RISE",
    subtitle: {
      fr: "L’électricité photovoltaïque devient la plus compétitive de l’histoire",
      en: "Photovoltaic electricity becomes the lowest-cost power in history",
    },
    shortDescription: {
      fr: "À partir de 2015, l’effondrement des coûts du photovoltaïque déclenche un déploiement mondial sans précédent.",
      en: "From 2015 onward, plummeting photovoltaic costs sparked an unprecedented global clean-energy rollout.",
    },
    context: {
      fr: "L’Accord de Paris (2015) et l’industrialisation des panneaux solaires ont transformé le paysage énergétique.",
      en: "The 2015 Paris Agreement and global solar manufacturing scale reshaped energy economics.",
    },
    problem: {
      fr: "Remplacer les centrales fossiles polluantes par une source d’électricité propre et abordable.",
      en: "Replacing carbon-intensive fossil generation with clean, affordable electricity.",
    },
    innovation: {
      fr: "Cellules silicium à haut rendement, onduleurs intelligents et stockage par batteries à grande échelle.",
      en: "High-efficiency silicon cells, smart grid inverters, and utility-scale battery storage.",
    },
    impact: {
      fr: "Le solaire est devenu la source d’électricité à la croissance la plus rapide au monde, y compris en zones isolées.",
      en: "Solar became the fastest-growing electricity source globally, empowering both grids and remote villages.",
    },
    relatedSlugs: ["solar-cooker", "solar-desalination", "aquafuture"],
  },
  {
    id: "art-smart-recycling",
    slug: "smart-recycling",
    name: {
      fr: "Recyclage intelligent",
      en: "Smart Optical Recycling",
    },
    year: 2024,
    category: "environment",
    categoryLabel: { fr: "Environnement", en: "Environment" },
    type: "historical",
    origin: "inventor",
    exhibitionSlug: "environment-climate",
    imageId: "ART-SMART-RECYCLING",
    subtitle: {
      fr: "Vision artificielle et tri optique de haute précision",
      en: "Computer vision and high-precision optical material sorting",
    },
    shortDescription: {
      fr: "Des centres de tri équipés de capteurs hyperspectraux identifient et séparent automatiquement plastiques, métaux et fibres.",
      en: "Sorting facilities using hyperspectral sensors automatically identify and separate plastics, metals, and fibers.",
    },
    context: {
      fr: "Le mélange des emballages rendait le tri manuel lent et limitait la qualité des matières recyclées.",
      en: "Mixed packaging streams slowed manual sorting and degraded recycled material purity.",
    },
    problem: {
      fr: "Trier avec exactitude des matériaux visuellement similaires mais chimiquement incompatibles.",
      en: "Accurately separating materials that look identical yet require distinct recycling loops.",
    },
    innovation: {
      fr: "Caméras proche-infrarouge et bras robotisés capables de trier des milliers d’objets par heure.",
      en: "Near-infrared cameras paired with robotic actuators sorting thousands of items per hour.",
    },
    impact: {
      fr: "Augmente fortement les taux de valorisation et réduit l’extraction de ressources vierges.",
      en: "Significantly raises recovery purity and reduces reliance on virgin raw materials.",
    },
    relatedSlugs: ["solar-rise", "green-city", "aquafuture"],
  },
  {
    id: "art-solar-desalination",
    slug: "solar-desalination",
    name: {
      fr: "Dessalement solaire",
      en: "Solar Desalination",
    },
    year: 2030,
    category: "environment",
    categoryLabel: { fr: "Environnement", en: "Environment" },
    type: "fictional",
    origin: "team",
    exhibitionSlug: "environment-climate",
    imageId: "ART-DESALINATION",
    subtitle: {
      fr: "Eau potable depuis la mer, zéro saumure rejetée",
      en: "Drinking water from the ocean with zero brine discharge",
    },
    shortDescription: {
      fr: "Installation côtière imaginée produisant de l’eau douce grâce au solaire thermique tout en valorisant les minéraux marins.",
      en: "Imagined coastal facility turning seawater into drinking water via solar thermal power while recovering minerals.",
    },
    context: {
      fr: "Les littoraux désertiques comme la côte atlantique saharienne disposent à la fois d’un fort ensoleillement et de l’océan.",
      en: "Desert coastlines such as the Saharan Atlantic shore combine abundant sunshine with ocean proximity.",
    },
    problem: {
      fr: "Le dessalement classique consomme énormément d’énergie fossile et rejette une saumure nocive pour les écosystèmes marins.",
      en: "Conventional desalination consumes heavy fossil energy and discharges concentrated brine into coastal waters.",
    },
    innovation: {
      fr: "Membranes solaires en circuit fermé récupérant le sel et les minéraux sans aucun rejet toxique en mer.",
      en: "Closed-loop solar membranes harvesting sea minerals cleanly without toxic marine discharge.",
    },
    impact: {
      fr: "Approvisionne durablement les villes côtières et l’agriculture littorale.",
      en: "Provides clean water security for coastal cities and arid shore communities.",
    },
    relatedSlugs: ["aquafuture", "green-city", "solar-rise"],
    isMauritania: true,
  },
  {
    id: "art-green-city",
    slug: "green-city",
    name: {
      fr: "Ville solaire (Green City)",
      en: "Solar Green City",
    },
    year: 2040,
    category: "environment",
    categoryLabel: { fr: "Environnement", en: "Environment" },
    type: "fictional",
    origin: "collective",
    exhibitionSlug: "environment-climate",
    imageId: "ART-GREEN-CITY",
    subtitle: {
      fr: "Une cité bioclimatique alimentée par le soleil",
      en: "A bioclimatic city powered entirely by solar energy",
    },
    shortDescription: {
      fr: "Modèle urbain fictif alliant matériaux en terre crue rafraîchissants, ombrières solaires et îlots végétalisés.",
      en: "Imagined urban model uniting passive earthen cooling, solar canopies, and shaded green corridors.",
    },
    context: {
      fr: "L’urbanisation rapide en climat chaud exige de repenser la ville sans climatisation énergivore.",
      en: "Rapid urbanization in hot climates requires rethinking cities beyond energy-heavy air conditioning.",
    },
    problem: {
      fr: "Réduire les îlots de chaleur urbains tout en produisant localement l’énergie nécessaire aux habitants.",
      en: "Eliminating urban heat islands while generating local clean power for residents.",
    },
    innovation: {
      fr: "Ventilation naturelle inspirée des architectures sahariennes, façades photovoltaïques et réseaux d’eau recyclée.",
      en: "Passive Saharan-inspired ventilation, photovoltaic facades, and closed-loop water networks.",
    },
    impact: {
      fr: "Des quartiers vivables, silencieux et autonomes face aux vagues de chaleur.",
      en: "Livable, quiet, self-reliant neighborhoods resilient to extreme heatwaves.",
    },
    relatedSlugs: ["solar-lamp-tree", "aquafuture", "solar-desalination"],
    isMauritania: true,
  },
  {
    id: "art-solar-lamp-tree",
    slug: "solar-lamp-tree",
    name: {
      fr: "Arbre-lampadaire à énergie",
      en: "Energy-Producing Streetlight Tree",
    },
    year: 2041,
    category: "environment",
    categoryLabel: { fr: "Environnement", en: "Environment" },
    type: "fictional",
    origin: "inventor",
    exhibitionSlug: "environment-climate",
    imageId: "ART-SOLAR-TREE",
    subtitle: {
      fr: "Un mobilier urbain qui produit de l’énergie et offre de l’ombre",
      en: "Urban street furniture generating energy while offering shade",
    },
    shortDescription: {
      fr: "Sculpture urbaine imaginée dont les feuilles photovoltaïques captent le soleil le jour et éclairent les places la nuit.",
      en: "Imagined urban canopy whose photovoltaic leaves harvest sunlight by day and illuminate plazas by night.",
    },
    context: {
      fr: "Les espaces publics ont besoin d’ombre, d’éclairage nocturne sûr et de points de recharge accessibles.",
      en: "Public squares need daytime shade, safe night lighting, and accessible community charging.",
    },
    problem: {
      fr: "Remplacer les lampadaires énergivores par des structures multifonctions intégrées au paysage.",
      en: "Replacing grid-dependent streetlights with multi-purpose structures that enrich public space.",
    },
    innovation: {
      fr: "Canopée légère à cellules organiques semi-transparentes et batterie intégrée dans le tronc minéral.",
      en: "Lightweight canopy of semi-transparent organic solar leaves with storage integrated inside the column.",
    },
    impact: {
      fr: "Transforme chaque place de village ou de ville en micro-centrale accueillante.",
      en: "Turns every village square or city avenue into a welcoming micro-power station.",
    },
    relatedSlugs: ["green-city", "aquafuture", "solar-rise"],
    isUnusual: true,
  },
  {
    id: "art-aquafuture",
    slug: "aquafuture",
    name: {
      fr: "AquaFuture",
      en: "AquaFuture",
    },
    year: 2042,
    category: "environment",
    categoryLabel: { fr: "Environnement", en: "Environment" },
    type: "fictional",
    origin: "inventor",
    exhibitionSlug: "environment-climate",
    imageId: "ART-AQUA",
    subtitle: {
      fr: "Extracteur d’eau potable depuis l’air du désert",
      en: "Drinking water extractor from desert air",
    },
    shortDescription: {
      fr: "Une machine fictive qui extrait l’humidité de l’air désertique et la purifie en eau potable grâce à l’énergie solaire.",
      en: "A fictional machine that extracts moisture from desert air and purifies it into drinking water using solar energy.",
    },
    context: {
      fr: "Les zones arides manquent d’eau douce, alors même que l’atmosphère contient en permanence de la vapeur d’eau.",
      en: "Arid regions lack fresh water, even though the atmosphere continuously holds invisible water vapor.",
    },
    problem: {
      fr: "Pénurie d’eau potable dans les régions désertiques éloignées des fleuves et des nappes phréatiques.",
      en: "Acute drinking water scarcity in desert regions far from rivers or accessible aquifers.",
    },
    innovation: {
      fr: "Un appareil solaire à matériaux hygroscopiques qui condense l’humidité de l’air la nuit puis la purifie et la minéralise.",
      en: "A solar-powered hygroscopic harvester that condenses airborne humidity overnight, then purifies and remineralizes it.",
    },
    impact: {
      fr: "Une source d’eau potable autonome et supplémentaire pour les communautés des zones sèches.",
      en: "An autonomous, supplemental source of safe drinking water for communities in drylands.",
    },
    relatedSlugs: ["solar-rise", "solar-desalination", "green-city"],
  },

  // ROOM 05 — AGRICULTURE & FOOD
  {
    id: "art-precision-drip",
    slug: "solar-micro-irrigation",
    name: {
      fr: "Micro-irrigation solaire",
      en: "Solar Micro-Irrigation",
    },
    year: 2012,
    category: "agriculture",
    categoryLabel: { fr: "Agriculture", en: "Agriculture" },
    type: "historical",
    origin: "inventor",
    exhibitionSlug: "agriculture-food",
    imageId: "ART-MICRO-IRRIGATION",
    subtitle: {
      fr: "Apporter chaque goutte directement aux racines grâce au pompage solaire",
      en: "Delivering every drop directly to roots with solar pumping",
    },
    shortDescription: {
      fr: "L’association du goutte-à-goutte et des pompes solaires a transformé le maraîchage des zones semi-arides.",
      en: "Combining drip irrigation with solar water pumps transformed small-scale farming across semi-arid regions.",
    },
    context: {
      fr: "L’irrigation par submersion entraînait d’importantes pertes par évaporation et dépendait de pompes diesel coûteuses.",
      en: "Flood irrigation wasted vast amounts of water to evaporation and relied on expensive diesel pumps.",
    },
    problem: {
      fr: "Produire davantage de cultures nutritives avec une ressource en eau limitée et sans carburant fossile.",
      en: "Growing nutritious crops with scarce water and without costly fossil fuel.",
    },
    innovation: {
      fr: "Pompage photovoltaïque autonome couplé à des tuyaux goutte-à-goutte à faible pression.",
      en: "Autonomous photovoltaic pumping paired with low-pressure root-zone drip lines.",
    },
    impact: {
      fr: "Économie d’eau majeure et hausse des revenus des exploitations familiales.",
      en: "Substantial water savings and stronger resilience for family farms.",
    },
    relatedSlugs: ["desert-agriculture", "floating-garden", "solar-cooker"],
  },
  {
    id: "art-desert-agriculture",
    slug: "desert-agriculture",
    name: {
      fr: "Agriculture intelligente du désert",
      en: "Smart Desert Agriculture",
    },
    year: 2036,
    category: "agriculture",
    categoryLabel: { fr: "Agriculture", en: "Agriculture" },
    type: "fictional",
    origin: "collective",
    exhibitionSlug: "agriculture-food",
    imageId: "ART-DESERT-AGRI",
    subtitle: {
      fr: "Cultiver avec très peu d’eau sous ombrières biosourcées",
      en: "Cultivating with minimal water beneath bio-shaded canopies",
    },
    shortDescription: {
      fr: "Système agricole imaginé combinant capteurs d’humidité racinaire, hydrogels naturels et ombrage solaire.",
      en: "Imagined farming system pairing root-moisture sensors, natural hydrogels, and solar shading.",
    },
    context: {
      fr: "Au Sahel et au Sahara, les températures extrêmes stressent les cultures maraîchères et céréalières.",
      en: "Across the Sahel and Sahara, extreme heat stresses staple and vegetable crops.",
    },
    problem: {
      fr: "Maintenir des rendements alimentaires stables malgré la sécheresse et l’évaporation.",
      en: "Maintaining stable food yields despite prolonged drought and high evaporation.",
    },
    innovation: {
      fr: "Sols enrichis en biochar et micro-serres régulant l’évapotranspiration par récupération de rosée.",
      en: "Biochar-enriched soils and dew-capturing micro-greenhouses cutting water loss by 80%.",
    },
    impact: {
      fr: "Renforce la souveraineté alimentaire locale des oasis et villages sahéliens.",
      en: "Strengthens local food sovereignty across oases and Sahelian villages.",
    },
    relatedSlugs: ["floating-garden", "aquafuture", "solar-micro-irrigation"],
    isMauritania: true,
  },
  {
    id: "art-floating-garden",
    slug: "floating-garden",
    name: {
      fr: "Jardin flottant",
      en: "Floating Hydroponic Garden",
    },
    year: 2039,
    category: "agriculture",
    categoryLabel: { fr: "Agriculture", en: "Agriculture" },
    type: "fictional",
    origin: "inventor",
    exhibitionSlug: "agriculture-food",
    imageId: "ART-FLOATING-GARDEN",
    subtitle: {
      fr: "Cultiver sur l’eau là où la terre manque",
      en: "Growing food on water where arable land is scarce",
    },
    shortDescription: {
      fr: "Îlot agricole modulaire imaginé qui dessale l’eau par énergie solaire et cultive des légumes frais en circuit fermé.",
      en: "Imagined modular agricultural raft using solar desalination to grow fresh produce in closed-loop beds.",
    },
    context: {
      fr: "La montée des eaux et la pression foncière réduisent les terres arables côtières et deltaïques.",
      en: "Sea-level rise and urban pressure shrink fertile coastal and deltaic farmland.",
    },
    problem: {
      fr: "Produire des aliments frais près des métropoles côtières sans défricher de nouvelles forêts.",
      en: "Producing fresh food near coastal cities without clearing forests.",
    },
    innovation: {
      fr: "Plateformes hexagonales stabilisées associant aquaponie et serres solaires passives.",
      en: "Wave-stabilized hexagonal rafts combining aquaponics with passive solar greenhouses.",
    },
    impact: {
      fr: "Offre une production alimentaire locale résiliente aux inondations.",
      en: "Delivers flood-resilient local nutrition directly beside coastal communities.",
    },
    relatedSlugs: ["desert-agriculture", "solar-desalination", "solar-micro-irrigation"],
    isUnusual: true,
  },

  // ROOM 06 — HUMAN ACHIEVEMENTS & SPECIAL MAURITANIA ROOM
  {
    id: "art-great-green-wall",
    slug: "great-green-wall",
    name: {
      fr: "Grande Muraille Verte",
      en: "Great Green Wall",
    },
    year: 2007,
    category: "humanity",
    categoryLabel: { fr: "Réussites humaines", en: "Human Achievements" },
    type: "historical",
    origin: "collective",
    exhibitionSlug: "human-achievements",
    imageId: "ART-GREAT-GREEN-WALL",
    subtitle: {
      fr: "Initiative panafricaine de lutte contre la désertification au Sahel",
      en: "Pan-African initiative restoring degraded landscapes across the Sahel",
    },
    shortDescription: {
      fr: "Lancée en 2007 par l’Union africaine, elle mobilise 11 pays du Sahel, dont la Mauritanie, pour restaurer 100 millions d’hectares.",
      en: "Launched in 2007 by the African Union, uniting Sahelian nations including Mauritania to restore degraded drylands.",
    },
    context: {
      fr: "Face à l’avancée du désert de Dakar à Djibouti, les États sahéliens ont conçu un corridor écologique et économique commun.",
      en: "Confronting desertification from Dakar to Djibouti, Sahelian nations launched a shared ecological corridor.",
    },
    problem: {
      fr: "Dégradation des sols, perte de biodiversité et insécurité alimentaire pour des millions d’habitants.",
      en: "Soil degradation, biodiversity loss, and rural livelihood insecurity across the Sahel.",
    },
    innovation: {
      fr: "Mosaïque de techniques locales (zaï, demi-lunes, régénération naturelle assistée) portées par les communautés.",
      en: "A mosaic of community-led agroforestry, water-harvesting half-moons, and assisted natural regeneration.",
    },
    impact: {
      fr: "Des millions d’hectares restaurés, des emplois ruraux créés et un symbole mondial de coopération écologique.",
      en: "Millions of hectares restored, rural jobs created, and an enduring symbol of ecological solidarity.",
    },
    relatedSlugs: ["chinguetti-manuscripts", "desert-agriculture", "solar-cooker"],
    isMauritania: true,
  },
  {
    id: "art-chinguetti-manuscripts",
    slug: "chinguetti-manuscripts",
    name: {
      fr: "Manuscrits de Chinguetti numérisés",
      en: "Digitized Chinguetti Manuscripts",
    },
    year: 2018,
    yearDisplay: { fr: "2010–2020s", en: "2010s–2020s" },
    category: "humanity",
    categoryLabel: { fr: "Réussites humaines", en: "Human Achievements" },
    type: "historical",
    origin: "collective",
    exhibitionSlug: "human-achievements",
    imageId: "ART-CHINGUETTI",
    subtitle: {
      fr: "Le patrimoine écrit sauvegardé pour tous",
      en: "Ancient written heritage preserved and shared with the world",
    },
    shortDescription: {
      fr: "Les bibliothèques familiales de Chinguetti, Ouadane et Oualata en Mauritanie numérisent des milliers de manuscrits médiévaux.",
      en: "Family libraries in Chinguetti, Ouadane, and Oualata in Mauritania digitize thousands of centuries-old manuscripts.",
    },
    context: {
      fr: "Cité caravanière et carrefour du savoir depuis le XIIe siècle, Chinguetti abrite des traités d’astronomie, de médecine, de droit et de poésie.",
      en: "A historic Saharan center of learning, Chinguetti preserves treatises on astronomy, medicine, law, and poetry.",
    },
    problem: {
      fr: "Le climat sec, le sable et le temps menaçaient ces feuillets fragiles conservés dans des coffres familiaux.",
      en: "Sand, heat, and aging threatened fragile paper folios safeguarded by guardian families.",
    },
    innovation: {
      fr: "Numérisation non invasive haute résolution et catalogage ouvert permettant l’accès aux chercheurs et au public.",
      en: "Non-invasive high-resolution digitization and open cataloging accessible to scholars worldwide.",
    },
    impact: {
      fr: "Préserve une mémoire scientifique et littéraire africaine et arabe inestimable pour les générations futures.",
      en: "Safeguards an irreplaceable African and Arabic scholarly legacy for future generations.",
    },
    relatedSlugs: ["great-green-wall", "lost-languages-library", "pocket-translator"],
    isUnusual: true,
    isMauritania: true,
  },
  {
    id: "art-lost-languages",
    slug: "lost-languages-library",
    name: {
      fr: "Bibliothèque des langues disparues",
      en: "Library of Vanished Languages",
    },
    year: 2037,
    category: "humanity",
    categoryLabel: { fr: "Réussites humaines", en: "Human Achievements" },
    type: "fictional",
    origin: "collective",
    exhibitionSlug: "human-achievements",
    imageId: "ART-LANGUAGES",
    subtitle: {
      fr: "Des langues oubliées enfin réapprises",
      en: "Endangered and forgotten languages preserved and relearned",
    },
    shortDescription: {
      fr: "Archive sonore et interactive imaginée permettant d’écouter, d’enseigner et de faire revivre les langues menacées.",
      en: "Imagined interactive sonic archive enabling communities to hear, teach, and revitalize endangered languages.",
    },
    context: {
      fr: "Chaque langue disparue emporte avec elle une vision unique du monde, des plantes, du climat et de la poésie.",
      en: "Every lost language carries irreplaceable ecological knowledge, oral history, and poetry.",
    },
    problem: {
      fr: "Des centaines de langues orales risquaient de disparaître faute d’enregistrements structurés et d’outils d’apprentissage.",
      en: "Hundreds of oral languages faced extinction without structured recordings or community learning tools.",
    },
    innovation: {
      fr: "Collecte communautaire respectueuse des droits culturels, associée à des parcours d’apprentissage immersifs.",
      en: "Community-governed oral archives paired with immersive intergenerational learning pathways.",
    },
    impact: {
      fr: "Renforce la transmission culturelle entre anciens et jeunes partout dans le monde.",
      en: "Strengthens cultural transmission between elders and youth across continents.",
    },
    relatedSlugs: ["chinguetti-manuscripts", "pocket-translator", "universal-teacher"],
    isUnusual: true,
  },
  // ADDITIONS — origins of human achievements (2026 brief)
  {
    id: "art-plastic-eating-bacteria",
    slug: "plastic-eating-bacteria",
    name: {
      fr: "Bactérie mangeuse de plastique",
      en: "Plastic-Eating Bacterium",
    },
    year: 2016,
    category: "environment",
    categoryLabel: { fr: "Environnement", en: "Environment" },
    type: "historical",
    origin: "serendipity",
    exhibitionSlug: "environment-climate",
    imageId: "ART-PETASE",
    subtitle: {
      fr: "Un hasard heureux trouvé près d’un centre de recyclage",
      en: "A happy accident found next to a recycling site",
    },
    shortDescription: {
      fr: "En 2016, une équipe japonaise décrit Ideonella sakaiensis, une bactérie capable de décomposer le PET des bouteilles.",
      en: "In 2016, a Japanese team described Ideonella sakaiensis, a bacterium able to break down the PET used in bottles.",
    },
    context: {
      fr: "En analysant des échantillons prélevés près d’un site de recyclage de bouteilles à Sakai (Japon), des chercheurs découvrent un micro-organisme qui se nourrit de plastique.",
      en: "While analysing samples collected near a bottle-recycling site in Sakai, Japan, researchers found a microorganism that feeds on plastic.",
    },
    problem: {
      fr: "Le PET met des siècles à se dégrader et s’accumule dans les sols comme dans les océans.",
      en: "PET takes centuries to degrade and accumulates in soils and oceans alike.",
    },
    innovation: {
      fr: "Deux enzymes, la PETase et la MHETase, découpent le plastique en ses briques de base. En 2018, en étudiant sa structure, une équipe britannique et américaine rend par hasard l’enzyme plus efficace.",
      en: "Two enzymes, PETase and MHETase, cut the plastic back into its building blocks. In 2018, while studying its structure, a British-American team accidentally made the enzyme more efficient.",
    },
    impact: {
      fr: "Ouvre la voie au recyclage enzymatique : des enzymes optimisées sont désormais testées à l’échelle industrielle.",
      en: "Opened the way to enzymatic recycling: optimised enzymes are now being tested at industrial scale.",
    },
    relatedSlugs: ["smart-recycling", "fog-catcher-bottle", "solar-rise"],
    isUnusual: true,
  },
  {
    id: "art-fog-catcher-bottle",
    slug: "fog-catcher-bottle",
    name: {
      fr: "Gourde attrape-brume",
      en: "Fog-Catcher Bottle",
    },
    year: 2031,
    category: "environment",
    categoryLabel: { fr: "Environnement", en: "Environment" },
    type: "fictional",
    origin: "inventor",
    exhibitionSlug: "environment-climate",
    imageId: "ART-LEPINE",
    subtitle: {
      fr: "L’invention de concours Lépine qui boit le brouillard",
      en: "The Lépine-contest invention that drinks the fog",
    },
    shortDescription: {
      fr: "Invention imaginée : une gourde à filet bio-inspiré qui condense la brume du matin en eau potable.",
      en: "Imagined invention: a bottle with a bio-inspired mesh that turns morning fog into drinking water.",
    },
    context: {
      fr: "Dans ce futur imaginé, une lycéenne présente au concours Lépine 2031 une gourde inspirée d’un scarabée du désert du Namib qui boit la brume sur son dos.",
      en: "In this imagined future, a high-school student presents a bottle at the 2031 Lépine contest, inspired by a Namib desert beetle that drinks fog off its back.",
    },
    problem: {
      fr: "Sur les côtes arides, la brume est abondante chaque matin alors que l’eau potable manque.",
      en: "On arid coastlines, fog is plentiful every morning while drinking water is scarce.",
    },
    innovation: {
      fr: "Un filet alternant zones hydrophiles et hydrophobes canalise les gouttelettes vers un filtre à charbon intégré, sans électricité.",
      en: "A mesh alternating water-loving and water-repelling zones channels droplets into a built-in charcoal filter, with no electricity.",
    },
    impact: {
      fr: "Un objet simple et réparable, diffusé en kit libre de droits dans les villages côtiers.",
      en: "A simple, repairable object shared as a royalty-free kit across coastal villages.",
    },
    relatedSlugs: ["aquafuture", "solar-desalination", "plastic-eating-bacteria"],
    isUnusual: true,
    isMauritania: true,
  },
  {
    id: "art-nuit-de-l-info",
    slug: "nuit-de-l-info",
    name: {
      fr: "La Nuit de l’Info",
      en: "La Nuit de l’Info",
    },
    year: 2007,
    category: "humanity",
    categoryLabel: { fr: "Réussites humaines", en: "Human Achievements" },
    type: "historical",
    origin: "collective",
    exhibitionSlug: "human-achievements",
    imageId: "ART-NUIT-INFO",
    subtitle: {
      fr: "Une nuit pour coder ensemble, du coucher au lever du soleil",
      en: "One night of coding together, from sunset to sunrise",
    },
    shortDescription: {
      fr: "Depuis 2007, des milliers d’étudiantes et d’étudiants relèvent chaque mois de décembre des défis informatiques pendant toute une nuit.",
      en: "Since 2007, thousands of students take on computing challenges through an entire night every December.",
    },
    context: {
      fr: "Née en France en 2007, la Nuit de l’Info réunit chaque année des équipes d’étudiants, des enseignants et des partenaires autour d’un sujet commun.",
      en: "Founded in France in 2007, La Nuit de l’Info brings together student teams, teachers and partners around a shared brief every year.",
    },
    problem: {
      fr: "Concevoir un projet numérique complet, en équipe et sous contrainte de temps, reste une expérience rare pendant les études.",
      en: "Building a complete digital project as a team, against the clock, remains a rare experience during studies.",
    },
    innovation: {
      fr: "Un sujet dévoilé au coucher du soleil, des défis proposés par des partenaires, et une livraison au lever du jour.",
      en: "A brief revealed at sunset, extra challenges offered by partners, and delivery at sunrise.",
    },
    impact: {
      fr: "Vingt éditions de créativité, de partage et de convivialité… et ce musée, conçu pendant la 20ème édition.",
      en: "Twenty editions of creativity, sharing and friendship… and this museum, built during the 20th edition.",
    },
    relatedSlugs: ["generative-ai", "universal-teacher", "chinguetti-manuscripts"],
  },
  {
    id: "art-fast-radio-bursts",
    slug: "fast-radio-bursts",
    name: {
      fr: "Sursauts radio rapides",
      en: "Fast Radio Bursts",
    },
    year: 2007,
    category: "space",
    categoryLabel: { fr: "Espace", en: "Space" },
    type: "historical",
    origin: "serendipity",
    exhibitionSlug: "space-exploration",
    imageId: "ART-FRB",
    subtitle: {
      fr: "Un signal oublié dans de vieilles archives",
      en: "A signal forgotten in old archives",
    },
    shortDescription: {
      fr: "En 2007, en fouillant des données de 2001 du radiotélescope de Parkes, un étudiant repère un flash radio de quelques millisecondes venu d’une autre galaxie.",
      en: "In 2007, while digging through 2001 data from the Parkes radio telescope, a student spotted a radio flash lasting a few milliseconds, coming from another galaxy.",
    },
    context: {
      fr: "L’astronome Duncan Lorimer confie à un étudiant, David Narkevic, la relecture d’anciennes observations à la recherche de pulsars. Il y trouve tout autre chose : le « sursaut de Lorimer ».",
      en: "Astronomer Duncan Lorimer asked a student, David Narkevic, to re-examine old observations in search of pulsars. He found something else entirely: the “Lorimer burst”.",
    },
    problem: {
      fr: "Une grande partie de la matière ordinaire de l’Univers restait introuvable : on savait qu’elle existait, sans réussir à la mesurer.",
      en: "Much of the Universe’s ordinary matter was missing: we knew it existed but could not measure it.",
    },
    innovation: {
      fr: "En traversant l’espace, chaque sursaut est légèrement « étiré » par la matière qu’il rencontre. Mesurer ce retard revient à peser ce qui se trouve entre les galaxies.",
      en: "As it crosses space, each burst is slightly “stretched” by the matter it meets. Measuring that delay amounts to weighing what lies between galaxies.",
    },
    impact: {
      fr: "Des milliers de sursauts détectés depuis ; en 2020, ils ont permis de retrouver la matière « manquante » de l’Univers. Une découverte née d’un coup d’œil dans les archives.",
      en: "Thousands of bursts detected since; in 2020 they helped locate the Universe’s “missing” matter. A discovery born from a glance at the archives.",
    },
    relatedSlugs: ["jwst-telescope", "plastic-eating-bacteria", "compact-fusion"],
    isUnusual: true,
  },
  {
    id: "art-compact-fusion",
    slug: "compact-fusion",
    name: {
      fr: "Étoile de poche",
      en: "Pocket Star",
    },
    year: 2044,
    category: "environment",
    categoryLabel: { fr: "Environnement", en: "Environment" },
    type: "fictional",
    origin: "visionary",
    exhibitionSlug: "environment-climate",
    imageId: "ART-FUSION",
    subtitle: {
      fr: "Le pari des savants un peu fous : allumer une étoile dans un conteneur",
      en: "The mad scientists’ bet: lighting a star inside a container",
    },
    shortDescription: {
      fr: "Projection imaginée : un réacteur à fusion de la taille d’un conteneur alimente un quartier entier sans CO₂ ni déchets à vie longue.",
      en: "Imagined projection: a container-sized fusion reactor powers a whole district with no CO₂ and no long-lived waste.",
    },
    context: {
      fr: "Point de départ réel : en décembre 2022, le laboratoire américain NIF obtient pour la première fois plus d’énergie de la fusion que les lasers n’en ont déposé dans la cible. Dans ce futur imaginé, une poignée de chercheurs jugés « un peu fous » miniaturise l’idée.",
      en: "Real starting point: in December 2022, the US NIF laboratory first got more energy out of fusion than its lasers delivered to the target. In this imagined future, a handful of researchers called “a bit mad” miniaturise the idea.",
    },
    problem: {
      fr: "Sortir des énergies fossiles exige une source propre qui fonctionne jour et nuit, même sans vent ni soleil.",
      en: "Leaving fossil fuels behind needs a clean source that runs day and night, even without wind or sun.",
    },
    innovation: {
      fr: "Des aimants supraconducteurs compacts confinent un plasma plus chaud que le cœur du Soleil ; l’hydrogène lourd vient de l’eau de mer.",
      en: "Compact superconducting magnets confine a plasma hotter than the Sun’s core; the heavy hydrogen comes from seawater.",
    },
    impact: {
      fr: "Des « étoiles de poche » installées près des usines de dessalement, pour l’eau et l’électricité des villes du désert.",
      en: "“Pocket stars” set beside desalination plants, supplying water and power to desert cities.",
    },
    relatedSlugs: ["solar-desalination", "green-city", "fast-radio-bursts"],
  },
  {
    id: "art-breathing-concrete",
    slug: "breathing-concrete",
    name: {
      fr: "Le béton qui respire",
      en: "Breathing Concrete",
    },
    year: 2046,
    category: "environment",
    categoryLabel: { fr: "Environnement", en: "Environment" },
    type: "fictional",
    origin: "serendipity",
    exhibitionSlug: "environment-climate",
    imageId: "ART-BREATHING-CONCRETE",
    subtitle: {
      fr: "Une colle ratée par un club de chimie… qui capte le CO₂",
      en: "A failed glue from a chemistry club… that captures CO₂",
    },
    shortDescription: {
      fr: "Invention imaginée : en 2046, une colle « ratée » par des lycéens s’avère capable d’absorber le CO₂ de l’air en durcissant. Le dernier objet du musée.",
      en: "Imagined invention: in 2046, a “failed” glue made by high-school students turns out to absorb CO₂ from the air as it hardens. The museum’s last exhibit.",
    },
    context: {
      fr: "Dans ce futur imaginé, un club de chimie oublie un mélange sur le rebord d’une fenêtre pendant les vacances. Au retour, la colle est devenue une pierre plus lourde que prévu : elle a « mangé » le dioxyde de carbone de l’air.",
      en: "In this imagined future, a school chemistry club leaves a mixture on a windowsill over the holidays. On their return, the glue has turned into a stone heavier than expected: it has “eaten” carbon dioxide from the air.",
    },
    problem: {
      fr: "Le ciment représente environ 8 % des émissions mondiales de CO₂ ; il faut bâtir les villes de demain sans réchauffer la planète.",
      en: "Cement accounts for about 8% of global CO₂ emissions; tomorrow’s cities must be built without heating the planet.",
    },
    innovation: {
      fr: "Un liant minéral qui fixe le CO₂ sous forme de calcaire pendant des mois, en devenant plus solide à chaque saison.",
      en: "A mineral binder that locks CO₂ away as limestone for months, growing stronger every season.",
    },
    impact: {
      fr: "Chaque mur devient un petit puits de carbone. La preuve qu’en 2046 encore, un hasard heureux peut changer l’avenir.",
      en: "Every wall becomes a small carbon sink. Proof that in 2046, a happy accident can still change the future.",
    },
    relatedSlugs: ["plastic-eating-bacteria", "smart-recycling", "green-city"],
    isUnusual: true,
  },
];

export function getArtifactBySlug(slug: string): Artifact | undefined {
  return ARTIFACTS.find((a) => a.slug === slug);
}

export function getArtifactsByExhibition(exhibitionSlug: string): Artifact[] {
  if (exhibitionSlug === "mauritanie") {
    return ARTIFACTS.filter((a) => a.isMauritania);
  }
  return ARTIFACTS.filter((a) => a.exhibitionSlug === exhibitionSlug);
}

export function getUnusualArtifacts(): Artifact[] {
  return ARTIFACTS.filter((a) => a.isUnusual);
}
