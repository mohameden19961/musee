# HUMANITY 2046 — UX/UI

Comment le musée applique les règles du coaching « Interface & Ergonomie » (Nuit de l'Info 2026).
Concevoir pour les visiteurs, pas seulement pour les écrans.

---

## 1. Comprendre l'utilisateur

### Personas

| | **Aïcha, 21 ans** · étudiante, Nouakchott | **M. Diallo, 67 ans** · enseignant retraité | **Léo, 15 ans** · collégien, dyslexique |
|---|---|---|---|
| Appareil | Téléphone Android d'entrée de gamme, 4G instable | Tablette, texte agrandi | PC du CDI, casque audio |
| Objectif | Trouver vite une innovation pour un exposé | Comprendre ce qui a changé depuis 2006 | S'amuser, gagner des badges |
| Frustrations | Trop d'étapes, pages lourdes, coupures réseau | Petits caractères, faible contraste, jargon | Longs paragraphes, animations qui distraient |

### Empathy map — Aïcha

| Pense | Ressent |
|---|---|
| « Je n'ai que 10 minutes avant le cours. » | Pressée, agacée quand la page charge ou quand le réseau tombe. |
| **Dit** | **Fait** |
| « Il y a un truc sur l'eau dans le désert ? » | Tape un mot-clé, survole, ouvre un seul objet, part. |

### Parcours utilisateur (Aïcha)

| Découvrir | Chercher | Choisir | Bloqué ? | Valider |
|---|---|---|---|---|
| Accueil : un seul CTA « Explorer » | Recherche + filtres, **compteur de résultats** | Carte avec année, origine et pastille Historique / Futur | Réseau coupé, aucun résultat ou mot inconnu | Objet ouvert, souvenir ravivé, badge |
| | Ou « Demander au guide » en langage naturel | | **Mode hors-ligne**, bouton « Effacer les filtres », 404 qui propose une suite | Passeport : progression visible |

### Problématique

> **Un visiteur pressé, souvent sur mobile et avec une connexion faible,** a besoin de **trouver et comprendre rapidement une réussite de l'Humanité** parce que **les musées numériques sont lourds, en anglais, et perdent ceux qui ne savent pas déjà quoi chercher.**

---

## 2. Architecture de l'information et parcours

```
Accueil ─┬─ Explorer (recherche, filtres) ─── Salle ─── Objet ─┐
         ├─ Chronologie 2006 → 2046 ───────────────── Objet ───┤
         ├─ Visite guidée (8 étapes, audio) ──────────────────┤
         ├─ Atelier (inventer un objet) ──────────────────────┤──▶ Passeport
         └─ Guide 2046 (sur toutes les pages) ──▶ Objet / page ┘    (badges, souvenirs)
```

- 5 entrées dans la navigation principale (loi de Hick : 5 à 7 options).
- Le menu mobile est regroupé en 2 sections : **Visiter** et **Participer & jouer**.
- Le fil d'Ariane est présent sur toutes les pages profondes.

---

## 3. Les 10 heuristiques de Nielsen

| # | Heuristique | Dans le musée |
|---|---|---|
| 1 | Visibilité de l'état du système | Compteur « N salles · N objets » dans Explorer, barre de progression de la visite guidée, jauge des souvenirs dans l'en-tête, bandeau « Hors connexion », compte à rebours de l'objet du jour |
| 2 | Correspondance avec le monde réel | Le vocabulaire d'un musée : salles, visite guidée, passeport, carnet de voyage, objet du jour. FR par défaut, EN en un clic. |
| 3 | Contrôle et liberté | Échap ferme chaque fenêtre, « Effacer les filtres », « Recommencer le voyage », « Réinitialiser » l'accessibilité, retour possible à chaque étape de la visite |
| 4 | Cohérence et standards | Un seul jeu de composants (Button, cartes, puces), des tokens partagés, une icône par origine partout |
| 5 | Prévention des erreurs | Atelier : validation en direct et limites de caractères. Boutons désactivés en bout de visite. Pastille « Futur imaginé » pour ne pas confondre fiction et histoire. |
| 6 | Reconnaître plutôt que se rappeler | Suggestions cliquables dans le guide, filtres visibles avec leur état (`aria-pressed`), salles visitées marquées |
| 7 | Flexibilité et efficacité | Lien d'évitement « Aller au contenu », clavier complet, guide en texte libre pour les experts, filtres pour les autres |
| 8 | Design minimaliste | Un CTA principal par écran, l'or réservé à l'action |
| 9 | Aider à corriger les erreurs | « Aucun résultat » avec bouton de réinitialisation, 404 « Ce souvenir s'est effacé » avec des liens, réponse du guide quand il ne comprend pas |
| 10 | Aide et documentation | Guide 2046, page Accessibilité, infobulle sur chaque origine |

---

## 4. Lois de l'UX

| Loi | Application |
|---|---|
| **Fitts** | Toutes les cibles font ≥ 44 px (audit automatique à 390 px : 0 cible trop petite). Le bouton du guide flotte à portée du pouce, au-dessus de la barre de navigation mobile. Les CTA principaux font 48 à 56 px. |
| **Hick** | 5 liens dans l'en-tête. Le doublon « ENTRER » (même destination qu'« Explorer ») a été supprimé. Le menu mobile est découpé en 2 groupes. |
| **Miller** | La visite fait 8 étapes, la page d'accueil 5 grandes sections. Les dates sont regroupées par période sur la chronologie. |
| **Jakob** | Logo en haut à gauche qui ramène à l'accueil, langue et réglages en haut à droite, barre d'onglets en bas sur mobile, fil d'Ariane |

