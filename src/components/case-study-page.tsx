import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { AlertCircle, ArrowRight, CircleDollarSign, FileText, Info } from "lucide-react";
import { Reveal } from "./reveal";
import { RollingText } from "./rolling-text";
import CaseStudyRail from "./case-study-rail";

const nav = [
  { n: "01", label: "Overview", href: "#brief" },
  { n: "02", label: "The Opportunity (Aug 2014)", href: "#insights" },
  { n: "03", label: "Our Consultation Thesis", href: "#trajectory" },
  { n: "04", label: "The Outcome", href: "#consultation" },
];

const stats = [
  { value: "+131.9%", label: "Dec sales compared with Aug 2014" },
  { value: "2.9%", label: "Compound annual growth, 2015–2025" },
  { value: "+8.2%", label: "Jan–Aug 2026 compared with Jan–Aug 2025" },
];

const insights = [
  {
    n: "01",
    title: "Location foresight",
    body: "Central KL proximity and high land values shaped a location thesis for denser housing and younger condominium residents.",
  },
  {
    n: "02",
    title: "Cleanliness & assisted service",
    body: "A full-time attendant cleaned the outlet, assisted customers with machines and memberships, and offered a paid drop-and-wash service.",
  },
  {
    n: "03",
    title: "Capacity, value & reliability",
    body: "A larger dryer at the same price, UV washer upgrades and replacement of a troublesome 28 kg washer protected the offer.",
  },
  {
    n: "04",
    title: "Digital convenience & loyalty",
    body: "Introduced in 2019, ePayment, monitoring, remote activation and loyalty features supported convenient payments and customer assistance.",
  },
  {
    n: "05",
    title: "Business adaptation",
    body: "Temporary B2B laundry supported trade during COVID-19. Capacity additions and refurbishment prepared the outlet for recovery.",
  },
];

const years = ["2014", "2015", "2016", "2017", "2018", "2019", "2020", "2021", "2022", "2023", "2024", "2025", "2026*"];
const series = [100, 178, 192, 208, 224, 242, 191, 167, 255, 318, 222, 238, 258];
const dipYears = new Set(["2020", "2021", "2024"]);

const transparency = [
  { icon: FileText, title: "Operator-Reported Figures", body: "Sales data and actions are operator-reported, not audited." },
  { icon: CircleDollarSign, title: "Gross Sales, Not Profit", body: "Growth describes turnover; it does not isolate margin or investment returns." },
  { icon: Info, title: "Partial Recovery", body: "2025 sales remained approximately 25.2% below 2023 after four competitors opened nearby in 2024." },
  { icon: AlertCircle, title: "No Guaranteed Outcome", body: "One site's operating story is not a forecast for another location." },
];

const CHART_W = 720;
const CHART_H = 250;
const PAD = { left: 44, right: 14, top: 14, bottom: 34 };
const MAX_V = 340;

