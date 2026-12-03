# HUMANITY 2046 — The Museum of Human Achievements

> *« Le futur découvert hier est celui que vous pouvez construire aujourd’hui. »*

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
│   ├── passport/page.tsx         # Quiz & Visitor Passport (14-quiz-passeport.svg)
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
7. **WCAG 2.2 AA Accessibility** — Semantic landmarks, visible `#8EDCE8` focus rings, 44px+ touch targets, icon+text classification badges, and `prefers-reduced-motion` support.
