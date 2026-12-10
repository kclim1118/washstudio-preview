"use client";

import { useEffect, useRef } from "react";
import { useReducedMotion } from "motion/react";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { RollingText } from "./rolling-text";

function useCountUp(target: number, decimals = 0, duration = 1650) {
  const ref = useRef<HTMLSpanElement>(null);
  const reduce = useReducedMotion();
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const fmt = (v: number) =>
      decimals > 0 ? v.toFixed(decimals) : Math.round(v).toLocaleString("en-US");
    el.textContent = fmt(target);
    if (reduce) return;
    let raf = 0;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        obs.disconnect();
        const start = performance.now();
        const tick = (now: number) => {
          const t = Math.min((now - start) / duration, 1);
          el.textContent = fmt((1 - Math.pow(1 - t, 3)) * target);
          if (t < 1) raf = requestAnimationFrame(tick);
        };
        raf = requestAnimationFrame(tick);
      },
      { threshold: 0.4 }
    );
    obs.observe(el);
    return () => {
      obs.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [target, decimals, duration, reduce]);
  return ref;
}

// Illustrative placeholders — replace with audited figures when ready.
const roiYearly = [
  { year: "2021", v: 42.5 },
  { year: "2022", v: 46.8 },
  { year: "2023", v: 49.2 },
  { year: "2024", v: 54.6 },
  { year: "2025", v: 59.4 },
  { year: "2026", v: 31.8 },
];

function AvgRoi() {
  const ref = useCountUp(31.8, 1);
  return (
    <span ref={ref}>
      31.8
    </span>
  );
}

function CapitalCount() {
  const ref = useCountUp(36, 0);
  return <span ref={ref}>36</span>;
}

