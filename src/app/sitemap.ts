import type { MetadataRoute } from "next";

const BASE = "https://aevora.technology";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const routes = [
    "",
    "about",
    "services",
    "solutions",
    "technologies",
    "work",
    "industries",
    "pricing",
    "process",
    "careers",
    "blog",
    "contact",
    "iso-compliance",
    "privacy-policy",
    "data-security",
    "code-security",
    "development-sop",
    "internal-audit",
    "quality-policy",
    "information-security-policy",
    "business-continuity",
    "data-retention-policy",
    "acceptable-use-policy",
    "supplier-security-policy",
  ];

  return routes.map((route) => ({
    url: `${BASE}${route === "" ? "" : `/${route}`}`,
    lastModified: now,
    changeFrequency: "weekly" as const,
    priority: route === "" ? 1 : route === "services" || route === "work" ? 0.9 : 0.6,
  }));
}
