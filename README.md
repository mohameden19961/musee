# HUMANITY 2046 — The Museum of Human Achievements

> *« Le futur découvert hier est celui que vous pouvez construire aujourd’hui. »*

**🌐 Site en ligne / Live site : [https://humanity-2046-beta.vercel.app](https://humanity-2046-beta.vercel.app)**

| Lien | |
|---|---|
| Musée | [humanity-2046-beta.vercel.app](https://humanity-2046-beta.vercel.app) |
| Visite guidée | [/guided-tour](https://humanity-2046-beta.vercel.app/guided-tour) |
| Chronologie 2006–2046 | [/timeline](https://humanity-2046-beta.vercel.app/timeline) |
| Atelier | [/atelier](https://humanity-2046-beta.vercel.app/atelier) |
| Défi Decathlon (fiche caméléon) | [/decathlon](https://humanity-2046-beta.vercel.app/decathlon) — code dans [`decathlon-cameleon/`](decathlon-cameleon/) (branche `feat/decathlon-cameleon`) |
| CASSE-SITE (jeu 3D) | [/casse-site](https://humanity-2046-beta.vercel.app/casse-site) — page statique [`public/casse-site/index.html`](public/casse-site/index.html), source [mohameden19961/casse-site](https://github.com/mohameden19961/casse-site) — voir [`README-CASSE.md`](README-CASSE.md) |
| Code source | [github.com/mohameden19961/musee](https://github.com/mohameden19961/musee) |

**HUMANITY 2046** is an interactive digital museum created for **La Nuit de l’Info 2026 (20th Edition)**. Inspired by a 2026 expedition twenty years into the future, the museum celebrates forty years of human ingenuity from **2006 to 2046**—honoring documented historical achievements (`2006–2026`) while clearly distinguishing imagined future inventions (`2027–2046`) with an explicit **`✦ FUTUR IMAGINÉ`** / **`✦ IMAGINED FUTURE`** label.

---

## Official Challenge Context

- **Event**: La Nuit de l’Info 2026 — 20th Edition
- **Storyline**: Explorers travel from 2026 to 2046, discover remarkable breakthroughs, and return to inspire today’s generation by curating an accessible digital museum.
- **Editorial Rule**:
  - **2006–2026**: Real, documented historical achievements.
  - **2027–2046**: Speculative / imagined future exhibitions, always visibly labeled **`✦ FUTUR IMAGINÉ`**.

---

## Technology Stack

- **Framework**: Next.js 16 (App Router, React Server Components + client islands)
- **Language**: TypeScript (`strict: true`)
- **Styling**: Tailwind CSS v4 with custom design tokens (`#101827`, `#D9B66F`, `#8EDCE8`, `#F3F0E8`, `#27364B`)
- **Typography**: `Space Grotesk` (headings) and `Inter` (UI & body) via `next/font/google`
- **Motion & Icons**: Framer Motion (respecting `prefers-reduced-motion`) & Lucide React

---

## Installation & Development

### Prerequisites
- Node.js 20+
- npm 10+

### Setup
```bash
npm install
```

### Run Development Server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

### Images
- `public/images/illustrations/*.svg` — 45 original illustrations, one per asset of `src/lib/image-assets.ts` (`npm run images:illustrations` regenerates them).
- Drop a photo at the path listed in `docs/IMAGE-ASSET-REQUEST.md` (e.g. `public/images/hero-museum.webp`): `npm run dev` / `npm run build` detect it automatically (`npm run images:sync`) and it replaces the illustration.

### Quality Checks & Production Build
```bash
npm run lint
npx tsc --noEmit
npm run build
```

---

## Project Structure

```text
src/
├── app/
│   ├── page.tsx                  # Homepage (01-homepage.svg)
│   ├── explorer/page.tsx         # Museum Explorer (02-museum-explorer.svg)
│   ├── exhibitions/
│   │   ├── page.tsx              # Permanent vs Ephemeral (10-expositions-permanentes-éphémères.svg)
│   │   └── [slug]/page.tsx       # Room detail + Mauritania Special Room (03 & 13)
│   ├── artifacts/[slug]/page.tsx # Artifact showcase (04-artifact-detail.svg)
│   ├── timeline/page.tsx         # Interactive 2006–2046 Timeline (05-timeline.svg)
│   ├── guided-tour/page.tsx      # 5-Step Guided Tour (06-guided-tour.svg)
│   ├── unusual/page.tsx          # Unusual Collection (09-collection-insolite.svg)
│   ├── passport/page.tsx         # Quiz & Visitor Passport (14-quiz-passeport.svg) + memory journal
│   ├── atelier/page.tsx          # Nuitudiants’ Workshop (visitor proposals)
│   └── about/page.tsx            # About & Accessibility (07-about.svg)
├── components/
│   ├── layout/                   # Header, Footer, MobileNavigation, Container
│   ├── home/                     # Homepage client sections
│   ├── museum/                   # Explorer, ExhibitionCard, ExhibitionsOverview, UnusualCollection
│   ├── artifacts/                # ArtifactCard, ArtifactDetails
│   ├── timeline/                 # Interactive Timeline
│   ├── guided-tour/              # 5-step Guided Tour & Exit Modal
│   ├── passport/                 # 5-question Museum Quiz & Visitor Passport
│   ├── providers/                # Bilingual FR/EN & Passport state
│   └── ui/                       # Button, Badges, SearchInput, Breadcrumbs, ImagePlaceholder
├── data/                         # Local TypeScript datasets (exhibitions, artifacts, timeline, tour, quiz)
├── lib/                          # Utilities, constants, image asset registry
└── types/                        # TypeScript interfaces
docs/
├── DESIGN-SYSTEM.md
├── PROJECT-ARCHITECTURE.md
└── IMAGE-ASSET-REQUEST.md        # Art-directed prompts for replacing visual placeholders
```

---

## Main Features

1. **Bilingual Museum (FR · EN)** — Full French and English switching across all pages, rooms, artifacts, timeline milestones, and quizzes.
2. **Six Thematic Rooms + Special Mauritania Wing** — Technology & AI, Health & Medicine, Space Exploration, Environment & Climate, Agriculture & Food, Human Achievements, plus the special Sahel & Sahara room.
3. **Interactive Search & Filtering** — Live search across rooms and artifacts with category and exhibition-type (`Permanent`, `Ephemeral`, `Unusual`) filters.
4. **Interactive 2006–2046 Timeline** — Four narrative periods, selectable year ruler (`2006–2046`), and category filters.
5. **5-Step Guided Tour** — Progress tracker, artifact deep links, exit confirmation modal, and completion summary.
6. **Museum Quiz & Visitor Passport** — Interactive 5-question quiz and room-stamp tracker persisted in `localStorage`.
7. **Fading Memories of the Future** (« vos souvenirs du futur commencent déjà à s’effacer ») — from the first visit, pictures of the 16 imagined exhibits slowly lose their colour (~12 min). Opening an exhibit revives its memory; progress shows in the header gauge, on the homepage (“Le temps presse”) and in the passport journal (`/passport#souvenirs`). Only pictures fade, never text. Source: `src/lib/memories.ts`, `src/components/experience/`.
8. **Who made it happen?** — every artifact has an origin taken from the brief: slightly mad scientists, inventors & Lépine contest, passionate collectives, committed teams, happy accidents. Shown on each artifact and filterable in the Explorer.
9. **Nuitudiants’ Workshop** (`/atelier`) — visitors propose their own invention for 2046 (prompt “sparks”, validation, wall of proposals). Stored only in the visitor’s browser.
10. **Visitor accessibility panel** — text size (100/115/130 %), higher contrast, easier reading (dyslexia-friendly spacing), reduce motion, turn off fading; plus “Listen to the label” (speech synthesis) on every artifact.
11. **The 2046 guide** (“Demander au guide”, on every page) — an offline assistant that answers questions by searching the collections: themes with synonyms (“eau”, “space”), years (“2030”), origins (“hasards heureux”), practical help (accessibility, tour, quiz, workshop) and “Surprise me”. Accent-insensitive, FR/EN, nothing leaves the browser. Source: `src/lib/guide.ts`.
12. **Exhibit of the day** — a truly ephemeral exhibition on the homepage: one exhibit per day, with a countdown to its replacement at midnight.
13. **Works offline (PWA)** — installable app (`src/app/manifest.ts`), service worker (`public/sw.js`) that precaches key pages, every illustration and icon (`public/precache.json`), keeps visited rooms available offline and falls back to `public/offline.html`. Registered in production only.
14. **Themed 404** (“Ce souvenir s’est effacé”) and narration in the guided tour.
15. **WCAG 2.2 AA Accessibility** — Semantic landmarks, visible `#8EDCE8` focus rings, 44px+ touch targets, icon+text classification badges, and `prefers-reduced-motion` support.

16. **Le Bluff du Croupier 2046** (`/croupier`, défi CGI) — an AI croupier makes a claim about an exhibit (date, origin, real vs imagined, a detail): truth or bluff? Bet 1–3 memory chips to state your certainty (no real money). The croupier's AI is algorithmic and runs in the browser (offline too): a Bayesian player model with Thompson sampling deals cards from the themes you know least, difficulty adapts, and it reads your playing style (credulous / skeptical) and calibration (Brier score). An optional language model (Gemini or Claude, `.env.example`) can voice the croupier. Winning on an ✦ exhibit revives its fading memory. Casino extras: Konami-code jackpot, roulette 404, Web Audio sounds, chip avatar. Jury guide: [`docs/DEFI-CGI.md`](docs/DEFI-CGI.md).

## UX/UI

Personas, empathy map, user journey, problem statement, Nielsen heuristics, UX laws, colour 60·30·10, measured contrast, design tokens, logo exports (`public/brand/`) and the night checklist: see [`docs/UX-UI.md`](docs/UX-UI.md).
