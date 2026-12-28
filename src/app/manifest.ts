import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Traballo : le chantier pour vous, le reste pour nous",
    short_name: "Traballo",
    description:
      "Votre site, vos factures, vos rendez-vous et vos clients dans une seule application.",
    start_url: "/",
    scope: "/",
    display: "standalone",
    lang: "fr",
    background_color: "#F4EFE6",
    theme_color: "#1C46B8",
    icons: [
      { src: "/icon-192.png", sizes: "192x192", type: "image/png", purpose: "any" },
      { src: "/icon-192.png", sizes: "192x192", type: "image/png", purpose: "maskable" },
      { src: "/icon-512.png", sizes: "512x512", type: "image/png", purpose: "any" },
      { src: "/icon-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
  };
}
