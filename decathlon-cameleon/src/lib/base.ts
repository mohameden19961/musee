/**
 * The app is mounted inside the museum site (https://humanity-2046-beta.vercel.app) at this path
 * through a Vercel multi-zone rewrite. next/link and the router add it automatically;
 * raw fetch() calls and links back to the museum must use it explicitly.
 */
export const BASE_PATH = "/decathlon";

/** Site du musée (thème national Nuit de l'Info 2026), lien "Retour au musée". */
export const MUSEUM_URL = "https://humanity-2046-beta.vercel.app";
