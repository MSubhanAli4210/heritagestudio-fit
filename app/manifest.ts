import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Heritage Studio",
    short_name: "Heritage",
    description:
      "Custom hoodies, sweatshirts, and printed apparel at Heritage Studio.",
    start_url: "/",
    display: "standalone",
    background_color: "#f3eee6",
    theme_color: "#1d1a16",
    icons: [
      {
        src: "/icons/HS%20Logo%20mark%20b.png",
        sizes: "512x512",
        type: "image/png",
      },
    ],
  };
}
