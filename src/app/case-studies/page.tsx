import type { Metadata } from "next";
import Image from "next/image";
import { ArrowRight, Download } from "lucide-react";
import { cases } from "@/components/cases";
import { Reveal } from "@/components/reveal";
import { RollingText } from "@/components/rolling-text";

export const metadata: Metadata = {
  title: "Case Studies",
  description: "Explore four Wash Studio outlet stories and download each case study presentation. See how site, competition and customer experience shaped each outlet.",
  alternates: { canonical: "/case-studies" },
};

export default function CaseStudiesPage() {
  return (
    <>
      <section className="bg-deep text-white">
        <div className="mx-auto max-w-7xl px-5 pb-20 pt-44 sm:pb-24 sm:pt-52">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-cyan">Case studies / four operating stories</p>
          <h1 className="font-display mt-5 max-w-4xl text-balance text-[50px] font-medium leading-[1.01] sm:text-[76px]">Different sites. Different decisions.</h1>
          <p className="mt-7 max-w-2xl text-[18px] leading-relaxed text-white/70">Location, positioning and service choices shaped each of these outlets. Explore the stories and download the original presentations. These are examples to study, not returns to expect.</p>
        </div>
      </section>
      <section className="bg-[#eaf4f8] py-16 sm:py-24">
        <div className="mx-auto grid max-w-7xl gap-6 px-5 lg:grid-cols-2">
          {cases.map((item, index) => (
            <Reveal key={item.place} className="h-full">
              <article className="flex h-full flex-col overflow-hidden rounded-[24px] bg-white shadow-[0_18px_60px_rgba(11,35,58,0.06)]">
                <div className="relative aspect-[16/9] overflow-hidden bg-mist">
                  <Image src={item.image} alt={item.imageAlt} fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
                  <span className="absolute left-5 top-5 rounded-full bg-deep/85 px-3 py-1.5 font-mono text-xs text-white">0{index + 1} / 04</span>
                </div>
                <div className="flex flex-1 flex-col p-7 sm:p-9">
                  <p className="text-xs font-bold uppercase tracking-[0.14em] text-cyan-deep">{item.place}</p>
                  <h2 className="font-display mt-5 max-w-xl text-[34px] font-medium leading-[1.08] text-navy sm:text-[42px]">{item.title}</h2>
                  <p className="mt-5 max-w-xl text-[16px] leading-relaxed text-muted">{item.story}</p>
                  {index === 0 && (
                    <a href="/case-studies/light-industrial" className="btn-press btn-roll group mt-6 inline-flex w-fit items-center gap-1.5 rounded-lg bg-cyan py-2.5 pl-5 pr-3.5 font-mono text-[13px] font-bold uppercase tracking-[0.08em] text-white">
                      <span className="btn-roll-text">
                        <RollingText text="Read the full case study" />
                      </span>
                      <span className="relative inline-flex h-4 w-4 items-center justify-center overflow-hidden" aria-hidden="true">
                        <ArrowRight size={15} className="absolute transition-[translate,opacity] duration-500 ease-[0.16,1,0.3,1] group-hover:translate-x-5 group-hover:opacity-0" />
                        <ArrowRight size={15} className="absolute -translate-x-5 opacity-0 transition-[translate,opacity] duration-500 ease-[0.16,1,0.3,1] group-hover:translate-x-0 group-hover:opacity-100" />
                      </span>
                    </a>
                  )}
                  <div className="mt-auto flex flex-wrap items-end justify-between gap-5 pt-9">
                    <div><p className="font-display text-[48px] font-medium leading-none text-cyan-deep">{item.figure}</p><p className="mt-2 text-sm text-muted">{item.measure}</p></div>
                    <p className="max-w-[230px] text-xs leading-relaxed text-muted">{item.caveat}</p>
                  </div>
                  <a href={item.presentation} download={item.downloadName} aria-label={`Download ${item.place} case study presentation (PowerPoint)`} className="mt-8 inline-flex items-center justify-between gap-3 border-t border-line pt-5 text-sm font-semibold text-cyan-deep hover:text-navy focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan"><span>Download presentation <span className="font-normal text-muted">· PowerPoint</span></span><Download size={18} aria-hidden="true" /></a>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
        <p className="mx-auto mt-10 max-w-7xl px-5 text-xs leading-relaxed text-muted">Case details and gross sales are operator-supplied. Sales growth is not profit; these examples do not isolate the effect of consultancy or guarantee another outlet’s performance.</p>
      </section>
    </>
  );
}
