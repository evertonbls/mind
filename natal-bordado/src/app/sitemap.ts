import type { MetadataRoute } from "next";
import { site } from "@/config/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/privacidade", "/termos"].map((p) => ({ url: `${site.url}${p}`, changeFrequency: "weekly", priority: p ? 0.2 : 1 }));
}