---

## 5. Charte graphique et design system

### Logo — `public/brand/`

| Version | SVG (web, Figma) | PNG @2x (écrans) |
|---|---|---|
| Horizontale | `logo-horizontal.svg` | `logo-horizontal@2x.png` |
| Verticale | `logo-vertical.svg` | `logo-vertical@2x.png` |
| Blanche (sur photo ou couleur) | `logo-white.svg` | `logo-white@2x.png` |
| Sur fond ivoire | `logo-ivory.svg` | — |
| Icône (app, favicon) | `public/icons/icon.svg` | `icon-192.png`, `icon-512.png`, `src/app/favicon.ico` |

Le symbole est un hublot (le temps) qui encadre une arche (la porte du musée). Zone de protection : ½ hauteur de l'icône. Taille minimale : 24 px.

### Couleurs — règle 60 · 30 · 10, harmonie complémentaire

| Rôle | Part | Couleur | Sens |
|---|---|---|---|
| Neutre (fonds) | 60 % | Bleu nuit `#101827`, `#0A101B` | Le musée de nuit, la confiance |
| Principale (surfaces) | 30 % | Ardoise `#27364B`, ivoire `#F3F0E8` | Les salles, les cartels |
| Accent | 10 % | Or `#D9B66F` (le passé réel, l'action) + cyan `#8EDCE8` (le futur imaginé) | Le patrimoine / l'avenir |

L'or et le bleu nuit sont complémentaires (contraste fort). Le cyan est l'analogue froid du bleu nuit.

**La couleur n'est jamais seule.** Historique et Futur imaginé sont distingués par la couleur **et** une étiquette texte avec le symbole ✦. Les origines ont chacune une icône. Les souvenirs qui s'effacent ont un sablier et un texte.

### Contraste (WCAG 2.2 AA), mesuré

| Texte | Fond | Ratio |
|---|---|---|
| Blanc | Bleu nuit | 17.8 : 1 |
| `#DDE3EA` (texte courant) | Bleu nuit | 13.7 : 1 |
| `#B8C0CC` (texte secondaire) | Bleu nuit | 9.7 : 1 |
| Or `#D9B66F` | Bleu nuit | 9.2 : 1 |
| Cyan `#8EDCE8` | Bleu nuit | 11.5 : 1 |
| `#44505F` | Ivoire | 7.2 : 1 |
| Or foncé `#7A5C17` *(était `#8A6A1F` = 4.4, corrigé)* | Ivoire | 5.5 : 1 |

Le gris `#8791A0` a été retiré du texte, car il ne passait pas sur l'ardoise (3.8 : 1).

### Tokens — `src/app/globals.css`

```css
--space-1: 8px;  --space-2: 16px;  --space-3: 24px;  --space-4: 32px;  --space-6: 48px;
--radius-sm: 2px; --radius-md: 4px; --radius-pill: 9999px;
--font-size-min: 12px; --font-size-body: 16px; --target-min: 44px;
```

- **Grille de 8 px.** Les demi-pas Tailwind (`p-1.5`, `gap-2.5`…) ont été remplacés : 58 occurrences, plus aucune dans `src/`.
- **Texte.** 12 px minimum (19 textes de 11 px corrigés), 16 px pour le corps, Inter pour le texte, Space Grotesk pour les titres.

### Composants

`Button` (primary, outline-dark, outline-light), `ArtifactCard`, `ImagePlaceholder`, `OriginBadge`, `MemoryChip`, `Breadcrumbs`, `SectionHeading`, `Container`, `PageSkeleton`.

---

## 6. Mobile first

- Conçu d'abord à 390 × 844, puis tablette et PC.
- Audit automatique de 11 pages à 390 px : aucun débordement horizontal, toutes les cibles font au moins 44 px.
- Une colonne sur mobile, barre de navigation en bas, guide à portée du pouce.
- Fonctionne hors connexion (PWA) pour les réseaux faibles.

---

## 7. Checklist de la Nuit

- [x] Palette de 3 couleurs bien choisies (nuit, ivoire, or ; cyan réservé au futur)
- [x] Espacement sur une grille de 8 px
- [x] Contraste ≥ 4.5:1 partout (mesuré)
- [x] Un CTA principal clair par écran
- [x] Mobile first et responsive (390 px d'abord)
- [x] Composants cohérents, navigation claire
- [ ] Tester avec 3 personnes avant de rendre (grille ci-dessous)
- [x] Logo exporté en SVG et en PNG (+ ICO)

### Grille de test utilisateur (3 personnes, environ 5 minutes chacune)

| Tâche | Réussite ? | Temps | Remarque |
|---|---|---|---|
| 1. Trouve une innovation née d'un hasard heureux | | | |
| 2. Ouvre un souvenir du futur avant qu'il ne s'efface | | | |
| 3. Agrandis le texte du site | | | |
| 4. Termine la visite guidée jusqu'à l'étape 3 | | | |
| 5. Invente un objet dans l'Atelier | | | |
