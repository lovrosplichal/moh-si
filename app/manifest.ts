import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "MOH — serijsko CNC struženje",
    short_name: "MOH",
    start_url: "/",
    display: "browser",
    background_color: "#ffffff",
    theme_color: "#12b0be",
    icons: [
      { src: "/icon.png", sizes: "512x512", type: "image/png" },
      { src: "/apple-icon.png", sizes: "180x180", type: "image/png" },
    ],
  };
}
