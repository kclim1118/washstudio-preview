import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/reveal";
import { RollingText } from "@/components/rolling-text";
import { Process } from "@/components/process";

export const metadata: Metadata = {
  title: "Advisory & Roadmap",
  description:
    "From first review to launch day — Wash Studio's advisory roadmap: goals, site evaluation, strategy, design, certified build and launch support.",
  alternates: { canonical: "/advisory" },
};

const START_STEPS = [
  {
    n: "01",
    t: "Understand your goals",
    d: "Clarify your investment objectives, budget, timeline and long-term plans.",
  },
  {
    n: "02",
    t: "Evaluate the opportunity",
    d: "Assess the proposed location, catchment, competitors and investment level.",
  },
  {
    n: "03",
    t: "Recommend the strategy",
    d: "Determine whether an independent Premium or Smart setup fits best — 100% profit, zero royalties.",
  },
  {
    n: "04",
    t: "Build with confidence",
    d: "Move from planning and design through certified build, launch and ongoing support.",
  },
];

const ROADMAP_STEPS = [
  {
    n: "01",
    t: "Business consultation",
    d: "We begin with your goals, budget, proposed location and long-term plan.",
  },
  {
    n: "02",
    t: "Business strategy",
    d: "We recommend the Premium or Smart path that best supports your objectives.",
  },
  {
    n: "03",
    t: "Site evaluation",
    d: "We review visibility, access, catchment, competitors and utilities.",
  },
  {
    n: "04",
    t: "Planning & design",
    d: "We plan customer flow, machine mix, ST-certified gas and IoT cashless systems.",
  },
  {
    n: "05",
    t: "Project delivery",
    d: "Our team coordinates installation, testing and commissioning.",
  },
  {
    n: "06",
    t: "Launch & support",
    d: "We prepare you for opening and keep supporting the business afterwards.",
  },
];

const CARD_THEMES = [
  {
    base: "border-transparent bg-cyan hover:bg-yellow",
    title: "text-white group-hover:text-navy",
    num: "text-white/60 group-hover:text-navy/50",
    desc: "text-white/70 group-hover:text-navy/60",
  },
  {
    base: "border-transparent bg-yellow hover:bg-navy",
    title: "text-navy group-hover:text-yellow",
    num: "text-navy/50 group-hover:text-yellow/60",
    desc: "text-navy/60 group-hover:text-yellow/70",
  },
  {
    base: "border-transparent bg-navy hover:bg-white",
    title: "text-white group-hover:text-navy",
    num: "text-white/60 group-hover:text-navy/50",
    desc: "text-white/70 group-hover:text-navy/60",
  },
  {
    base: "border-transparent bg-white hover:bg-navy",
    title: "text-navy group-hover:text-white",
    num: "text-navy/50 group-hover:text-white/60",
    desc: "text-navy/60 group-hover:text-white/70",
  },
];

