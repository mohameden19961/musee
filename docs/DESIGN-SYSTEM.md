# HUMANITY 2046 — Design System

Extracted from `files/00-fondations.svg` and `files/11-composants-ui.svg` (and verified across all 19 SVG mockups).

## 1. Color Palette

| Token | Hex | Usage |
|---|---|---|
| Deep Space | `#101827` | Primary dark background, main museum canvas |
| Void Dark | `#0A101B` | Footer, mobile tab bar, dark callout inset |
| Hero Navy | `#1B2A44` | Top stop of homepage hero ambient gradient |
| Slate Blue | `#27364B` | Elevated surfaces, cards, inputs, modals |
| Slate Border | `#4A5A72` / `#3A465A` | Subtle dark-mode dividers and borders |
| Muted Slate | `#8791A0` / `#B8C0CC` / `#DDE3EA` | Secondary labels, captions, soft body copy on dark |
| Museum Gold | `#D9B66F` | Primary CTA, historical badge, active nav indicator, accents |
| Gold on Ivory | `#7A5C17` | High-contrast gold text/links on Warm Ivory (5.5:1 on ivory — WCAG AA) |
| Future Cyan | `#8EDCE8` | Imagined future (`✦ FUTUR IMAGINÉ`), focus rings (`3px`), tech/climate accents |
| Warm Ivory | `#F3F0E8` | Editorial light sections, About page, Ephemeral badge background |
| Ivory Border | `#D9D2C0` | Card borders on Warm Ivory |
| Ivory Body | `#44505F` | Body copy on Warm Ivory / Pure White |
| Pure White | `#FFFFFF` | Primary headings on dark, light cards on ivory |

### Thematic Room Ambient Gradient Tops (fading to `#101827`)
- **01 Technology & AI**: `#27364B` (Cyan accent `#8EDCE8`)
- **02 Health & Medicine**: `#1D4A52` (Cyan accent `#8EDCE8`)
- **03 Space Exploration**: `#4A3320` (Gold accent `#D9B66F`)
- **04 Environment & Climate**: `#1F4A3A` (Cyan accent `#8EDCE8`)
- **05 Agriculture & Food**: `#4A4220` (Gold accent `#D9B66F`)
- **06 Human Achievements**: `#3B2A2A` (Gold accent `#D9B66F`)
- **Special Room — Mauritania**: `#4A3320` (Gold accent `#D9B66F`)

## 2. Typography

- **Headings**: `Space Grotesk` (weights 600, 700; tight tracking `-0.02em`)
- **Body & Interface**: `Inter` (weights 400, 500, 600, 700)
- **Arabic (optional future extension)**: `IBM Plex Sans Arabic` / `Cairo` (Note: `LISEZ-MOI.txt` specifies FR & EN for site copy)

### Scale
- **Hero**: `64px–84px` desktop (`34px–44px` mobile)
- **Section Heading**: `34px–48px` desktop (`24px–28px` mobile)
- **Card Heading**: `22px–26px`
- **Body**: `16px–20px` (line-height `1.6`)
- **Metadata / Eyebrow**: `11px–14px` (uppercase tracking `1.2px–3px` for eyebrows/buttons)

## 3. Spacing & Grid

- **Scale**: `4, 8, 16, 24, 32, 48, 64, 96` px
- **Desktop (`1440px`)**: `60px` horizontal padding (`1320px` content max-width), 12-column grid, `24px` gutter
- **Tablet (`768px`)**: `24px` horizontal padding, 2-column grid, collapsed menu
- **Mobile (`390px`)**: `20px` horizontal padding, 4-column grid, 1-column cards, fixed bottom tab bar (`Accueil | Explorer | Frise | Visite`)

## 4. Component States & Accessibility (WCAG 2.2 AA)

- **Buttons**: Sharp editorial `2px` radius (`rounded-[2px]`), minimum `44px` height, `focus-visible` outline `3px solid #8EDCE8` with offset.
- **Classification Badges** (never color alone — always text + icon + distinct border/fill):
  - `HISTORIQUE` / `HISTORICAL`: Solid `#D9B66F`, `#101827` text, clock/landmark icon
  - `✦ FUTUR IMAGINÉ` / `✦ IMAGINED FUTURE`: `#101827` fill, `1.5px dashed #8EDCE8` border, `#8EDCE8` text, `✦` icon
  - `PERMANENTE` / `PERMANENT`: `#27364B` fill, `1.5px solid #D9B66F` border, `#D9B66F` text
  - `⏱ ÉPHÉMÈRE` / `⏱ EPHEMERAL`: `#F3F0E8` fill, `#101827` text, `⏱` icon
- **Reduced Motion**: Respect `prefers-reduced-motion` across all transitions and Framer Motion reveals.
