"use client";

import { useMemo, useState } from "react";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { Reveal } from "./reveal";

type LocKey = "highrise" | "student" | "suburban" | "commercial";

const LOCATIONS: Record<LocKey, { label: string; turns: number; rent: number; blurb: string }> = {
  highrise: { label: "High-rise", turns: 8.0, rent: 4200, blurb: "Dense condominium catchment, strong turnover." },
  student: { label: "Student hub", turns: 9.0, rent: 3500, blurb: "Peak demand on nights and weekends." },
  suburban: { label: "Suburban", turns: 6.5, rent: 3200, blurb: "Family loads and duvet drying." },
  commercial: { label: "Commercial", turns: 7.0, rent: 4800, blurb: "Steady daytime traffic." },
};

const fmtRM = (v: number) => `RM ${Math.round(v).toLocaleString("en-US")}`;

function Slider({
  label,
  value,
  display,
  min,
  max,
  step,
  onChange,
}: {
  label: string;
  value: number;
  display: string;
  min: number;
  max: number;
  step: number;
  onChange: (v: number) => void;
}) {
  return (
    <div>
      <div className="flex items-baseline justify-between text-sm">
        <label className="font-semibold text-navy">{label}</label>
        <span className="font-mono text-sm font-bold tabular-nums text-cyan-deep">{display}</span>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="mt-2 w-full cursor-pointer outline-none"
        style={{ accentColor: "var(--color-navy)" }}
        aria-label={label}
      />
    </div>
  );
}

