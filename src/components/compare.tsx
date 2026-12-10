import { ArrowRight, Check, X } from "lucide-react";
import { Reveal } from "./reveal";
import { RollingText } from "./rolling-text";

const STUDIO_STATS = [
  { value: "0%", label: "Our commission, forever" },
  { value: "100%", label: "Profit you keep" },
];

const STUDIO_CHECKS = [
  { title: "Catchment audit before you sign", sub: "We walk away if the numbers fail." },
  { title: "Right-sized 6+4 machine mix", sub: "Sized to demand, not sales quota." },
  { title: "ST-certified gas and IoT cashless", sub: "Safe build, monitored remotely." },
  { title: "~15-month modelled payback", sub: "Validated in your review." },
];

const VENDOR_STATS = [
  { value: "5–8%", label: "Their monthly commission" },
  { value: "RM 380k", label: "Franchise-style package" },
];

const VENDOR_ROWS: { ok: boolean; title: string; sub: string }[] = [
  { ok: true, title: "Machines get installed", sub: "Equipment is delivered, then you're on your own." },
  { ok: false, title: "Oversold to hit sales quota", sub: "A larger package means greater financial risk for you." },
  { ok: false, title: "No catchment or competitor check", sub: "No data on whether the site works." },
  { ok: false, title: "5–8% commission and locked supplies", sub: "Ongoing costs plus restricted consumables." },
];

export function Compare() {
  return (
    <section id="why" className="w-full scroll-mt-20 bg-white py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5">
        <Reveal className="mx-auto max-w-4xl text-center">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-cyan">Independent setup vs package-first buying</p>
          <h2 className="font-display mx-auto mt-3 max-w-3xl text-balance text-center text-[44px] font-medium leading-[1.02] tracking-[-0.03em] text-navy sm:text-[64px]">
            Don&apos;t Just Buy Machines. Build a Business.
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-center text-muted">Vendors sell quotas. We protect your capital first.</p>
        </Reveal>

        <div className="relative mx-auto mt-16 grid max-w-6xl items-stretch gap-6 lg:grid-cols-2 lg:gap-28">
          <div aria-hidden="true" className="absolute left-1/2 top-1/2 z-10 -translate-x-1/2 -translate-y-1/2">
            <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-navy font-mono text-[12px] font-bold tracking-[0.08em] text-white shadow-lg ring-4 ring-white">
              VS
            </span>
          </div>

          {/* Studio card */}
          <Reveal variant="left" className="min-w-0 w-full overflow-hidden rounded-[28px] bg-cyan p-8 text-white sm:p-12">
            <div className="flex min-h-[64px] flex-wrap items-start justify-between gap-3 sm:flex-nowrap">
              <p className="font-display text-3xl font-medium tracking-[-0.03em] text-white">Wash Studio</p>
              <span className="shrink-0 rounded-full bg-white/20 px-3 py-1.5 text-[11px] font-bold uppercase tracking-[0.08em] text-white">
                Independent path
              </span>
            </div>
            <dl>
              {STUDIO_STATS.map((s) => (
                <div key={s.label} className="flex items-baseline justify-between gap-4 border-t border-white/25 py-5">
                  <dt className="font-mono text-[40px] font-medium tabular-nums tracking-tight text-white sm:text-5xl">{s.value}</dt>
                  <dd className="text-right text-[15px] text-white/85">{s.label}</dd>
                </div>
              ))}
            </dl>
            <ul className="space-y-4 border-t border-white/25 pt-6">
              {STUDIO_CHECKS.map((c) => (
                <li key={c.title} className="flex items-start gap-3 text-white">
                  <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-emerald-500">
                    <Check size={14} strokeWidth={3} className="text-white" />
                  </span>
                  <div>
                    <p className="font-display text-[22px] font-medium leading-[1.15] tracking-[-0.02em]">{c.title}</p>
                    <p className="mt-0.5 text-[13px] leading-snug text-white/70">{c.sub}</p>
                  </div>
                </li>
              ))}
            </ul>
            <a
              href="#book"
              className="btn-press btn-roll mt-8 inline-flex items-center gap-2 rounded-full bg-yellow px-6 py-3.5 font-mono text-[13px] font-bold uppercase tracking-[0.08em] text-navy"
            >
              <span className="btn-roll-text">
                <RollingText text="Talk to us" />
              </span>
              <ArrowRight size={15} />
            </a>
          </Reveal>

          {/* Vendor card */}
          <Reveal variant="right" delay={0.08} className="min-w-0 w-full overflow-hidden rounded-[28px] bg-mist p-8 sm:p-12">
            <div className="flex min-h-[64px] flex-wrap items-start justify-between gap-3 sm:flex-nowrap">
              <p className="font-display text-3xl font-medium tracking-[-0.03em] text-navy/90">Vendors</p>
              <span className="shrink-0 rounded-full bg-navy/5 px-3 py-1.5 text-[11px] font-bold uppercase tracking-[0.08em] text-muted">
                Buying blind
              </span>
            </div>
            <dl>
              {VENDOR_STATS.map((s) => (
                <div key={s.label} className="flex items-baseline justify-between gap-4 border-t border-navy/10 py-5">
                  <dt className="font-mono text-[40px] font-medium tabular-nums tracking-tight text-navy/90 sm:text-5xl">{s.value}</dt>
                  <dd className="text-right text-[15px] text-faint">{s.label}</dd>
                </div>
              ))}
            </dl>
            <ul className="space-y-4 border-t border-navy/10 pt-6">
              {VENDOR_ROWS.map((r) => (
                <li key={r.title} className="flex items-start gap-3 text-ink/80">
                  <span className={`inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full ${r.ok ? "bg-emerald-500" : "bg-red-500"}`}>
                    {r.ok ? (
                      <Check size={14} strokeWidth={3} className="text-white" />
                    ) : (
                      <X size={14} strokeWidth={3} className="text-white" />
                    )}
                  </span>
                  <div>
                    <p className="font-display text-[22px] font-medium leading-[1.15] tracking-[-0.02em] text-ink">{r.title}</p>
                    <p className="mt-0.5 text-[13px] leading-snug text-muted">{r.sub}</p>
                  </div>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        <Reveal className="mx-auto mt-8 max-w-2xl text-center">
          <p className="text-xs text-faint">This comparison describes the independent setup, not the Wash Studio franchise. Figures are indicative and require validation for your project.</p>
        </Reveal>
      </div>
    </section>
  );
}
