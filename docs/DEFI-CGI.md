# Défi CGI — « All in sur l’expérience utilisateur »

## Guide pour le jury · HUMANITY 2046 × Le Bluff du Croupier 2046

> Thème du défi : **Ergonomie et accessibilité**. Ce guide répond aux cinq points demandés : où se trouve la fonctionnalité, quelle mécanique casino nous avons retenue, comment l’IA intervient, quelles références casino nous avons ajoutées et comment lancer le projet.

---

## 1. Où se trouve la fonctionnalité et comment l’utiliser

**HUMANITY 2046** est notre projet principal pour la Nuit de l’Info 2026. C’est un musée numérique des réussites humaines de 2006 à 2046. Sa règle éditoriale centrale : **2006–2026 = réel et documenté**, **2027–2046 = futur imaginé** (badge « ✦ FUTUR IMAGINÉ »).

La fonctionnalité du défi s’appelle **Le Bluff du Croupier 2046**. Sa page est `/croupier`, et on y accède depuis plusieurs endroits du musée :

| Point d’entrée | Où |
|---|---|
| Section « Vrai ou bluff ? » | Page d’accueil, juste après « Le temps presse » |
| Bouton « 🎲 Défier le croupier sur cet objet » | Sur **chaque fiche objet** (`/artifacts/[slug]`) : le croupier joue alors cet objet |
| Menu | En-tête → menu → « 🎲 Le Bluff du Croupier » |
| Guide 2046 | Taper « casino », « bluff », « jetons »… dans « Demander au guide » |
| Page 404 | Roulette du musée (voir les références casino) |

**Comment jouer :**
1. Cliquer sur **« Faites vos jeux : distribuer »**. Le croupier retourne une carte, c’est-à-dire un objet du musée dont le classement est caché.
2. Il **affirme quelque chose** sur cet objet : sa date, sa famille d’origine, s’il est réel ou imaginé, ou un détail de l’innovation.
3. Le visiteur choisit sa **mise de 1 à 3 jetons de mémoire**. La mise sert aussi à dire à quel point il est sûr de lui : 60 %, 75 % ou 90 %.
4. Il répond **✔ Vrai** ou **✖ Bluff**.
5. Le croupier révèle **la vérité** et **l’indice qui permettait de démasquer le bluff**. Un lien « Vérifier dans la salle » mène à la fiche de l’objet.

Raccourcis clavier : `V` vrai · `B` bluff · `1` `2` `3` mise · `N` carte suivante.

---

## 2. La mécanique casino retenue et sa valeur

**Mécaniques utilisées :** le bluff (cartes), les **mises de jetons**, le **jackpot** (3 bonnes réponses d’affilée = +5 jetons), le **crédit de la maison** (5 jetons offerts si l’on tombe à zéro) et la **roulette**.

### Pourquoi ce n’est pas « une machine à sous dans un coin »

- **Le jeu repose sur la règle centrale du musée.** Distinguer le vrai du faux est exactement ce que demande le musée, avec la frontière 2026/2027 entre réel et imaginé. Le croupier transforme cette règle éditoriale en exercice d’**esprit critique face aux fausses informations**.
- **Les jetons servent aussi à raviver les souvenirs.** Le musée a déjà une mécanique « Vos souvenirs du futur s’effacent » : les images des 16 objets imaginés perdent leurs couleurs avec le temps. **Gagner une manche sur un objet ✦ ravive son souvenir dans tout le musée** (cartes, salles, carnet du passeport, jauge de l’en-tête).
- **La mise devient un outil d’apprentissage.** Miser 1, 2 ou 3 jetons revient à annoncer son niveau de certitude. Le panneau « Votre certitude est-elle juste ? » compare la certitude annoncée au taux de réussite réel, avec un **score de Brier**. Le visiteur apprend ainsi à **calibrer sa confiance**, une compétence clé contre la désinformation.
- **Aucun argent réel :** les jetons ne s’achètent pas, ne s’échangent pas et ne servent qu’à jouer et à raviver des souvenirs.

