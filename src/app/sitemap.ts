import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";
import { DISHES } from "@/lib/menu";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: `${SITE_URL}/`,
      lastModified: new Date("2026-12-25"),
      changeFrequency: "weekly",
      priority: 1,
      // Lets Google Images show the food photos for searches like "dosa Ratlam".
      images: DISHES.filter((d) => d.image).map((d) => `${SITE_URL}${d.image}`),
    },
  ];
}
