import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: siteUrl ?? "http://localhost:3000", changeFrequency: "monthly", priority: 1 }];
}
