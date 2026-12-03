#!/usr/bin/env node
/**
 * HUMANITY 2046 — détecte les photos déposées dans public/images/.
 *
 * Écrit src/lib/generated/available-photos.ts : la liste des chemins
 * public (ex. "/images/hero-museum.webp") réellement présents.
 * ImagePlaceholder affiche la photo si elle y figure, sinon l'illustration
 * SVG de public/images/illustrations/.
 *
 * Écrit aussi public/precache.json (illustrations, icônes, photos) que le
 * service worker met en cache pour la visite hors connexion.
 *
 * Lancé automatiquement avant `npm run dev` et `npm run build`.
 */
import { existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const IMAGES = join(ROOT, "public", "images");
const OUT_DIR = join(ROOT, "src", "lib", "generated");
const OUT = join(OUT_DIR, "available-photos.ts");

const PHOTO = /\.(webp|avif|jpe?g|png)$/i;
const photos = existsSync(IMAGES)
  ? readdirSync(IMAGES, { withFileTypes: true })
      .filter((e) => e.isFile() && PHOTO.test(e.name))
      .map((e) => `/images/${e.name}`)
      .sort()
  : [];

const content = `// Fichier généré par scripts/sync-images.mjs — ne pas modifier à la main.
export const AVAILABLE_PHOTOS: ReadonlySet<string> = new Set<string>(${JSON.stringify(photos, null, 2)});
`;

mkdirSync(OUT_DIR, { recursive: true });
const previous = existsSync(OUT) ? readFileSync(OUT, "utf8") : "";
if (previous !== content) writeFileSync(OUT, content);

// Offline support: the service worker (public/sw.js) precaches these files.
const listDir = (dir, prefix) =>
  existsSync(dir)
    ? readdirSync(dir, { withFileTypes: true })
        .filter((e) => e.isFile() && /\.(svg|png|webp|avif|jpe?g)$/i.test(e.name))
        .map((e) => `${prefix}/${e.name}`)
    : [];
const precache = [
  ...listDir(join(IMAGES, "illustrations"), "/images/illustrations"),
  ...listDir(join(ROOT, "public", "icons"), "/icons"),
  ...photos,
].sort();
writeFileSync(join(ROOT, "public", "precache.json"), `${JSON.stringify(precache, null, 2)}\n`);

console.log(`sync-images : ${photos.length} photo(s) détectée(s) dans public/images/`);
