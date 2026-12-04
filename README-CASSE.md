# 💥 CASSE-SITE — détruire un site web, brique par brique

> **Jouer maintenant :** **https://humanity-2046-beta.vercel.app/casse-site**
> Équipe **CodePulse** · La Nuit de l'Info 2026 · intégré au musée **HUMANITY 2046**

CASSE-SITE est un casse-briques en 3D où les briques sont… **les composants d'un site web**.
Champs de texte, formulaires de connexion, lecteurs vidéo, cases à cocher, menus déroulants :
tout ce qu'on construit le jour, on le pulvérise la nuit. Chaque composant éclate en fragments
physiques qui rebondissent et retombent au sol.

---

## 🎮 Accès en 10 secondes

| Depuis | Comment |
|---|---|
| Lien direct | https://humanity-2046-beta.vercel.app/casse-site |
| Le musée | Menu du haut → **💥 CASSE-SITE : le jeu**, ou pied de page → **CASSE-SITE** |
| Retour au musée | Bouton **← Musée HUMANITY 2046** en bas à gauche du jeu |

Aucune installation, aucun compte. Un navigateur récent suffit (Chrome, Edge, Firefox, mobile compris).

---

## 🕹️ Commandes

| Action | Clavier / souris | Tactile |
|---|---|---|
| Déplacer la raquette | Souris, ou **← →** / **A D** | Glisser le doigt |
| Lancer la balle | **Espace** | Toucher l'écran |
| Pause | **P** | Bouton pause |
| Fermer un panneau | **Échap** | — |

**Règle d'or :** évitez les **zones rouges piégées**. Toucher un piège déclenche une explosion de l'arène.

---

## 🌍 Quatre chapitres, de plus en plus durs

Chaque chapitre dure **04:00** (temps de jeu réel, la pause arrête le chrono) et a sa propre musique.

| Chapitre | Ambiance | Ce qui change |
|---|---|---|
| **01 — DIGITAL** | Néon, grille numérique | Composants **immobiles** : on apprend les règles |
| **02 — FIRE** | Braises, chaleur à l'écran | Balle +12 %, composants plus résistants, ils commencent à bouger |
| **03 — ICE** | Givre sur les bords de l'écran | Balle +20 %, cibles qui poursuivent la balle |
| **04 — SPRING** | Floraison | Balle +28 %, composants deux fois plus solides, mouvements amples |

Entre deux chapitres, le décor **s'effondre et se métamorphose** (transition cinématique) pendant que la musique passe en fondu.

---

## 🧱 Les composants à casser

Chaque type a sa résistance (nombre de coups) et sa valeur en points :

| Composant | Coups | Points |
|---|:-:|:-:|
| Case à cocher | 2 | 15 |
| Paragraphe | 2 | 25 |
| Fragment de code | 2 | 30 |
| Menu déroulant | 3 | 35 |
| Champ texte · Barre de recherche · Zone de texte | 3 | 40 |
| Champ e-mail · Bouton envoyer | 3 | 45 |
| Mot de passe | 3 | 55 |
| Lecteur vidéo | 5 | 90 |
| Formulaire de connexion | 6 | 120 |
| Formulaire d'inscription | 7 | 150 |

Les éléments « texte seul » sont découpés lettre par lettre : **chaque lettre est une cible**.
Bonus de fin de manche : +150 et +300 points.

**3 vies.** Le meilleur score est mémorisé dans le navigateur.

---

## 🔊 Son et réglages

- Une piste musicale par chapitre, lue par le **lecteur officiel YouTube** (aucun fichier téléchargé).
- Si une vidéo est indisponible, une **bande de secours générée dans le navigateur** prend le relais : le jeu n'est jamais muet.
- Deux pistes ne se superposent jamais. Le passage d'un chapitre à l'autre se fait en fondu.
- Panneau ⚙️ : volume de la musique, effets sonores. Réglages mémorisés.

---

## 🏛️ Pourquoi dans le musée HUMANITY 2046 ?

Le musée célèbre ce que l'humanité a construit entre 2006 et 2046. CASSE-SITE en est l'**aile ludique** :
après avoir admiré le web, on s'amuse à le démonter, composant par composant, pour mieux voir de quoi il est fait.
Les deux partagent la même équipe, le même domaine et des liens dans les deux sens.

---

## 🛠️ Technique

| Élément | Choix |
|---|---|
| Rendu 3D | **three.js r128** (WebGL) |
| Animations | **GSAP 3.12.5** |
| Polices | Unbounded (titres), Inter (texte) |
| Musique | YouTube IFrame Player API + synthé de secours (Web Audio) |
| Stockage | `localStorage` : `casse-site-best` (record), `casse-site-audio` (réglages) |
| Code | **Un seul fichier HTML**, JavaScript vanilla, aucune étape de build |

### Intégration dans le site Next.js du musée

```
public/casse-site/index.html   ← le jeu, copié de mohameden19961/casse-site
next.config.ts                 ← rewrite  /casse-site → /casse-site/index.html
src/components/layout/Header.tsx  ← lien « 💥 CASSE-SITE : le jeu »
src/components/layout/Footer.tsx  ← lien « CASSE-SITE »
```

- Le jeu est un **fichier statique** servi par Vercel : il ne charge pas le JavaScript du musée et démarre vite.
- Les liens vers `/casse-site` sont des `<a>` classiques (rechargement complet) : le routeur Next.js ne tente pas de le rendre comme une page React.
- Le seul ajout au jeu d'origine est le bouton **← Musée HUMANITY 2046** et le titre d'onglet.

### Lancer en local

```bash
npm install
npm run dev
# puis ouvrir http://localhost:3000/casse-site
```

Ou, sans le musée : ouvrir directement `public/casse-site/index.html` dans un navigateur.

---

## 🔗 Liens

- 🎮 Jeu en ligne : https://humanity-2046-beta.vercel.app/casse-site
- 🏛️ Musée : https://humanity-2046-beta.vercel.app
- 📦 Code du jeu seul : https://github.com/mohameden19961/casse-site
- 🌿 Cette branche : `defi-casse-site`

---

*Developed by **CodePulse** — La Nuit de l'Info 2026.*