### Ergonomie et accessibilité (thème du défi)

- **Pas de chronomètre** et aucune pression temporelle.
- **Tout se joue au clavier.** Le focus passe automatiquement sur l’affirmation, puis sur le résultat. Les annonces passent par `role="status"` et `aria-live`. Les mises sont de vrais boutons radio dans un `fieldset`/`legend`.
- **La couleur n’est jamais la seule information.** Les boutons portent ✔/✖ et un texte, et le résultat est écrit en toutes lettres.
- **Animations désactivées** si `prefers-reduced-motion` est actif ou si l’option « Réduire les animations » du panneau ♿ est cochée. La roulette navigue alors directement.
- **Sons désactivés par défaut**, activables avec un bouton `aria-pressed`.
- La page est **bilingue FR/EN**, compatible avec les réglages ♿ du musée (taille du texte, contraste, lecture facilitée) et propose des zones cliquables d’au moins 44 px.
- **Transparence :** le croupier indique toujours qui parle (« IA Google Gemini » ou « règles locales »). Le panneau « Ce que le croupier sait de vous » rend le modèle de l’utilisateur visible.

---

## 3. Comment intervient l’IA

L’IA agit à deux niveaux. **La vérité ne dépend jamais du modèle de langage.**

### a) Algorithme adaptatif (côté navigateur, sans réseau) : `src/lib/croupier/probability.ts`, `engine.ts`

- **Modèle bayésien de l’utilisateur.** Pour chaque thème du musée (Tech, Santé, Espace, Climat, Agri, Humanité), le croupier tient une loi **Beta(α, β)** de la probabilité que le visiteur démasque le vrai, mise à jour à chaque réponse.
- **Échantillonnage de Thompson**, l’algorithme du problème du **bandit manchot** (le nom anglais de la machine à sous), utilisé à l’envers. Le croupier ne cherche pas à gagner : il tire la prochaine carte **dans le thème où le visiteur a le plus à apprendre**, tout en continuant d’explorer les autres thèmes. Parmi les objets du thème, il favorise ceux dont le souvenir s’efface encore.
- **Difficulté adaptative.** Selon le taux de réussite récent, le niveau 1 propose des bluffs qui franchissent la frontière 2026/2027 (repérables grâce aux badges), le niveau 2 des dates décalées de quelques années et de mauvaises origines, et le niveau 3 des bluffs subtils du même côté de la frontière ainsi que des détails d’innovation altérés.
- **Lecture du style de jeu.** Le croupier mesure la part de réponses « Vrai ». Il repère ainsi un joueur **crédule** (≥ 75 %) ou **sceptique** (≤ 25 %) et adapte ses conseils en conséquence.

### b) Modèle de langage : `src/app/api/croupier/route.ts`

- **Modèle : Google Gemini Flash-Lite** (offre gratuite de Google AI Studio), appelé avec l’**AI SDK de Vercel** (`generateText` + `Output.object` et un schéma **Zod**). Le fournisseur est interchangeable sans toucher au jeu : la fonction `pickModel()` accepte aussi Claude Haiku 5.5 (Anthropic) si une clé est fournie.
- Le moteur décide d’abord, dans le navigateur, de l’objet, du type d’affirmation, du statut vrai ou bluff et de la valeur affirmée. Claude reçoit les **données du musée lues côté serveur** : le navigateur n’envoie qu’un identifiant d’objet, donc aucun texte libre du visiteur n’entre dans le prompt. Le modèle :
  1. reformule l’affirmation avec la voix du croupier, **sans changer la valeur affirmée**. Une garde serveur vérifie que l’année reste celle du moteur ;
  2. au niveau expert, **invente un bluff crédible** en altérant un seul détail de l’innovation ou de l’impact, que seul un modèle de langage sait faire de façon convaincante ;
  3. explique la vérité et l’**indice** à repérer ;
  4. écrit une **phrase personnalisée** à partir du profil du joueur (crédule, sceptique, série en cours, score de Brier).
