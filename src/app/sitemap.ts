import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: site.url,
      lastModified: new Date(site.updated),
      changeFrequency: "monthly",
      priority: 1,
      images: [`${site.url}/Headshot.png`],
    },
    {
      url: `${site.url}/llms.txt`,
      lastModified: new Date(site.updated),
      changeFrequency: "monthly",
      priority: 0.5,
    },
  ];
}
