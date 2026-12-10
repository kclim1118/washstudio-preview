import type { MetadataRoute } from "next";
import { equipmentPages } from "@/lib/equipment-pages";
import { servicePages } from "@/lib/service-pages";
import { listArticles } from "@/lib/insights";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  return [
    {
      url: "https://washstudio.my/",
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: "https://washstudio.my/advisory",
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.8,
    },
    ...["independent-setup", "franchise-opportunity", "site-feasibility"].map((path) => ({
      url: `https://washstudio.my/${path}`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    ...equipmentPages.map(({ slug }) => ({
      url: `https://washstudio.my/equipment/${slug}`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
    ...servicePages.map(({ slug }) => ({
      url: `https://washstudio.my/services/${slug}`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    {
      url: "https://washstudio.my/calculator",
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.8,
    },
    ...["about", "principal-consultant", "case-studies", "case-studies/light-industrial", "insights", "blog", "contact"].map((path) => ({
      url: `https://washstudio.my/${path}`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    ...(await listArticles()).map((article) => ({
      url: `https://washstudio.my/insights/${article.slug}`,
      lastModified: new Date(article.updatedAt || article.publishedAt),
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
  ];
}
