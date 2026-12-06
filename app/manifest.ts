import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Szymon Jurkun",
    short_name: "SJ",
    description: "Strony internetowe dla firm - Szymon Jurkun",
    start_url: "/",
    display: "standalone",
    background_color: "#f2ede2",
    theme_color: "#8a2e2a",
    icons: [
      {
        src: "/icon-192.png",
        sizes: "192x192",
        type: "image/png",
      },
      {
        src: "/icon-512.png",
        sizes: "512x512",
        type: "image/png",
      },
    ],
  };
}
