import type { MetadataRoute } from "next";
import { publicPages } from "@/lib/pages";
import { absoluteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return publicPages.map((page) => ({
    url: absoluteUrl(page.path),
    ...(page.lastModified ? { lastModified: page.lastModified } : {}),
    changeFrequency: "monthly",
    priority: page.priority,
  }));
}