const points = series.map((v, i) => ({
  x: PAD.left + (i * (CHART_W - PAD.left - PAD.right)) / (series.length - 1),
  y: CHART_H - PAD.bottom - (v / MAX_V) * (CHART_H - PAD.top - PAD.bottom),
}));
const linePath = points.map((p, i) => `${i === 0 ? "M" : "L"}${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(" ");
const areaPath = `${linePath} L${points[points.length - 1].x.toFixed(1)},${CHART_H - PAD.bottom} L${points[0].x.toFixed(1)},${CHART_H - PAD.bottom} Z`;

function PhaseCard({
  id,
  phase,
  title,
  intro,
  children,
  outcome,
  className,
}: {
  id: string;
  phase: string;
  title: string;
  intro: string;
  children: ReactNode;
  outcome: string;
  className?: string;
}) {
  return (
    <section id={id} className={`scroll-mt-28 ${className ?? ""}`}>
      <Reveal className="rounded-[22px] bg-[#f4f6f8] p-7 sm:p-12">
        <p className="text-xs font-bold uppercase tracking-[0.16em] text-cyan-deep">Phase {phase}</p>
        <h2 className="font-display mt-5 max-w-2xl text-balance text-[34px] font-medium leading-[1.08] tracking-[-0.02em] text-navy sm:text-[46px]">
          {title}
        </h2>
        <p className="mt-5 max-w-2xl text-[15px] leading-relaxed text-muted">{intro}</p>
        <div className="mt-8 h-px w-full bg-line" />
        <div className="mt-8">{children}</div>
        <p className="mt-9 text-[13px] leading-relaxed text-muted">{outcome}</p>
      </Reveal>
    </section>
  );
}

export default function CaseStudyPage() {
  return (
    <div className="min-h-screen bg-white text-navy">
      <div className="mx-auto max-w-7xl px-5 pb-32 pt-40 sm:pt-48">
        <Reveal>
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-cyan-deep">Case study / Light industrial lot</p>
          <h1 className="font-display mt-5 text-[64px] font-medium leading-none tracking-[-0.04em] text-navy sm:text-[92px]">
            Case Study
          </h1>
          <p className="mt-6 max-w-2xl text-[17px] leading-relaxed text-muted">
            A structured look at one Wash Studio outlet — the site, the decisions and the operating numbers behind a 12-year asset near central Kuala Lumpur.
          </p>
        </Reveal>

        <div className="mt-16 grid gap-12 lg:grid-cols-[380px_minmax(0,1fr)] lg:gap-16">
          {/* Sticky left rail */}
          <CaseStudyRail items={nav} />

          {/* Mobile nav */}
          <nav aria-label="Case study sections" className="flex gap-2 overflow-x-auto lg:hidden">
            {nav.map((item) => (
              <a key={item.n} href={item.href} className="flex shrink-0 items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold text-navy">
                <span className="font-mono text-cyan-deep">{item.n}</span>
                {item.label}
              </a>
            ))}
          </nav>

          {/* Content cards */}
          <div className="space-y-20 sm:space-y-24">
            <PhaseCard
              id="brief"
              phase="01"
              title="Overview"
              intro="Our consultancy saw untapped laundry demand where others saw an empty industrial area. This case study follows one outlet from its August 2014 launch to August 2026."
              outcome="A growing residential catchment, supported by capacity upgrades and customer-focused operations."
            >
              <div className="grid gap-3 sm:grid-cols-3">
                {stats.map((s) => (
                  <div key={s.label} className="rounded-xl bg-white p-4">
                    <p className="font-display text-[26px] font-medium leading-none text-cyan-deep">{s.value}</p>
                    <p className="mt-2 text-[11px] text-muted">{s.label}</p>
                  </div>
                ))}
              </div>
            </PhaseCard>

            <PhaseCard
              id="insights"
              phase="02"
              title="The Opportunity (Aug 2014)"
              intro="Only 2 km from central KL. Nearby condominium occupancy was just 30% at the August 2014 launch. High land values suggested denser condominiums: younger residents, limited drying space and demand for fast, convenient laundry."
              outcome="Central KL proximity and high land values shaped a location thesis for denser housing and younger condominium residents."
            >
              <div className="relative aspect-[16/7] overflow-hidden rounded-xl bg-mist">
                <Image src="/case-studies/light-industrial.jpg" alt="24-hour self-service Wash Studio outlet" fill sizes="(min-width: 1024px) 60vw, 100vw" className="object-cover" />
                <span className="absolute bottom-3 left-3 rounded-lg bg-deep/85 px-2.5 py-1 text-[11px] text-white">24-hour self-service and drop-and-wash</span>
              </div>
              <div className="mt-4 rounded-xl bg-white p-5">
                <p className="font-display text-[16px] font-medium text-navy">Why this lot</p>
                <p className="mt-2 text-[13px] leading-relaxed text-muted">{insights[0].body}</p>
              </div>
            </PhaseCard>

            <PhaseCard
              id="trajectory"
              phase="03"
              title="Our Consultation Thesis"
              intro="Through COVID-19 and new competition, the response combined temporary B2B laundry, capacity additions and a stronger customer offer. Sales fell −20.9% in 2020 and −30.2% in 2024, then returned to growth in 2025."
              outcome="Consistent fundamentals built community trust and supported the 2024–2025 response."
            >
              <ul className="grid gap-3 sm:grid-cols-2">
                {insights.map((item) => (
                  <li key={item.n} className="rounded-xl bg-white p-5">
                    <span className="font-mono text-[11px] text-cyan-deep">{item.n}</span>
                    <h3 className="font-display mt-2 text-[17px] font-medium text-navy">{item.title}</h3>
                    <p className="mt-3 text-[13px] leading-relaxed text-muted">{item.body}</p>
                  </li>
                ))}
                <li className="relative h-full min-h-[170px] overflow-hidden rounded-xl bg-mist">
                  <Image src="/equipment/commercial-washers.jpg" alt="Commercial washers and dryers" fill sizes="(min-width: 640px) 30vw, 100vw" className="object-cover" />
                </li>
              </ul>
            </PhaseCard>

            <PhaseCard
              id="consultation"
              phase="04"
              title="The Outcome"
              intro="Sales performance from August 2014 to August 2026: Dec sales +131.9% compared with the launch month, 2.9% compound annual growth over 2015–2025, and +8.2% for Jan–Aug 2026 compared with the same 2025 period."
              outcome="Growth resumed in 2025. Jan–Aug 2026 sales increased a further 8.2%."
            >
              <div className="rounded-xl bg-white p-5 sm:p-7">
                <p className="text-xs font-bold uppercase tracking-[0.14em] text-cyan-deep">Sales performance · 2014–2026</p>
                <svg viewBox={`0 0 ${CHART_W} ${CHART_H}`} className="mt-4 h-auto w-full" role="img" aria-label="Indexed sales from 2014 to 2026, rising to a 2023 peak before recovering in 2025 and 2026">
                  {[100, 200, 300].map((v) => {
                    const y = CHART_H - PAD.bottom - (v / MAX_V) * (CHART_H - PAD.top - PAD.bottom);
                    return (
                      <g key={v}>
                        <line x1={PAD.left} x2={CHART_W - PAD.right} y1={y} y2={y} stroke="#d7e2ea" strokeWidth="1" />
                        <text x={PAD.left - 10} y={y + 4} textAnchor="end" fill="#8ba0b5" className="font-mono" fontSize="11">{v}</text>
                      </g>
                    );
                  })}
                  <path d={areaPath} fill="rgba(0,155,214,0.10)" />
                  <path d={linePath} fill="none" stroke="#009bd6" strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round" />
                  {points.map((p, i) => (
                    <circle key={years[i]} cx={p.x} cy={p.y} r={dipYears.has(years[i]) ? 5 : 3.5} fill={dipYears.has(years[i]) ? "#ffcc00" : "#009bd6"} />
                  ))}
                  {years.map((y, i) => (
                    <text key={y} x={points[i].x} y={CHART_H - 10} textAnchor="middle" fill="#51637a" className="font-mono" fontSize="10">{y.replace("*", "")}</text>
                  ))}
                </svg>
                <p className="mt-4 text-[11px] leading-relaxed text-faint">
                  Year-on-year sales growth, 2016–2025. Pandemic recovery in 2022–2023; increased competition in 2024, followed by a return to growth in 2025. 2025 marked a partial recovery, although sales remained approximately 25.2% below 2023 levels. Actions and market context are operator-reported.
                </p>
              </div>
            </PhaseCard>

            <Reveal className="rounded-[22px] bg-[#f4f6f8] p-7 sm:p-12">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-cyan-deep">Engagement transparency</p>
              <h2 className="font-display mt-5 max-w-2xl text-[30px] font-medium leading-tight tracking-[-0.02em] text-navy sm:text-[38px]">
                Read these figures with the context intact.
              </h2>
              <div className="mt-8 h-px w-full bg-line" />
              <ul className="mt-8 grid gap-3 sm:grid-cols-2">
                {transparency.map((item) => {
                  const Icon = item.icon;
                  return (
                  <li key={item.title} className="rounded-xl bg-white p-5">
                    <Icon size={18} className="text-cyan-deep" strokeWidth={1.8} aria-hidden="true" />
                    <h3 className="font-display mt-3 text-[16px] font-medium text-navy">{item.title}</h3>
                    <p className="mt-2 text-[13px] leading-relaxed text-muted">{item.body}</p>
                  </li>
                  );
                })}
              </ul>
              <a href="#brief" className="btn-press mt-8 inline-flex items-center gap-2 text-sm font-semibold text-cyan-deep hover:text-navy">
                Back to top <ArrowRight size={15} aria-hidden="true" />
              </a>
            </Reveal>

          </div>
        </div>

        <section id="cta" className="mt-20 scroll-mt-24 sm:mt-24">
          <Reveal>
            <div className="relative overflow-hidden rounded-[32px] bg-navy p-8 text-center text-white sm:p-16">
              <div className="absolute inset-0 opacity-[0.12] [background-image:linear-gradient(rgba(255,255,255,0.4)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.4)_1px,transparent_1px)] [background-size:32px_32px]" />
              <div className="absolute inset-x-0 -top-24 h-64 bg-[radial-gradient(50%_100%_at_50%_0%,rgba(0,155,214,0.5),transparent)]" />
              <div className="relative">
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-white">Next step</p>
                <h2 className="font-display mx-auto mt-5 max-w-3xl text-balance text-[clamp(2.25rem,5.5vw,4rem)] font-medium leading-[1.05] tracking-[-0.03em]">
                  Planning a Laundromat Investment?
                </h2>
                <p className="mx-auto mt-4 max-w-xl text-[17px] leading-relaxed text-white/70">
                  Get a location feasibility check, a machine mix proposal and a service-level maintenance plan before committing to a tenancy.
                </p>
                <div className="mt-8 flex justify-center">
                  <Link href="/contact-us" className="btn-press btn-roll group inline-flex items-center gap-1.5 rounded-lg bg-yellow px-5 py-2.5 font-mono text-[13px] font-bold uppercase tracking-[0.08em] text-navy">
                    <span className="btn-roll-text">
                      <RollingText text="Book a Consultation" />
                    </span>
                    <span className="relative inline-flex h-4 w-4 items-center justify-center overflow-hidden" aria-hidden="true">
                      <ArrowRight size={15} className="absolute transition-[translate,opacity] duration-500 ease-[0.16,1,0.3,1] group-hover:translate-x-5 group-hover:opacity-0" />
                      <ArrowRight size={15} className="absolute -translate-x-5 opacity-0 transition-[translate,opacity] duration-500 ease-[0.16,1,0.3,1] group-hover:translate-x-0 group-hover:opacity-100" />
                    </span>
                  </Link>
                </div>
              </div>
            </div>
          </Reveal>
        </section>
      </div>
    </div>
  );
}
