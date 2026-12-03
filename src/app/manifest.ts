import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "HUMANITY 2046 — Le musée des réussites de l’Humanité",
    short_name: "HUMANITY 2046",
    description:
      "Musée numérique des réussites de l’Humanité, 2006–2046. Accessible, bilingue et consultable hors connexion.",
    start_url: "/",
    display: "standalone",
    background_color: "#101827",
    theme_color: "#101827",
    lang: "fr",
    icons: [
      { src: "/icons/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icons/icon-512.png", sizes: "512x512", type: "image/png" },
      { src: "/icons/icon-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
  };
}
