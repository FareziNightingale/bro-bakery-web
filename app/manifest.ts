import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    id: "/",

    name: "BRO Bakery & Cake",

    short_name: "BRO Bakery",

    description:
      "BRO Bakery & Cake menyediakan roti fresh, cake premium, snack box, hampers, dan berbagai produk bakery berkualitas di Jakarta Barat.",

    start_url: "/",

    scope: "/",

    display: "standalone",

    orientation: "portrait",

    background_color: "#fff7ea",

    theme_color: "#7a2f08",

    categories: [
      "food",
      "shopping",
      "business",
    ],

    lang: "id",

    icons: [
      {
        src: "/icons/icon-192.png",
        sizes: "192x192",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/icons/icon-512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/icons/icon-512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "maskable",
      },
    ],
  };
}