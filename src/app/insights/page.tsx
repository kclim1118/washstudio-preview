import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/reveal";
import { categoryLabel, listArticles, tagLabel } from "@/lib/insights";

export const metadata: Metadata = {
  title: "Insights",
  description: "Wash Studio articles and practical reading about starting and evaluating a self-service laundry business.",
  alternates: { canonical: "/insights" },
};

export default async function InsightsPage() {
  const articles = await listArticles();

  return (
    <>
      <section className="bg-deep text-white">
        <div className="mx-auto max-w-7xl px-5 pb-20 pt-44 sm:pb-24 sm:pt-52">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-cyan">Insights / Wash Studio reading</p>
          <h1 className="font-display mt-5 max-w-4xl text-balance text-[54px] font-medium leading-[1.01] sm:text-[82px]">Think Before You Build.</h1>
          <p className="mt-7 max-w-2xl text-[18px] leading-relaxed text-white/70">Start with the questions behind a laundromat investment: the site, the numbers, the equipment and the customer experience.</p>
        </div>
      </section>
      <section className="bg-white py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-5">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div><p className="text-xs font-bold uppercase tracking-[0.16em] text-cyan-deep">Articles</p><h2 className="font-display mt-4 text-[42px] font-medium leading-tight text-navy sm:text-[58px]">From the Wash Studio archive.</h2></div>
            <p className="max-w-sm text-sm leading-relaxed text-muted">Practical reading on site, numbers, equipment and operations — written for people who want to decide with evidence.</p>
          </div>
          {articles.length === 0 ? (
            <p className="mt-12 rounded-[22px] border border-[#d7e2ea] bg-[#f8fbfd] p-9 text-muted">No articles published yet.</p>
          ) : (
            <div className="mt-12 grid gap-4 lg:grid-cols-2">
              {articles.map((article, index) => (
                <Reveal key={article.slug} className="h-full">
                  <Link href={`/insights/${article.slug}`} className="group flex h-full min-h-[340px] flex-col overflow-hidden rounded-[22px] border border-[#d7e2ea] bg-[#f8fbfd] transition-colors hover:bg-[#eaf4f8] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan">
                    {article.coverImage && (
                      <div className="relative aspect-[16/7] w-full overflow-hidden bg-mist">
                        <Image src={article.coverImage} alt="" fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
                      </div>
                    )}
                    <div className="flex flex-1 flex-col p-7 sm:p-9">
                      <div className="flex items-center justify-between gap-4">
                        <p className="text-xs font-bold uppercase tracking-[0.14em] text-cyan-deep">{categoryLabel(article.category)}</p>
                        <span className="font-mono text-xs text-muted">0{index + 1}</span>
                      </div>
                      <h3 className="font-display mt-8 max-w-xl text-balance text-[32px] font-medium leading-[1.08] text-navy sm:text-[38px]">{article.title}</h3>
                      <p className="mt-5 max-w-xl text-[16px] leading-relaxed text-muted">{article.excerpt}</p>
                      <div className="mt-5 flex flex-wrap gap-2">
                        {(article.tags ?? []).map((tag) => (
                          <span key={tag} className="rounded-full bg-white px-3 py-1 font-mono text-[11px] uppercase tracking-[0.06em] text-muted">{tagLabel(tag)}</span>
                        ))}
                      </div>
                      <span className="mt-auto inline-flex items-center gap-2 pt-8 text-sm font-semibold text-cyan-deep">Read article <ArrowUpRight size={18} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" /></span>
                    </div>
                  </Link>
                </Reveal>
              ))}
            </div>
          )}
        </div>
      </section>
      <section className="bg-[#eaf4f8] py-20">
        <div className="mx-auto flex max-w-7xl flex-col gap-7 px-5 sm:flex-row sm:items-end sm:justify-between">
          <div><p className="text-xs font-bold uppercase tracking-[0.16em] text-cyan-deep">Ready for your own numbers?</p><h2 className="font-display mt-4 max-w-2xl text-balance text-[40px] leading-tight text-navy sm:text-[56px]">Explore a preliminary investment scenario.</h2></div>
          <Link href="/calculator" className="btn-press inline-flex shrink-0 items-center gap-2 rounded-full bg-navy px-6 py-3.5 font-mono text-[13px] font-bold uppercase tracking-[0.06em] text-white">Try the ROI calculator <ArrowRight size={16} aria-hidden="true" /></Link>
        </div>
      </section>
    </>
  );
}
