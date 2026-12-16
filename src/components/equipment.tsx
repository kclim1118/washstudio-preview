"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ChevronDown } from "lucide-react";
import { Reveal } from "./reveal";

const layers = [
  {
    title: "Commercial washers & dryers",
    href: "/equipment/commercial-washers-dryers",
    linkLabel: "Explore washers & dryers",
    image: "/equipment/commercial-washers.jpg",
    cue: "The right capacity for the site",
    detail: "Machine choice follows demand, space, utilities and your investment plan.",
    scope: "Compare capacity, configuration and site compatibility across available Electrolux Professional and SimpleClean ranges.",
  },
  {
    title: "Payment & automation tech",
    href: "/equipment/payment-automation",
    linkLabel: "Explore payment & automation",
    image: "/equipment/payment-automation.jpg",
    cue: "Convenience for customers, visibility for operators",
    detail: "Payment affects both customer convenience and day-to-day control.",
    scope: "Explore e-wallet payments, remote activation, monitoring and loyalty features where they fit the outlet.",
  },
  {
    title: "Technical delivery",
    href: "/equipment/technical-delivery",
    linkLabel: "Explore technical delivery",
    image: "/equipment/technical-delivery.jpg",
    cue: "From site readiness to commissioning",
    detail: "Site requirements need checking before a final quotation.",
    scope: "Coordinate the agreed installation, utility works, testing and commissioning with the project team.",
  },
  {
    title: "Maintenance & technical support",
    href: "/equipment/maintenance-support",
    linkLabel: "Explore maintenance & support",
    image: "/equipment/maintenance-support.jpg",
    cue: "Care after the doors open",
    detail: "Support terms should be clear before the doors open.",
    scope: "Confirm preventive maintenance, coverage, charges, breakdown response and warranty terms in writing.",
  },
] as const;

export function Equipment() {
  const [active, setActive] = useState(0);

  return (
    <section id="equipment" className="scroll-mt-20 bg-[#eaf4f8] py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5">
        <Reveal variant="fade" className="grid items-end gap-6 lg:grid-cols-[1.05fr_0.95fr] lg:gap-20">
          <h2 className="font-display max-w-2xl text-balance text-[44px] font-medium leading-[1.02] text-navy sm:text-[64px]">
            An outlet works as one system.
          </h2>
          <p className="max-w-xl text-[17px] leading-relaxed text-muted">
            Machines, payments, technical delivery and maintenance are planned together so the setup serves the business rather than driving it.
          </p>
        </Reveal>

        <div className="mt-12 space-y-2" aria-label="Equipment and support layers">
          {layers.map((layer, index) => {
            const selected = active === index;
            return (
              <div key={layer.title} className={`equipment-item overflow-hidden rounded-[20px] transition-colors duration-200 ${selected ? "bg-navy text-white" : "bg-white text-navy"}`}>
                <button
                  type="button"
                  aria-expanded={selected}
                  aria-controls={`equipment-detail-${index}`}
                  onClick={() => setActive(selected ? -1 : index)}
                  className={`group relative flex min-h-[102px] w-full justify-between py-5 text-left focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-cyan sm:items-center sm:gap-6 sm:px-9 ${selected ? "flex-col items-start gap-4 px-6 sm:flex-row" : "items-center gap-3 px-6"}`}
                >
                  {selected && (
                    <span className="equipment-thumb relative h-[72px] w-24 shrink-0 overflow-hidden rounded-lg bg-white/10" aria-hidden="true">
                      <Image src={layer.image} alt="" fill sizes="96px" className="object-cover" />
                    </span>
                  )}
                  <span className={`grid min-w-0 gap-2 md:grid-cols-[0.9fr_1.1fr] md:items-center md:gap-8 ${selected ? "w-full sm:w-auto sm:flex-1" : "flex-1"}`}>
                    <span className="font-display break-words text-[27px] font-medium leading-[1.05] sm:text-[34px]">{layer.title}</span>
                    <span className={`text-sm leading-relaxed sm:text-[16px] ${selected ? "text-white/65" : "text-muted"}`}>{layer.cue}</span>
                  </span>
                  <span className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full transition-colors duration-200 ${selected ? "absolute right-6 top-5 bg-cyan text-white sm:static" : "bg-cyan-pale text-navy group-hover:bg-cyan group-hover:text-white"}`}>
                    <ChevronDown size={19} className={`transition-transform duration-200 ${selected ? "rotate-180" : ""}`} aria-hidden="true" />
                  </span>
                </button>
                <div id={`equipment-detail-${index}`} aria-hidden={!selected} inert={!selected} className={`equipment-panel ${selected ? "equipment-panel-open" : ""}`}>
                  <div className="overflow-hidden">
                    <div className="grid gap-7 px-6 pb-8 pt-1 sm:pl-[156px] sm:pr-9 md:grid-cols-[0.9fr_1.1fr] md:gap-8 md:pb-10">
                      <p className="max-w-md text-[16px] font-bold leading-relaxed text-white">{layer.detail}</p>
                      <div>
                        <p className="max-w-xl text-[16px] leading-relaxed text-white/75">{layer.scope}</p>
                        <Link href={layer.href} className="mt-4 inline-flex min-h-11 items-center gap-2 rounded-md text-[15px] font-semibold text-yellow underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-yellow">
                          {layer.linkLabel} <ArrowRight size={18} aria-hidden="true" />
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <Reveal className="mt-8 flex flex-wrap items-center justify-between gap-5">
          <p className="max-w-xl text-sm leading-relaxed text-muted">Product selection, delivery and after-sales terms are confirmed in the written proposal.</p>
          <a href="#calculator" className="group inline-flex items-center gap-2 text-[15px] font-semibold text-cyan-deep hover:text-navy focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan">
            Explore an investment scenario <ArrowRight size={18} className="transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true" />
          </a>
        </Reveal>
      </div>
    </section>
  );
}
