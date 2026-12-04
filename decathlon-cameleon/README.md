# 🦎 Caméléon — la fiche produit qui s'adapte

Défi **Decathlon Digital** · Nuit de l'Info 2026 · « Description Produit Caméléon (Smart description) »

- **Démo en ligne :** https://humanity-2046-beta.vercel.app/decathlon (intégrée au site du musée)
- **Code source :** https://github.com/mohameden19961/musee/tree/feat/decathlon-cameleon/decathlon-cameleon (branche `feat/decathlon-cameleon`)

## Le concept

Le même composant de page lit le JSON Decathlon et calcule un **score de complexité**
(prix, nombre de sections techniques, caractéristiques, famille « MATERIEL », notice).
Ce score décide de l'interface affichée :

| | Chaussettes RS 100 (score 2.3) | Vélo Gravel GRVL AF (score 10.4) |
|---|---|---|
| Skin | « Essentiel » : clair, arrondi, texture maille | « Technique » : sombre, grille blueprint, typographie large |
| Discours | Court, rassurant, prix **à la paire** | Dense, chiffré, chapitres numérotés |
| Outils | Choix de lots, calcul « combien de lots ? », pointure → taille, carte des zones renforcées, impact CO₂, entretien | Conseil de taille par hauteur (grille extraite du JSON), cotes par taille, composants, préparation de sortie (charge 110 kg, pression pneus), créneaux atelier, réparabilité |

Ajouter un produit Decathlon = déposer son JSON dans `src/data/` et l'enregistrer dans `src/lib/product.ts` :
il est classé automatiquement.

## Thème national 2026 : « Musée des réussites de l'Humanité »

Le sujet national (2006 → 2046) est intégré naturellement dans la fiche produit :

- **Visite guidée** : la fiche se visite comme un musée, section par section (« œuvre 1/7 »), avec mise en lumière,
  navigation clavier (← → Échap) et **audioguide** (synthèse vocale). Un musée « ouvert à toutes et tous ».
- **Salle des innovations** : chaque produit expose, sous forme de cartels, les réussites humaines qu'il embarque
  (gravel, freins à disque hydrauliques, mono-plateau, tubeless ; sport accessible, bouclette, affichage carbone),
  plus un cartel « vu depuis 2046 » sur la réparabilité et le recyclage.

## Niveaux réalisés

1. **Interface à géométrie variable** : deux layouts, deux thèmes (variables CSS), deux jeux d'outils.
2. **Créativité UX** : guide des tailles intelligent (pointure / taille en cm), accessoires recommandés selon le niveau,
   seconde vie (annonces reconditionnées) & réparabilité (garanties, pièces détachées, notice, atelier, **coût d'entretien annuel
   selon le kilométrage**), mise en situation (préparer sa sortie).
   Page d'accueil : **cadran de complexité** qui transforme en direct un aperçu de fiche, et **transition caméléon**
   (disque à la couleur du produit cible) entre les fiches.
3. **Accessibilité** : contrastes vérifiés (≥ 4,5:1 pour le texte), lien d'évitement, navigation clavier complète, focus visible, balises sémantiques
   (`section`, `nav`, `fieldset`, `dl`, `table`), `aria-live` sur les résultats. Panneau « Confort de lecture » :
   lecture épurée (anti-surcharge cognitive), police Atkinson Hyperlegible, taille du texte, contraste élevé,
   réduction des animations, **synthèse vocale** du produit (Web Speech API).
4. **IA contextuelle** : `/api/adapt` envoie un contexte produit compact à un LLM (Vercel AI Gateway, AI SDK 7,
   sortie structurée validée par Zod). La fiche est réécrite selon le niveau (débutant / régulier / expert) et l'objectif
   saisi, avec glossaire, points de vigilance, **tri des avis** pour ce profil et synthèse des avis.
   `/api/recommend` : **conseiller** qui recommande un produit à partir d'un besoin en langage naturel, avec un
   **comparatif** construit depuis les JSON dont les critères clés sont surlignés par l'IA.
   Sans clé API, un moteur de règles prend le relais (même format de réponse).

## Lancer le projet

```bash
cd decathlon-cameleon
npm install
npm run dev          # http://localhost:3000/decathlon
```

## Déploiement (multi-zone)

L'app est un projet Vercel séparé (`decathlon-cameleon`) avec `basePath: "/decathlon"`,
publié sur https://decathlon-cameleon-beta.vercel.app/decathlon.
Sur cette branche, le site du musée (racine du dépôt) la monte aussi via une réécriture dans `next.config.ts` :
`/decathlon/*` → `https://decathlon-cameleon-beta.vercel.app/decathlon/*`.
Les liens du musée vers `/decathlon` sont des `<a>` classiques (navigation inter-zones).

IA (optionnel) : créer `.env.local` avec `AI_GATEWAY_API_KEY=...` (Vercel AI Gateway).
`AI_MODEL` permet de changer de modèle (défaut `anthropic/claude-haiku-5-5`). Sur Vercel, l'authentification OIDC suffit.

## Choix techniques

- Next.js 16 (App Router), pages produit pré-rendues statiquement, Tailwind CSS 4.
- Le JSON brut (≈ 200 Ko) n'est jamais envoyé au navigateur : il est normalisé côté serveur (`src/lib/product.ts`).
- Les grilles par taille (cintre, manivelle, tige de selle, poids) sont **extraites du texte du JSON**, pas recopiées à la main.
- Le LLM ne reçoit que les données produit et a pour consigne de ne rien inventer.

## Transparence sur les données

- Les **avis affichés sont fictifs** (le JSON ne contient que la note moyenne et le nombre d'avis) ; c'est indiqué dans l'interface.
- Les **créneaux d'atelier** et les **annonces de seconde vie** sont simulés (pas d'API publique).
- Les **coûts de réparation** sont des fourchettes indicatives.
- Icônes : Font Awesome (free).
- Les pressions de pneus sont indicatives, calculées dans la plage constructeur (2,5–3,5 bar).

## Usage de l'IA dans le développement

_À compléter par l'équipe._

## Difficultés rencontrées

_À compléter par l'équipe._