- **Dégradation élégante.** En cas d’absence de réseau, d’indisponibilité de l’IA, de délai dépassé (9 s) ou de sortie invalide, le navigateur bascule sur le **croupier local**, dont le moteur et les formulations sont écrits à la main. Le jeu reste complet, y compris **hors-ligne** grâce à la PWA : la page `/croupier` est pré-cachée par le service worker.

---

## 4. Références casino supplémentaires (bonus)

1. **Code Konami** (↑ ↑ ↓ ↓ ← → ← → B A) sur **n’importe quelle page** : un « JACKPOT ! 7 · 7 · 7 » s’affiche et rapporte +7 jetons de mémoire (`src/components/croupier/CasinoEasterEggs.tsx`).
2. **Page 404 thématisée avec une roulette.** La page « Ce souvenir s’est effacé » propose la « Roulette du musée » : une roue tourne (« Rien ne va plus… ») puis ouvre un objet au hasard.
3. **Mode aléatoire :** cette même roulette (`RouletteButton.tsx`) sert de mode « objet au hasard ».
4. **Avatar thématisé :** le croupier est un **jeton de casino avec un visage et un nœud papillon**, en SVG. Son humeur change (neutre, réfléchit, impressionné, narquois).
5. **Sons de casino** synthétisés avec l’API Web Audio, sans fichier audio : cliquetis de jetons, carte distribuée, gain, perte et arpège de **machine à sous** pour le jackpot.
6. **Tapis vert et dos de carte** dessinés en CSS, avec une animation de distribution de carte.
7. **Jackpot** toutes les 3 bonnes réponses d’affilée, avec animation et son.
8. **Crédit de la maison :** à zéro jeton, « la maison vous prête 5 jetons ».
9. **Message dans la console** pour les curieux qui lisent le code : « 🎰 Les jeux sont faits, rien ne va plus. », avec l’indice du code Konami.
10. **Vocabulaire de croupier** dans l’interface : « Faites vos jeux », « Rien ne va plus », « La maison »…
11. **Enseignes de cartes** ♠ ♥ ♦ ♣ sur chaque carte-objet.
12. **Clin d’œil algorithmique :** l’IA adaptative repose sur l’algorithme du **bandit manchot**, c’est-à-dire de la machine à sous.

---

## 5. Lancer le projet

- **Site en ligne :** *(à compléter après le déploiement)*
- **Code :** dépôt Git, branche `defi-cgi-casino`.

```bash
npm install
# Optionnel, pour la voix IA du croupier (sinon, croupier local) :
#   cp .env.example .env.local puis renseigner GOOGLE_GENERATIVE_AI_API_KEY
#   (clé gratuite : https://aistudio.google.com/apikey)
npm run dev        # http://localhost:3000/croupier
```

Contrôles qualité : `npm run lint`, `npx tsc --noEmit`, `npm run build`.

### Fichiers de la fonctionnalité

| Fichier | Rôle |
|---|---|
| `src/lib/croupier/probability.ts` | Loi Beta, échantillonnage de Thompson, score de Brier |
| `src/lib/croupier/engine.ts` | Règles du jeu (fonctions pures) : distribution, bluffs, mises, jackpot, profil joueur |
| `src/lib/croupier/state.ts` | Persistance locale (`localStorage`) des jetons et du modèle |
| `src/lib/croupier/sound.ts` | Sons Web Audio |
| `src/app/api/croupier/route.ts` | Voix IA (Gemini, ou Claude en option), validation Zod, garde de vérité |
| `src/components/croupier/*` | Table de jeu, panneau « ce que le croupier sait de vous », avatar, roulette, easter eggs, encart d’accueil |
