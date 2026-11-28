import type { MetadataRoute } from "next";
import { SITE_CONFIG } from "@/data/navigation";

export const dynamic = "force-static";

const ROUTES = [
  "",
  "/services/",
  "/solutions/",
  "/projects/",
  "/about/",
  "/contact/",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = SITE_CONFIG.url.replace(/\/$/, "");
  const lastModified = new Date();

  return ROUTES.map((route, idx) => ({
    url: `${baseUrl}${route || "/"}`,
    lastModified,
    changeFrequency: "monthly",
    priority: idx === 0 ? 1.0 : 0.8,
  }));
}
