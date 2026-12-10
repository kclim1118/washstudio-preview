import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { CategoryFilter } from "@/components/blog/category-filter";
import { PostCard } from "@/components/blog/post-card";
import { Reveal } from "@/components/reveal";
import { categories, categoryLabel, listArticles } from "@/lib/insights";

export const metadata: Metadata = {
  title: "Blog & Articles",
  description: "Practical reading on laundromat investment, site feasibility, equipment and operations from the Wash Studio team.",
  alternates: { canonical: "/blog" },
};

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://washstudio.my";

export default async function BlogPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string }>;
}) {
  const { category } = await searchParams;
  const active = categories.find((item) => item.slug === category)?.slug;
  const posts = await listArticles(active);
  const activeLabel = active ? categoryLabel(active) : null;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Blog",
    name: "Wash Studio Blog & Insights",
    url: `${SITE_URL}/blog`,
    description: "Practical reading on starting and evaluating a self-service laundry business in Malaysia.",
    publisher: { "@type": "Organization", name: "Wash Studio", url: `${SITE_URL}/` },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <section className="bg-white">
        <div className="mx-auto w-full max-w-7xl px-5 pb-6 pt-40 sm:px-8 sm:pb-8 sm:pt-44 lg:pt-48">
          <Reveal>
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-cyan-deep">Wash Studio / Journal</p>
            <h1 className="font-display mt-6 max-w-4xl text-balance text-[clamp(2.75rem,6vw,5rem)] font-medium leading-[1.01] tracking-[-0.04em] text-navy">
              Blog &amp; Articles
            </h1>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-7 max-w-2xl text-balance text-[19px] leading-[1.5] text-muted sm:text-[21px]">
              Research, guides and points of view on site selection, the numbers, the equipment and the details that make a self-service laundry work.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="bg-white">
        <div className="mx-auto w-full max-w-7xl px-5 pb-20 sm:px-8 sm:pb-28">
          <div className="flex flex-col gap-4 pt-2 sm:flex-row sm:items-center sm:justify-between">
            <CategoryFilter categories={categories} active={active} />
            <p className="shrink-0 text-sm text-faint">
              {activeLabel ? `${posts.length} in ${activeLabel}` : `${posts.length} article${posts.length === 1 ? "" : "s"}`}
            </p>
          </div>

          {posts.length > 0 ? (
            <div className="mt-10 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
              {posts.map((post, index) => (
                <Reveal key={post.slug} delay={Math.min(index * 0.05, 0.2)}>
                  <PostCard article={post} priority={index < 3} />
                </Reveal>
              ))}
            </div>
          ) : (
            <div className="mt-10 py-16 text-center">
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-cyan-deep">Coming soon</p>
              <h2 className="font-display mx-auto mt-3 max-w-xl text-balance text-[clamp(1.75rem,4vw,2.5rem)] font-medium leading-[1.05] text-navy">
                {activeLabel ? `No articles in ${activeLabel} yet.` : "The first article is on its way."}
              </h2>
              <p className="mx-auto mt-3 max-w-md text-muted">
                New guides and research will appear here as soon as they&apos;re published.
              </p>
            </div>
          )}
        </div>
      </section>

      <section className="bg-[#eaf4f8] py-20">
        <div className="mx-auto flex max-w-7xl flex-col gap-7 px-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-cyan-deep">Ready for your own numbers?</p>
            <h2 className="font-display mt-4 max-w-2xl text-balance text-[40px] leading-tight text-navy sm:text-[56px]">Explore a preliminary investment scenario.</h2>
          </div>
          <Link href="/calculator" className="btn-press inline-flex shrink-0 items-center gap-2 rounded-full bg-navy px-6 py-3.5 font-mono text-[13px] font-bold uppercase tracking-[0.06em] text-white">
            Try the ROI calculator <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>
      </section>
    </>
  );
}
