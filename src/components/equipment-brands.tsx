"use client";

import { useState } from "react";
import Image from "next/image";
import {
  ArrowLeftRight,
  ChevronDown,
  Cylinder,
  Droplet,
  Hand,
  Layers,
  ShieldCheck,
  Thermometer,
  Wind,
  Zap,
} from "lucide-react";
import { equipmentRanges, sharedEquipmentFeatures } from "@/lib/equipment-catalogue";

const featureIcons = {
  power: Zap,
  temperature: Thermometer,
  capacity: Cylinder,
  moisture: Droplet,
  airflow: Wind,
  rotation: ArrowLeftRight,
  construction: Layers,
  touchscreen: Hand,
  hygiene: ShieldCheck,
};

export function EquipmentBrands({ initialRange = "electrolux" }: { initialRange?: "electrolux" | "simpleclean" }) {
  const [active, setActive] = useState<(typeof equipmentRanges)[number]["id"]>(initialRange);
  const range = equipmentRanges.find((item) => item.id === active) ?? equipmentRanges[0];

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
          {equipmentRanges.map((item) => (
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
          <div className="border-b border-line pb-7">
            <p className="font-mono text-xs font-bold uppercase tracking-[0.1em] text-cyan-deep">{range.models.length} models to explore</p>
            <h3 className="font-display mt-3 text-[34px] font-medium leading-[1.04] text-navy sm:text-[44px]">{range.name}</h3>
            <p className="mt-4 max-w-2xl text-[16px] leading-relaxed text-muted">{range.intro}</p>
          </div>

          <div className="mt-6 grid gap-4 lg:grid-cols-2">
            {range.features.map((group) => (
              <div key={group.title} className="rounded-[20px] bg-[#f3f8fb] p-5 sm:p-6">
                <h4 className="font-display text-[25px] font-medium leading-tight text-navy">{group.title}</h4>
                {"intro" in group && <p className="mt-3 text-[15px] leading-relaxed text-muted">{group.intro}</p>}
                <ul role="list" className="mt-5 space-y-4">
                  {group.points.map(({ icon, title, description }) => {
                    const Icon = featureIcons[icon];
                    return (
                      <li key={title} className="flex items-start gap-3">
                        <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-cyan-pale text-cyan-deep">
                          <Icon size={18} aria-hidden="true" />
                        </span>
                        <p className="pt-0.5 text-[15px] leading-relaxed text-muted">
                          <strong className="font-semibold text-navy">{title}:</strong> {description}
                        </p>
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
          </div>

          <div className="mt-8">
            <h4 className="font-display border-b border-line pb-4 text-[25px] font-medium leading-tight text-navy">Machine models</h4>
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
                  <div className="max-w-2xl space-y-3 text-[16px] leading-relaxed text-muted">
                    {"intro" in model && <p>{model.intro}</p>}
                    <ul className="list-disc space-y-2 pl-5 marker:text-cyan-deep">
                      {model.points.map((point) => <li key={point}>{point}</li>)}
                    </ul>
                  </div>
                </div>
              </details>
            ))}
          </div>
          <p className="mt-6 text-sm leading-relaxed text-muted">Models and specifications shown for reference; availability, site compatibility and the final quotation should be confirmed with the Wash Studio team.</p>
        </div>

        <section className="mt-12 rounded-[24px] border border-[#d8e7ee] bg-white p-5 sm:mt-16 sm:p-8 lg:p-10" aria-labelledby="shared-equipment-heading">
          <h3 id="shared-equipment-heading" className="font-display mb-5 text-[30px] font-medium leading-tight text-navy sm:text-[40px]">
            Supplies &amp; supporting equipment
          </h3>
          {sharedEquipmentFeatures.map((group) => (
            <details key={group.title} className="group border-t border-line">
              <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 py-4 focus-visible:outline-2 focus-visible:outline-cyan [&::-webkit-details-marker]:hidden">
                <span className="font-display text-[21px] font-medium leading-tight text-navy sm:text-[25px]">{group.title}</span>
                <ChevronDown size={18} className="shrink-0 text-cyan-deep transition-transform group-open:rotate-180" aria-hidden="true" />
              </summary>
              <div className="max-w-3xl space-y-3 pb-5 text-[16px] leading-relaxed text-muted">
                {group.intro && <p>{group.intro}</p>}
                <ul className="list-disc space-y-2 pl-5 marker:text-cyan-deep">
                  {group.points.map((point) => <li key={point}>{point}</li>)}
                </ul>
                {group.note && <p className="text-sm">{group.note}</p>}
              </div>
            </details>
          ))}
        </section>
      </div>
    </section>
  );
}
