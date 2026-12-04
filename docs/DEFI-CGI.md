# Défi CGI — « All in sur l’expérience utilisateur »

## Guide pour le jury · HUMANITY 2046 × Le Bluff du Croupier 2046

**Équipe : CodePulse** · La Nuit de l’Info 2026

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
- **Transparence :** le croupier indique toujours qui parle (« IA algorithmique locale », ou le nom du modèle de langage s’il est activé). Le panneau « Ce que le croupier sait de vous » rend le modèle de l’utilisateur visible.

---

## 3. Comment intervient l’IA

L’IA du croupier est **algorithmique** : elle tourne entièrement dans le navigateur, sans serveur, sans coût et **même hors-ligne**. Fichiers : `src/lib/croupier/probability.ts` (mathématiques) et `src/lib/croupier/engine.ts` (règles du jeu, fonctions pures).

### a) Un modèle de l’utilisateur qui apprend à chaque réponse

- **Modèle bayésien :** pour chaque thème du musée (Tech, Santé, Espace, Climat, Agri, Humanité), le croupier tient une loi **Beta(α, β)**. Elle représente sa croyance sur la probabilité que le visiteur démasque le vrai, et elle est mise à jour après chaque réponse (α + 1 si juste, β + 1 si faux).
- **Il apprend aussi le style de jeu :** il mesure la part de réponses « Vrai » sur les 10 dernières manches. Il repère ainsi un joueur **crédule** (≥ 75 %) ou **sceptique** (≤ 25 %) et adapte ses conseils (« une affirmation bien dite n’est pas une affirmation vraie »…).
- **Il mesure la calibration :** chaque mise correspond à une confiance annoncée (1 jeton = 60 %, 2 = 75 %, 3 = 90 %). Le **score de Brier** et le tableau « annoncé / réel » montrent au visiteur si sa certitude est justifiée.

### b) Une décision : quelle carte distribuer ?

- **Échantillonnage de Thompson**, l’algorithme de référence du problème du **bandit manchot** (le nom anglais de la machine à sous), utilisé à l’envers. Pour chaque thème, le croupier tire une valeur plausible du niveau du visiteur dans sa loi Beta. Il distribue la carte **dans le thème au tirage le plus bas**, c’est-à-dire là où le visiteur a le plus à apprendre. Les thèmes encore peu joués ont une forte incertitude : ils gardent donc une chance d’être explorés. C’est le compromis classique **exploration / exploitation**.
- **Priorité aux souvenirs en danger :** dans le thème choisi, les objets ✦ dont l’image s’efface encore ont un poids double, car gagner sur eux les ravive dans tout le musée.

### c) Une difficulté qui s’adapte

Selon le taux de réussite récent :
- **niveau 1 :** bluffs qui franchissent la frontière 2026/2027, repérables grâce aux badges du musée ;
- **niveau 2 :** dates décalées de quelques années, fausse famille d’origine ;
- **niveau 3 :** bluffs subtils (± 1 à 3 ans, du même côté de la frontière).

### d) Une vérité garantie

Toutes les affirmations sont construites à partir des **données du musée**, et chaque bluff modifie **une seule** valeur vérifiable. La correction et l’**indice** affichés après chaque manche sont donc toujours justes : l’IA ne peut pas « halluciner ».

### e) Extension prévue : un modèle de langage, en option

Le code contient aussi une route `src/app/api/croupier/route.ts` (AI SDK de Vercel, `generateText` + schéma **Zod**). Elle peut confier la reformulation des affirmations et l’invention de bluffs « experts » à un modèle de langage (Google Gemini ou Claude) dès qu’une clé est fournie (voir `.env.example`). **Le rendu fonctionne sans elle** : sans clé, la route répond immédiatement « non configurée » et le croupier algorithmique joue seul. L’interface indique toujours qui parle.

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

- **Site en ligne :** https://humanity-2046-beta.vercel.app/croupier (musée complet : https://humanity-2046-beta.vercel.app)
- **Code :** https://github.com/mohameden19961/musee (branche `main`)

```bash
npm install
# Aucune clé nécessaire : l’IA du croupier est locale.
# Optionnel : modèle de langage (voir .env.example).
npm run dev        # http://localhost:3000/croupier
```

Contrôles qualité : `npm run lint`, `npx tsc --noEmit`, `npm run build`.

### Fichiers de la fonctionnalité

| Fichier | Rôle |
|---|---|
| `src/lib/croupier/probability.ts` | Loi Beta, échantillonnage de Thompson, score de Brier |
| `src/lib/croupier/engine.ts` | IA du croupier et règles du jeu (fonctions pures) : distribution, bluffs, difficulté, mises, jackpot, profil joueur |
| `src/lib/croupier/state.ts` | Persistance locale (`localStorage`) des jetons et du modèle |
| `src/lib/croupier/sound.ts` | Sons Web Audio |
| `src/app/api/croupier/route.ts` | Extension optionnelle : voix par modèle de langage (Gemini ou Claude), validation Zod, garde de vérité |
| `src/components/croupier/*` | Table de jeu, panneau « ce que le croupier sait de vous », avatar, roulette, easter eggs, encart d’accueil |
