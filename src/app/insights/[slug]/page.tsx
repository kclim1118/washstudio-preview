import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import ArticleToc from "@/components/article-toc";
import { Reveal } from "@/components/reveal";
import { categoryLabel, getArticle, listArticles, tagLabel } from "@/lib/insights";
import { renderMarkdown } from "@/lib/markdown";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export async function generateStaticParams() {
  const articles = await listArticles();
  return articles.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const article = await getArticle(slug);
  if (!article) return {};
  return {
    title: article.title,
    description: article.excerpt,
    alternates: { canonical: `/insights/${slug}` },
    openGraph: {
      title: article.title,
      description: article.excerpt,
      type: "article",
      url: `/insights/${slug}`,
      images: article.coverImage ? [{ url: article.coverImage }] : undefined,
    },
  };
}

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://washstudio.my";

export default async function ArticlePage({ params }: Props) {
  const { slug } = await params;
  const article = await getArticle(slug);
  if (!article) notFound();

  const { html, toc } = renderMarkdown(article.body_md ?? "", article.bodyImages);
  const related = (await listArticles(article.category))
    .filter((item) => item.slug !== article.slug)
    .slice(0, 3);
  const fmt = new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
  const published = fmt.format(new Date(article.publishedAt));
  const modified = article.updatedAt ? fmt.format(new Date(article.updatedAt)) : published;
  const url = `${SITE_URL}/insights/${slug}`;
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        headline: article.title,
        description: article.excerpt,
        datePublished: published,
        dateModified: modified,
        author: { "@type": "Organization", name: article.author || "Wash Studio" },
        publisher: { "@type": "Organization", name: "Wash Studio", url: `${SITE_URL}/` },
        mainEntityOfPage: url,
        articleSection: categoryLabel(article.category),
        ...(article.coverImage ? { image: [`${SITE_URL}${article.coverImage}`] } : {}),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Wash Studio", item: `${SITE_URL}/` },
          { "@type": "ListItem", position: 2, name: "Blog & Articles", item: `${SITE_URL}/blog` },
          { "@type": "ListItem", position: 3, name: article.title, item: url },
        ],
      },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <section className="bg-deep text-white">
        <div className="mx-auto max-w-7xl px-5 pb-20 pt-44 sm:pb-24 sm:pt-52">
          <Link href="/blog" className="font-mono text-xs uppercase tracking-[0.12em] text-cyan hover:text-white">← Back to Blog &amp; Articles</Link>
          <p className="mt-10 text-xs font-bold uppercase tracking-[0.16em] text-cyan">{categoryLabel(article.category)}</p>
          <h1 className="font-display mt-5 max-w-4xl text-balance text-[46px] font-medium leading-[1.02] sm:text-[68px]">{article.title}</h1>
          <p className="mt-7 max-w-2xl text-[18px] leading-relaxed text-white/70">{article.excerpt}</p>
          <p className="mt-8 font-mono text-[13px] text-white/60">By {article.author || "Wash Studio"} · {published}</p>
        </div>
      </section>

      <section className="bg-white py-16 sm:py-24">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 lg:grid-cols-[minmax(0,1fr)_260px] lg:gap-20">
          <article className="min-w-0">
            {article.coverImage && (
              <div className="relative mb-10 aspect-[16/9] overflow-hidden rounded-[22px] bg-mist">
                <Image src={article.coverImage} alt={article.title} fill priority sizes="(min-width: 1024px) 70vw, 100vw" className="object-cover" />
              </div>
            )}
            <div
              className="max-w-[72ch] text-[17px] leading-[1.78] text-muted [&_a]:font-medium [&_a]:text-cyan-deep [&_a]:underline [&_code]:rounded [&_code]:bg-mist [&_code]:px-1.5 [&_code]:py-0.5 [&_h2]:font-display [&_h2]:mb-3 [&_h2]:mt-12 [&_h2]:text-[30px] [&_h2]:font-medium [&_h2]:leading-tight [&_h2]:text-navy [&_h3]:font-display [&_h3]:mb-2 [&_h3]:mt-8 [&_h3]:text-[22px] [&_h3]:font-medium [&_h3]:text-navy [&_li]:mt-2 [&_p]:mt-5 [&_p]:first:mt-0 [&_ul]:mt-5 [&_ul]:list-disc [&_ul]:pl-6 [&_figure]:my-8 [&_figure]:overflow-hidden [&_figure]:rounded-[22px] [&_img]:block [&_img]:w-full [&_figcaption]:mt-3 [&_figcaption]:px-4 [&_figcaption]:text-center [&_figcaption]:text-[13px] [&_figcaption]:text-muted"
              dangerouslySetInnerHTML={{ __html: html }}
            />
            <div className="mt-12 flex flex-wrap gap-2 border-t border-line pt-8">
              {(article.tags ?? []).map((tag) => (
                <span key={tag} className="rounded-full bg-[#eaf4f8] px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.06em] text-cyan-deep">{tagLabel(tag)}</span>
              ))}
            </div>
          </article>

          <aside className="lg:sticky lg:top-28 lg:self-start">
            {toc.length > 0 && (
              <div className="border-t border-line pt-6">
                <p className="text-xs font-bold uppercase tracking-[0.14em] text-cyan-deep">In this article</p>
                <ArticleToc items={toc} />
              </div>
            )}
            {related.length > 0 && (
              <div className="mt-10 border-t border-line pt-6">
                <p className="text-xs font-bold uppercase tracking-[0.14em] text-cyan-deep">More reading</p>
                <ul className="mt-5 space-y-5">
                  {related.map((item) => (
                    <li key={item.slug}>
                      <Link href={`/insights/${item.slug}`} className="group text-[15px] font-medium leading-snug text-navy hover:text-cyan-deep">{item.title}<ArrowUpRight size={14} className="ml-1 inline-block transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" /></Link>
                      <p className="mt-1 text-xs text-muted">{categoryLabel(item.category)}</p>
                    </li>
                  ))}
                </ul>
              </div>
            )}
            <Link href="/contact-us" className="mt-10 inline-flex items-center gap-2 text-sm font-semibold text-cyan-deep hover:text-navy">Book a consultation <ArrowRight size={16} aria-hidden="true" /></Link>
          </aside>
        </div>
      </section>

      <section className="bg-[#eaf4f8] py-20">
        <div className="mx-auto flex max-w-7xl flex-col gap-7 px-5 sm:flex-row sm:items-end sm:justify-between">
          <Reveal>
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-cyan-deep">Ready for your own numbers?</p>
            <h2 className="font-display mt-4 max-w-2xl text-balance text-[40px] leading-tight text-navy sm:text-[56px]">Explore a preliminary investment scenario.</h2>
          </Reveal>
          <Link href="/calculator" className="btn-press inline-flex shrink-0 items-center gap-2 rounded-full bg-navy px-6 py-3.5 font-mono text-[13px] font-bold uppercase tracking-[0.06em] text-white">Try the ROI calculator <ArrowRight size={16} aria-hidden="true" /></Link>
        </div>
      </section>
    </>
  );
}
