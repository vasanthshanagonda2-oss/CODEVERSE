import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Codeverse - Learn, Build, Grow",
    short_name: "Codeverse",
    description: "Learn programming, practice coding, build projects and grow your developer skills.",
    start_url: "/",
    scope: "/",
    display: "standalone",
    orientation: "any",
    background_color: "#0b1020",
    theme_color: "#10b981",
    categories: ["education", "productivity", "developer tools"],
    icons: [{ src: "/icon.svg", sizes: "any", type: "image/svg+xml", purpose: "any" }],
  };
}