export default function Calculator() {
  const [loc, setLoc] = useState<LocKey>("highrise");
  const [washers, setWashers] = useState(6);
  const [stacks, setStacks] = useState(3);
  const [turns, setTurns] = useState(LOCATIONS.highrise.turns);
  const [vend, setVend] = useState(6.5);
  const [rent, setRent] = useState(LOCATIONS.highrise.rent);

  const pick = (k: LocKey) => {
    setLoc(k);
    setTurns(LOCATIONS[k].turns);
    setRent(LOCATIONS[k].rent);
  };

  const r = useMemo(() => {
    const pockets = stacks * 2;
    const total = washers + pockets;
    const capex = washers * 23000 + stacks * 31000 + 42000 + total * 1900;
    const gross = total * turns * vend * 30;
    const opex = rent + gross * 0.18 + 850 + total * 110;
    const net = gross - opex;
    return {
      total,
      capex,
      gross,
      opex,
      net,
      payback: net > 0 ? capex / net : 0,
      roi: net > 0 ? ((net * 12) / capex) * 100 : 0,
    };
  }, [washers, stacks, turns, vend, rent]);

  return (
    <section id="calculator" className="w-full scroll-mt-20 bg-white py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-cyan">Laundry Investment ROI Calculator</p>
          <h2 className="font-display mt-3 text-balance text-[44px] font-medium leading-[1.02] tracking-[-0.03em] text-navy sm:text-[64px]">
            Will it pay back?
          </h2>
          <p className="mt-4 text-muted">Drag the sliders to update the estimates live, using the same model we apply in our reviews.</p>
        </Reveal>

        <div className="mt-12 grid gap-6 lg:grid-cols-2">
          <Reveal className="rounded-3xl bg-mist p-6 sm:p-8">
            <p className="text-xs font-bold uppercase tracking-[0.12em] text-muted">Catchment</p>
            <div className="mt-3 grid grid-cols-2 gap-2">
              {(Object.keys(LOCATIONS) as LocKey[]).map((k) => (
                <button
                  key={k}
                  type="button"
                  onClick={() => pick(k)}
                  aria-pressed={loc === k}
                  className={`btn-press rounded-2xl border px-3 py-3 text-sm font-bold outline-none transition-colors ${
                    loc === k
                      ? "cursor-default border-navy bg-navy text-white"
                      : "border-line bg-white text-ink/60 hover:border-navy hover:bg-navy hover:text-white"
                  }`}
                >
                  {LOCATIONS[k].label}
                </button>
              ))}
            </div>
            <p className="mt-2 text-xs text-faint">{LOCATIONS[loc].blurb}</p>

            <div className="mt-6 space-y-5">
              <Slider label="Washers" value={washers} display={`${washers} units`} min={3} max={12} step={1} onChange={setWashers} />
              <Slider label="Dryer stacks" value={stacks} display={`${stacks} stacks`} min={2} max={8} step={1} onChange={setStacks} />
              <Slider label="Turns per drum per day" value={turns} display={`${turns.toFixed(1)}/day`} min={4} max={14} step={0.5} onChange={setTurns} />
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label htmlFor="vend" className="text-sm font-semibold text-navy">Vend rate (RM)</label>
                  <input
                    id="vend"
                    type="number"
                    min={5}
                    max={9}
                    step={0.5}
                    value={vend}
                    onChange={(e) => setVend(Number(e.target.value))}
                    className="mt-2 w-full rounded-xl border border-line bg-white px-3 py-2.5 font-mono text-sm font-bold tabular-nums text-navy outline-none focus:border-cyan"
                  />
                </div>
                <div>
                  <label htmlFor="rent" className="text-sm font-semibold text-navy">Rent (RM per month)</label>
                  <input
                    id="rent"
                    type="number"
                    min={0}
                    step={100}
                    value={rent}
                    onChange={(e) => setRent(Number(e.target.value))}
                    className="mt-2 w-full rounded-xl border border-line bg-white px-3 py-2.5 font-mono text-sm font-bold tabular-nums text-navy outline-none focus:border-cyan"
                  />
                </div>
              </div>
              <p className="text-xs text-faint">{r.total} drums in total · utilities estimated at 18% of turnover</p>
            </div>
          </Reveal>

          <Reveal delay={0.1} className="rounded-3xl bg-navy p-6 text-white sm:p-8">
            <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-yellow">Live estimate</p>
            <p className="mt-5 text-xs text-white/55">Setup cost</p>
            <p className="font-mono text-4xl font-medium tabular-nums sm:text-5xl">{fmtRM(r.capex)}</p>
            <div className="mt-4 rounded-2xl bg-white/[0.06] p-5">
              <p className="text-xs font-semibold text-cyan">Monthly net profit</p>
              <p className="font-mono mt-1 text-3xl font-semibold tabular-nums text-yellow sm:text-4xl">
                {fmtRM(r.net)}<span className="text-base font-semibold text-yellow/70"> /mo</span>
              </p>
            </div>
            <dl className="mt-6 space-y-3 border-t border-white/10 pt-6 text-sm">
              {[
                ["Gross turnover", fmtRM(r.gross)],
                ["Operating costs", fmtRM(r.opex)],
                ["Payback", r.net > 0 ? `${r.payback.toFixed(1)} months` : "—"],
                ["Annual ROI", r.net > 0 ? `${r.roi.toFixed(1)}%` : "—"],
              ].map(([k, v]) => (
                <div key={k} className="flex items-baseline justify-between">
                  <dt className="text-white/55">{k}</dt>
                  <dd className="font-mono font-medium tabular-nums">{v}</dd>
                </div>
              ))}
            </dl>
            <a
              href="#book"
              className="btn-press mt-8 inline-flex w-full items-center justify-center gap-2 rounded-full bg-yellow px-6 py-4 font-mono text-[13px] font-bold uppercase tracking-[0.08em] text-navy"
            >
              Validate these numbers with us <ArrowRight size={16} />
            </a>
            <p className="mt-3 text-center text-xs text-white/45">Indicative only — we audit before you sign.</p>
          </Reveal>
        </div>
        <Reveal className="mt-10 text-center">
          <Link
            href="/calculator"
            className="group inline-flex items-center gap-2 rounded-full border border-navy px-6 py-3.5 text-sm font-semibold text-navy transition-colors hover:bg-navy hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan"
          >
            Try the advanced calculator
            <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" aria-hidden="true" />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
