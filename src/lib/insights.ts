import fs from "node:fs";
import path from "node:path";
import taxonomy from "../../config/taxonomy.json";
import type { ArticleImage } from "./markdown";

/** Article data access — one JSON file per article in data/articles/.
 * The CMS writes these files; pages read them at build time. Swap the source
 * (env ARTICLES_DIR) without touching any page. */

export interface Article {
  slug: string;
  title: string;
  excerpt: string;
  body_md: string;
  bodyImages?: ArticleImage[] | null;
  category: string;
  tags: string[];
  coverImage?: string | null;
  author: string;
  publishedAt: string;
  updatedAt?: string | null;
}

export interface TaxonomyItem {
  label: string;
  slug: string;
}

export const categories: TaxonomyItem[] = taxonomy.categories;
export const tags: TaxonomyItem[] = taxonomy.tags;

const DATA_DIR = process.env.ARTICLES_DIR ?? path.join(process.cwd(), "data", "articles");

function readAll(): Article[] {
  if (!fs.existsSync(/* turbopackIgnore: true */ DATA_DIR)) return [];
  const seen = new Set<string>();
  return fs
    .readdirSync(/* turbopackIgnore: true */ DATA_DIR, { withFileTypes: true })
    .filter((entry) => entry.isFile() && entry.name.endsWith(".json"))
    .map((entry) => {
      const file = entry.name;
      const articlePath = path.join(/* turbopackIgnore: true */ DATA_DIR, file);
      const article = JSON.parse(fs.readFileSync(/* turbopackIgnore: true */ articlePath, "utf8")) as Article;
      if (!article.slug) throw new Error(`article in ${file} has no slug`);
      if (seen.has(article.slug)) throw new Error(`duplicate article slug "${article.slug}" in ${file}`);
      seen.add(article.slug);
      return article;
    })
    .sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));
}

export async function listArticles(category?: string): Promise<Article[]> {
  const all = readAll();
  return category ? all.filter((article) => article.category === category) : all;
}

export async function getArticle(slug: string): Promise<Article | null> {
  const file = path.join(DATA_DIR, `${slug}.json`);
  if (!fs.existsSync(/* turbopackIgnore: true */ file)) return null;
  return JSON.parse(fs.readFileSync(/* turbopackIgnore: true */ file, "utf8")) as Article;
}

export const categoryLabel = (slug: string): string =>
  categories.find((item) => item.slug === slug)?.label ?? slug;

export const tagLabel = (slug: string): string =>
  tags.find((item) => item.slug === slug)?.label ?? slug;

/** Reading time for blog cards, based on the markdown body word count. */
export function readingTime(article: Article): number {
  const body = (article.body_md ?? "").replace(/\[\[img:\d+\]\]/g, "");
  const words = body.trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.ceil(words / 220));
}

export function formatArticleDate(value: string): string {
  return new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(value));
}