export default function AdvisoryPage() {
  return (
    <>
      {/* Hero + start here — one dark flow */}
      <section className="relative w-full overflow-hidden bg-deep">
        <div className="absolute inset-0" aria-hidden="true">
          <Image
            src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2400&auto=format&fit=crop"
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover object-center"
          />
          <div className="absolute inset-0 bg-deep/40" />
          <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/25 to-transparent" />
        </div>
        <div className="relative z-10 mx-auto max-w-7xl px-5 pb-20 pt-44 sm:pb-24 sm:pt-52">
          <div>
            <p className="rise-in text-xs font-bold uppercase tracking-[0.16em] text-white">
              Wash Studio advisory
            </p>
            <h1 className="rise-in font-display mt-4 max-w-4xl text-balance text-[52px] font-medium leading-[1.0] tracking-[-0.03em] text-white sm:text-[76px]">
              Advisory &amp; Roadmap
            </h1>
            <p className="rise-in font-display mt-6 max-w-md text-[17px] font-medium leading-relaxed tracking-[-0.01em] text-white/75" style={{ animationDelay: "80ms" }}>
              A clear roadmap from first review to launch day — built around your
              goals, budget and site.
            </p>
          </div>

          <div className="mt-20 grid gap-12 lg:mt-24 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
            <Reveal className="lg:sticky lg:top-28 lg:self-start">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-cyan">
                Start here
              </p>
              <h2 className="font-display mt-4 text-balance text-[30px] font-medium leading-[1.05] tracking-[-0.02em] text-white sm:text-[40px]">
                Every successful laundromat starts with a good plan.
              </h2>
            <p className="mt-5 max-w-md leading-relaxed text-white/75">
              Most people begin by comparing machines or requesting quotations. We begin
              with the business you want to build — your budget, goals, location and
              growth plans all shape the right solution.
            </p>
            <Link
              href="/#book"
              className="btn-press btn-roll mt-6 inline-flex items-center gap-2 rounded-full bg-yellow px-6 py-3.5 font-mono text-[13px] font-bold uppercase tracking-[0.08em] text-navy"
            >
              <span className="btn-roll-text">
                <RollingText text="Free consultation" />
              </span>
              <ArrowRight size={15} />
            </Link>
          </Reveal>

          <div className="grid gap-4 sm:grid-cols-2">
            {START_STEPS.map((s, i) => {
              const th = CARD_THEMES[[0, 1, 1, 0][i] ?? 0];
              return (
                <Reveal key={s.n} delay={Math.min(i * 0.06, 0.18)} className="h-full">
                  <div
                    className={`group flex h-full min-h-[240px] flex-col rounded-[20px] border p-6 transition-colors duration-200 ${th.base}`}
                  >
                    <div>
                      <p className={`font-mono text-xs font-bold tracking-[0.08em] ${th.num}`}>
                        {s.n}
                      </p>
                      <h2
                        className={`font-display mt-4 text-[30px] font-medium leading-[1.05] tracking-[-0.02em] ${th.title}`}
                      >
                        {s.t}
                      </h2>
                    </div>
                    <p className={`mt-auto pt-6 text-[15px] font-medium ${th.desc}`}>{s.d}</p>
                  </div>
                </Reveal>
              );
            })}
          </div>
          </div>
        </div>
      </section>

      {/* How it works — centered with 3x2 cards */}
      <section className="w-full bg-white py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-5">
          <Reveal>
            <div className="relative overflow-hidden rounded-[32px] bg-gradient-to-br from-[#0b233a] via-[#0a4a6e] to-[#009bd6] px-5 py-16 sm:px-10 sm:py-20 lg:p-16">
              <div
                aria-hidden="true"
                className="absolute inset-0"
                style={{
                  backgroundImage:
                    "linear-gradient(rgba(255,255,255,0.07) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.07) 1px, transparent 1px)",
                  backgroundSize: "72px 72px",
                }}
              />
              <div className="relative">
                <Reveal className="mx-auto max-w-3xl text-center">
                  <p className="text-xs font-bold uppercase tracking-[0.16em] text-white/85">
                    How it works
                  </p>
                  <h2 className="font-display mt-4 text-balance text-[44px] font-medium leading-[1.02] tracking-[-0.03em] text-white sm:text-[64px]">
                    A clear process. A more confident investment.
                  </h2>
                  <p className="mx-auto mt-4 max-w-xl leading-relaxed text-white/75">
                    From your first review to your first customer, every phase is mapped to
                    protect your capital.
                  </p>
                </Reveal>

                <div className="mx-auto mt-16 grid max-w-6xl gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {ROADMAP_STEPS.map((s, i) => {
                    const th = CARD_THEMES[[2, 1, 3, 3, 2, 1][i] ?? 0];
                    return (
                      <Reveal key={s.n} delay={Math.min(i * 0.06, 0.18)} className="h-full">
                        <div
                          className={`group flex h-full min-h-[240px] flex-col rounded-[20px] border p-6 transition-colors duration-200 ${th.base}`}
                        >
                          <div>
                            <p className={`font-mono text-xs font-bold tracking-[0.08em] ${th.num}`}>
                              {s.n}
                            </p>
                            <h3
                              className={`font-display mt-4 text-[30px] font-medium leading-[1.05] tracking-[-0.02em] ${th.title}`}
                            >
                              {s.t}
                            </h3>
                          </div>
                          <p className={`mt-auto pt-6 text-[15px] font-medium ${th.desc}`}>{s.d}</p>
                        </div>
                      </Reveal>
                    );
                  })}
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <Process />
    </>
  );
}
