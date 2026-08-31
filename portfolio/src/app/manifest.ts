import type { MetadataRoute } from "next";
import { identity } from "@/lib/content";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${identity.name} — Portfolio`,
    short_name: identity.name,
    description: identity.focusLine,
    start_url: "/",
    display: "standalone",
    background_color: "#4a413c",
    theme_color: "#4a413c",
    icons: [
      { src: "/icon", sizes: "32x32", type: "image/png" },
      { src: "/apple-icon", sizes: "180x180", type: "image/png" },
    ],
  };
}
