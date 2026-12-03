# HUMANITY 2046 — Project Architecture

## Overview
**HUMANITY 2046** is a frontend-focused interactive digital museum built with Next.js (App Router), TypeScript (strict), Tailwind CSS, Framer Motion, and Lucide React, implementing the official La Nuit de l'Info 2026 challenge and the complete 19-screen SVG specification.

## Routes (App Router)

| Route | Source SVG(s) | Purpose |
|---|---|---|
| `/` | `01-homepage.svg`, `08a-mobile-accueil.svg` | Museum entrance, hero portal, historical/imagined intro, 6 thematic rooms, unusual collection preview, permanent/ephemeral overview, timeline preview, guided tour CTA |
| `/explorer` | `02-museum-explorer.svg`, `08b-mobile-explorer.svg`, `12-tablette-explorer.svg` | Interactive search, category & exhibition-type filters, 6 thematic rooms + Mauritania special room + unusual/permanent/ephemeral links |
| `/exhibitions/[slug]` | `03-exhibition-detail.svg`, `08c-mobile-exposition.svg`, `13-salle-mauritanie.svg` | Thematic exhibition room detail (including `mauritanie` special room), historical context, featured achievements, artifact collection, prev/next room navigation, automatic Visitor Passport room stamp |
| `/artifacts/[slug]` | `04-artifact-detail.svg`, `08d-mobile-objet.svg` | Artifact showcase (`AquaFuture` & 20+ artifacts), classification banner, Context / Problem / Innovation / Human Impact, related artifacts |
| `/timeline` | `05-timeline.svg`, `08e-mobile-chronologie.svg` | Interactive 2006–2046 timeline with 4 narrative periods, selectable year ruler, category filters, real vs imagined milestones |
| `/guided-tour` | `06-guided-tour.svg` | 5-step interactive guided tour (Welcome, Technology, Medicine, Space, Future) with progress tracker, exit confirmation modal, and completion summary |
| `/about` | `07-about.svg` | Mission, why achievements matter, 2006–2046 story, real vs imagined distinction, educational mission, accessibility commitment |
| `/unusual` | `09-collection-insolite.svg` | Dedicated Unusual Collection ("La collection insolite") showcasing unexpected human & Sahel/global artifacts |
| `/exhibitions` | `10-expositions-permanentes-éphémères.svg` | Dedicated Permanent vs Ephemeral exhibitions overview |
| `/passport` | `14-quiz-passeport.svg` | Interactive 5-question Museum Quiz + Visitor Passport tracking visited rooms (persisted in `localStorage`) |

## Bilingual Support (FR · EN)
Per `LISEZ-MOI.txt` ("Langues du site : français et anglais uniquement"), a lightweight `LanguageProvider` context manages `fr` (default, matching the SVGs) and `en` across all navigation, UI labels, room descriptions, artifacts, timeline milestones, guided tour steps, and quiz questions, persisted in `localStorage`.

## Data Layer (`src/data/`)
- `exhibitions.ts`: 6 core rooms (`01`–`06`), special room `mauritanie`, plus permanent/ephemeral curated showcases.
- `artifacts.ts`: Historically accurate real achievements (2006–2026) and clearly labeled `✦ FUTUR IMAGINÉ` inventions (2027–2046).
- `timeline.ts`: 4 museum storytelling periods and year-by-year milestones (2006–2046).
- `guided-tour.ts`: 5-step guided itinerary with featured artifacts and room links.
- `quiz.ts`: 5-question educational quiz testing historical vs imagined knowledge.