export default function Hero() {
  return (
    <section className="relative w-full overflow-hidden">
      <div className="relative z-10 mx-auto max-w-7xl px-5 pb-52 pt-44 sm:pt-52">
        {/* Headline */}
        <div className="mx-auto max-w-3xl text-center">
          <p className="rise-in text-xs font-bold uppercase tracking-[0.16em] text-white">
            Independent setup & Wash Studio franchise
          </p>
          <h1 className="hero-title-enter font-display mx-auto mt-3 max-w-3xl text-balance text-[52px] font-medium leading-[1.0] tracking-[-0.03em] text-white sm:text-[76px]">
            Laundromats that pay <br className="hidden sm:block" />for themselves.
          </h1>
          <p className="rise-in font-display mx-auto mt-8 max-w-md text-[17px] font-medium leading-relaxed tracking-[-0.01em] text-white/75" style={{ animationDelay: "160ms" }}>
            Site feasibility, right-sized equipment and launch support for the path that fits your investment.
          </p>
          <div className="rise-in mt-10 flex flex-wrap items-center justify-center gap-3" style={{ animationDelay: "240ms" }}>
            <a
              href="#book"
              className="btn-press btn-roll inline-flex items-center gap-2 rounded-full bg-yellow px-6 py-3.5 font-mono text-[13px] font-bold uppercase tracking-[0.08em] text-navy"
            >
              <span className="btn-roll-text">
                <RollingText text="Book a Consultation" />
              </span>
              <ArrowRight size={15} />
            </a>
            <a
              href="#start"
              className="btn-press btn-roll inline-flex items-center gap-2 rounded-full bg-cyan px-6 py-3.5 font-mono text-[13px] font-bold uppercase tracking-[0.08em] text-white"
            >
              <span className="btn-roll-text">
                <RollingText text="Explore your options" />
              </span>
              <ArrowRight size={15} />
            </a>
          </div>
        </div>

        {/* Bottom row: 3 rectangles */}
        <div className="mt-16 grid gap-4 md:grid-cols-3 lg:mt-20">
          {/* Box 1: capital guided (takes outlets spot) */}
          <a
            href="#book"
            className="hero-card-enter group flex min-h-[240px] flex-col justify-between rounded-[20px] bg-navy p-6 text-white transition-colors duration-200 hover:bg-white hover:text-navy"
          >
            <div>
              <p className="font-display text-[30px] font-medium leading-[1.05] tracking-[-0.02em]">
                RM <CapitalCount />M+ Capital Guided
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                <span className="rounded-full bg-white px-3 py-1.5 text-[12px] font-semibold text-navy transition-colors duration-200 group-hover:bg-navy group-hover:text-white">
                  Independent path
                </span>
                <span className="rounded-full bg-white px-3 py-1.5 text-[12px] font-semibold text-navy transition-colors duration-200 group-hover:bg-navy group-hover:text-white">
                  No franchise royalty
                </span>
                <span className="rounded-full border border-white/40 px-3 py-1.5 text-[12px] font-semibold text-white transition-colors duration-200 group-hover:border-navy/30 group-hover:text-navy">
                  36-Month Payback
                </span>
              </div>
            </div>
            <span className="mt-6 flex items-center justify-between gap-3 text-[15px] font-medium text-white/60 transition-colors duration-200 group-hover:text-navy/60">
              Right-sized investment, modelled payback.
              <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white text-navy transition-colors duration-200 group-hover:bg-navy group-hover:text-white">
                <ArrowUpRight size={16} />
              </span>
            </span>
          </a>

          {/* Box 2: ROI chart (middle yellow one) */}
          <a
            href="#book"
            className="hero-card-enter group flex min-h-[240px] flex-col justify-between rounded-[20px] bg-yellow p-6 text-navy transition-colors duration-200 hover:bg-navy hover:text-yellow"
          >
            <div className="flex">
              <div className="flex flex-1 items-end gap-1.5" aria-hidden="true">
                {roiYearly.map((y) => (
                  <div key={y.year} className="flex flex-1 flex-col items-center gap-1.5">
                    <div className="flex h-24 w-full items-end">
                      <div
                        className="w-full rounded-[6px] bg-navy transition-colors duration-200 group-hover:bg-yellow"
                        style={{ height: `${Math.round((y.v / 60) * 100)}%` }}
                      />
                    </div>
                    <span className="font-mono text-[10px] font-medium text-navy/60 transition-colors duration-200 group-hover:text-yellow/60">
                      {y.year.slice(2)}
                    </span>
                  </div>
                ))}
              </div>
              <p className="font-display ml-4 max-w-[120px] text-[30px] font-medium leading-[1.05] tracking-[-0.02em]">
                <AvgRoi />% Average ROI
              </p>
            </div>
            <span className="mt-6 flex items-center justify-between gap-3 text-[15px] font-medium text-navy/60 transition-colors duration-200 group-hover:text-yellow/60">
              Average ROI (2021–2026, illustrative).
              <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-navy text-yellow transition-colors duration-200 group-hover:bg-yellow group-hover:text-navy">
                <ArrowUpRight size={16} />
              </span>
            </span>
          </a>

          {/* Box 3: years */}
          <a
            href="#why"
            className="hero-card-enter group flex min-h-[240px] flex-col justify-between rounded-[20px] bg-white p-6 text-navy transition-colors duration-200 hover:bg-navy hover:text-white"
          >
            <div>
              <p className="font-display text-[30px] font-medium leading-[1.05] tracking-[-0.02em]">
                12+ Years of Engineering
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                <span className="rounded-full bg-navy px-3 py-1.5 text-[12px] font-semibold text-white transition-colors duration-200 group-hover:bg-white group-hover:text-navy">
                  ST Gas Certified
                </span>
                <span className="rounded-full border border-navy/30 px-3 py-1.5 text-[12px] font-semibold text-navy transition-colors duration-200 group-hover:border-white/40 group-hover:text-white">
                  165+ Audits
                </span>
              </div>
            </div>
            <span className="mt-6 flex items-center justify-between gap-3 text-[15px] font-medium text-navy/60 transition-colors duration-200 group-hover:text-white/60">
              Since 2013 · Wash Studio
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-navy/30 transition-colors duration-200 group-hover:border-white/40">
                <ArrowUpRight size={16} />
              </span>
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}
