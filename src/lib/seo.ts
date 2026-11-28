import type { Metadata } from "next";
import { SITE_CONFIG } from "@/data/navigation";

interface BuildMetadataOptions {
  title: string;
  description: string;
  path?: string;
  keywords?: string[];
}

export function buildPageMetadata({
  title,
  description,
  path = "/",
  keywords = [],
}: BuildMetadataOptions): Metadata {
  const normalizedPath = path.startsWith("/") ? path : `/${path}`;
  const canonicalUrl = `${SITE_CONFIG.url.replace(/\/$/, "")}${normalizedPath}`;
  const isHome = normalizedPath === "/";
  const fullTitle = isHome
    ? `${SITE_CONFIG.name} | ${SITE_CONFIG.tagline}`
    : `${title} | ${SITE_CONFIG.name}`;

  return {
    title: isHome
      ? { absolute: `${SITE_CONFIG.name} | ${SITE_CONFIG.tagline}` }
      : title,
    description,
    keywords: [
      "Lekka Analytics",
      "Data Analytics",
      "Business Intelligence",
      "Customer Behaviour Analytics",
      "Funnel Optimization",
      "Snowflake",
      "Python",
      "SQL",
      "Generative AI",
      "RAG Solutions",
      "AI Agents",
      "Data Engineering",
      ...keywords,
    ],
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      type: "website",
      locale: "en_US",
      url: canonicalUrl,
      siteName: SITE_CONFIG.name,
      title: fullTitle,
      description,
      images: [
        {
          url: "/og-image.svg",
          width: 1200,
          height: 630,
          alt: `${SITE_CONFIG.name} — ${SITE_CONFIG.tagline}`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: ["/og-image.svg"],
    },
  };
}
