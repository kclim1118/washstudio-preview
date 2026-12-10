"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowUpRight, ChevronDown } from "lucide-react";

const ranges = [
  {
    id: "electrolux",
    name: "Electrolux Professional",
    logo: "/equipment/electrolux-professional-logo.png",
    logoClass: "h-[76px] w-[88px]",
    intro: "Professional washers and dryers in the Line 6000 and myPRO XL ranges. Compare drum capacity, extraction, heating and drying features against your site and customer demand.",
    source: "https://www.washstudiolaundry.com.my/electrolux-equipments/",
    models: [
      { type: "Washer · Line 6000", name: "WN6-28", image: "/equipment/models/electrolux-wn6-28.png", detail: "A 250-litre drum with built-in heating and high-extraction features for larger wash loads." },
      { type: "Washer · Line 6000", name: "WN6-14", image: "/equipment/models/electrolux-wn6-14.png", detail: "A three-phase washer with built-in heating and 130 G-force extraction." },
      { type: "Washer · myPRO XL", name: "myPRO XL", image: "/equipment/models/electrolux-mypro-xl.png", detail: "A 300 G-force washer with adjustable wash programmes and a real-time clock for promotional pricing." },
      { type: "Dryer · Line 6000", name: "TD6-17S", image: "/equipment/models/electrolux-td6-17s.png", detail: "A 17 kg dryer with a 300-litre drum and two-way rotation for bulky items." },
    ],
  },
  {
    id: "simpleclean",
    name: "SimpleClean",
    logo: "/equipment/simpleclean-logo.png",
    logoClass: "h-[68px] w-[178px]",
    intro: "A stack washer–dryer and dedicated 16 kg washer and dryer options. Consider the space-saving format, utility choices and customer controls for the proposed outlet.",
    source: "https://www.washstudiolaundry.com.my/simpleclean-equiments/",
    models: [
      { type: "Stack washer–dryer · 16 kg", name: "EC/16HWDD", image: "/equipment/models/simpleclean-ec-16hwdd.jpg", detail: "A stacked format with UV-enabled washing; electric options are described for sites such as condominiums." },
      { type: "Stack tumble dryer · 16 kg", name: "EC/16DD", image: "/equipment/models/simpleclean-ec-16dd.jpg", detail: "A stainless-steel, touchscreen dryer with gas and electric options and reverse rotation." },
      { type: "Hard-mount washer extractor · 16 kg", name: "EC/16HW", image: "/equipment/models/simpleclean-ec-16hw.jpg", detail: "A fast-spin washer extractor with UV washing and electric options described in the range." },
    ],
  },
] as const;

export function EquipmentBrands({ initialRange = "electrolux" }: { initialRange?: "electrolux" | "simpleclean" }) {
  const [active, setActive] = useState<(typeof ranges)[number]["id"]>(initialRange);
  const range = ranges.find((item) => item.id === active) ?? ranges[0];

  return (
    <section id="equipment-ranges" className="scroll-mt-24 bg-[#eaf4f8] py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5">
        <div className="grid gap-5 lg:grid-cols-[0.8fr_1.2fr] lg:items-end lg:gap-20">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-cyan-deep">The equipment ranges</p>
            <h2 className="font-display mt-4 max-w-xl text-balance text-[42px] font-medium leading-[1.02] tracking-[-0.03em] text-navy sm:text-[58px]">Explore the machines behind the plan.</h2>
          </div>
          <p className="max-w-xl text-[17px] leading-relaxed text-muted">These are examples from the Wash Studio equipment catalogue. The final mix depends on your catchment, available space, utilities and investment plan.</p>
        </div>

        <div className="mt-12 grid gap-3 sm:grid-cols-2" aria-label="Choose an equipment range">
          {ranges.map((item) => (
            <button
              key={item.id}
              type="button"
              aria-pressed={active === item.id}
              onClick={() => setActive(item.id)}
              className={`flex min-h-[116px] items-center gap-4 rounded-[20px] border p-4 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-cyan sm:gap-6 sm:p-5 ${active === item.id ? "border-cyan bg-white shadow-sm" : "border-[#d8e7ee] bg-white/55 hover:bg-white"}`}
            >
              <span className="flex h-[82px] w-[112px] shrink-0 items-center justify-center overflow-hidden rounded-xl bg-white sm:w-[142px]">
                <span className={`relative ${item.logoClass}`}>
                  <Image src={item.logo} alt="" fill sizes="180px" className="object-contain" />
                </span>
              </span>
              <span className="min-w-0">
                <span className="block font-display text-[21px] font-medium leading-tight text-navy sm:text-[26px]">{item.name}</span>
                <span className="mt-1 block font-mono text-[11px] font-bold uppercase tracking-[0.08em] text-cyan-deep">{active === item.id ? "Selected range" : "View range"}</span>
              </span>
            </button>
          ))}
        </div>

        <div key={range.id} className="mt-4 rounded-[24px] border border-[#d8e7ee] bg-white p-5 sm:p-8 lg:p-10">
          <div className="flex flex-col gap-6 border-b border-line pb-7 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="font-mono text-xs font-bold uppercase tracking-[0.1em] text-cyan-deep">{range.models.length} models to explore</p>
              <h3 className="font-display mt-3 text-[34px] font-medium leading-[1.04] text-navy sm:text-[44px]">{range.name}</h3>
              <p className="mt-4 max-w-2xl text-[16px] leading-relaxed text-muted">{range.intro}</p>
            </div>
            <a href={range.source} target="_blank" rel="noopener noreferrer" className="inline-flex shrink-0 items-center gap-2 text-[14px] font-semibold text-cyan-deep hover:text-navy focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan">
              View original catalogue <ArrowUpRight size={17} aria-hidden="true" />
            </a>
          </div>

          <div className="mt-2">
            {range.models.map((model) => (
              <details key={model.name} className="group border-b border-line">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 focus-visible:outline-2 focus-visible:outline-cyan [&::-webkit-details-marker]:hidden sm:py-6">
                  <span>
                    <span className="block font-mono text-[11px] font-bold uppercase tracking-[0.08em] text-cyan-deep">{model.type}</span>
                    <span className="font-display mt-1 block text-[25px] font-medium leading-tight text-navy sm:text-[30px]">{model.name}</span>
                  </span>
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-cyan-pale text-navy transition-transform group-open:rotate-180">
                    <ChevronDown size={18} aria-hidden="true" />
                  </span>
                </summary>
                <div className="grid gap-5 pb-7 sm:grid-cols-[180px_minmax(0,1fr)] sm:items-center sm:gap-7">
                  <div className="relative aspect-square w-full max-w-[220px] overflow-hidden rounded-2xl border border-line bg-[#f7fafb]">
                    <Image
                      src={model.image}
                      alt={`${range.name} ${model.name} machine`}
                      fill
                      sizes="(max-width: 640px) 220px, 180px"
                      className="object-contain p-3"
                    />
                  </div>
                  <p className="max-w-xl text-[16px] leading-relaxed text-muted">{model.detail}</p>
                </div>
              </details>
            ))}
          </div>
          <p className="mt-6 text-sm leading-relaxed text-muted">Models and specifications shown for reference; availability, site compatibility and the final quotation should be confirmed with the Wash Studio team.</p>
        </div>
      </div>
    </section>
  );
}
