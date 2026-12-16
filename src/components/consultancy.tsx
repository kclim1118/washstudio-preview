"use client";

import { useState } from "react";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Reveal } from "./reveal";

const decisions = [
  {
    title: "Site & market feasibility",
    short: "Understand the location before you commit.",
    question: "Is this location worth committing to?",
    explanation: "A promising shoplot still needs a viable catchment and a workable technical setup. We examine the opportunity and the constraints before recommending a site.",
    examine: "Household catchment, nearby competitors, visibility, access and utility constraints.",
    outcome: "A clearer view of strengths, risks and what needs further investigation.",
  },
  {
    title: "Investment & financial planning",
    short: "Test the numbers, not just the quote.",
    question: "What must the outlet earn to make sense?",
    explanation: "Equipment price is only one part of the investment. We build a working view of setup costs and ongoing expenses, then test more than one demand scenario.",
    examine: "Project costs, operating expenses, working capital, break-even and investment priorities.",
    outcome: "Assumptions you can challenge before deciding how much to commit.",
  },
  {
    title: "Positioning & customer experience",
    short: "Give people a reason to choose you.",
    question: "Why would customers return to this outlet?",
    explanation: "The local market should shape how the outlet feels and works. Machine price alone does not explain why a customer would return.",
    examine: "Comfort, hygiene, payment convenience, loyalty and reliable service.",
    outcome: "A customer experience direction matched to the catchment.",
  },
  {
    title: "Implementation & support",
    short: "Carry the plan through opening day.",
    question: "How does the plan become a working outlet?",
    explanation: "Once the direction is agreed, the choices move into layout, equipment, technical delivery and launch preparation. The ongoing support scope is made explicit.",
    examine: "Layout, machine selection, utilities, installation, commissioning and after-sales arrangements.",
    outcome: "An implementation scope to confirm in the proposal.",
  },
] as const;

type Decision = (typeof decisions)[number];

function DecisionDetail({ decision, mobile = false }: { decision: Decision; mobile?: boolean }) {
  return (
    <div className={`bg-navy text-white ${mobile ? "rounded-[20px] p-6" : "flex h-full min-h-[430px] flex-col rounded-[26px] p-9 xl:p-12"}`}>
      <div>
        <h3 className={`font-display font-medium leading-[1.04] ${mobile ? "text-[28px]" : "max-w-lg text-[39px] xl:text-[46px]"}`}>
          {decision.question}
        </h3>
        <p className="mt-5 max-w-xl text-[16px] leading-relaxed text-white/75">{decision.explanation}</p>
      </div>
      <div className={`${mobile ? "mt-7 space-y-6" : "mt-9 grid gap-8 sm:grid-cols-2"}`}>
        <div>
          <p className="text-sm font-semibold text-cyan">What we examine</p>
          <p className="mt-2 text-[15px] leading-relaxed text-white/80">{decision.examine}</p>
        </div>
        <div>
          <p className="text-sm font-semibold text-cyan">What you can decide</p>
          <p className="mt-2 text-[15px] leading-relaxed text-white/80">{decision.outcome}</p>
        </div>
      </div>
    </div>
  );
}

export function Consultancy({ eyebrow }: { eyebrow?: string }) {
  const [active, setActive] = useState(0);

  return (
    <section id="consultancy" className="scroll-mt-20 bg-[#f8fbfd] py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5">
        <Reveal variant="fade" className="grid items-end gap-6 lg:grid-cols-[1.05fr_0.95fr] lg:gap-20">
          <hgroup>
            {eyebrow && <p className="mb-4 text-xs font-bold uppercase tracking-[0.16em] text-cyan-deep">{eyebrow}</p>}
            <h2 className="font-display max-w-2xl text-balance text-[44px] font-medium leading-[1.02] text-navy sm:text-[64px]">
              Make the right decisions first.
            </h2>
          </hgroup>
          <p className="max-w-xl text-[17px] leading-relaxed text-muted">
            Consultancy connects the location, investment, customer experience and delivery before a machine quotation becomes a business plan.
          </p>
        </Reveal>

        <div className="consultancy-grid mt-12 grid gap-5 lg:grid-cols-[0.78fr_1.22fr] lg:gap-8">
          <div className="space-y-2" aria-label="Consultancy decisions">
            {decisions.map((decision, index) => (
              <div key={decision.title}>
                <button
                  type="button"
                  aria-pressed={active === index}
                  onClick={() => setActive(index)}
                  className={`group flex min-h-[86px] w-full items-center justify-between gap-4 rounded-[18px] px-5 py-4 text-left transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan sm:px-7 ${active === index ? "bg-cyan-pale text-navy" : "bg-white text-navy hover:bg-[#edf5f9]"}`}
                >
                  <span>
                    <span className="font-display block text-[23px] font-medium leading-[1.08] sm:text-[27px]">{decision.title}</span>
                    <span className="mt-1.5 block text-sm leading-snug text-muted">{decision.short}</span>
                  </span>
                  <ArrowUpRight size={19} className={`shrink-0 transition-transform duration-200 ${active === index ? "text-cyan-deep" : "text-navy/40 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"}`} aria-hidden="true" />
                </button>
                {active === index && <div className="consultancy-detail mt-2 lg:hidden"><DecisionDetail decision={decision} mobile /></div>}
              </div>
            ))}
          </div>
          <div key={active} className="consultancy-detail hidden lg:block" role="region" aria-live="polite" aria-label={`${decisions[active].title} details`}>
            <DecisionDetail decision={decisions[active]} />
          </div>
        </div>

        <Reveal className="mt-8 flex flex-wrap items-center justify-between gap-5">
          <p className="max-w-xl text-sm leading-relaxed text-muted">Recommendations and project scope are discussed with you, then confirmed in the proposal.</p>
          <a href="/advisory" className="group inline-flex items-center gap-2 text-[15px] font-semibold text-cyan-deep hover:text-navy focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan">
            Explore our consultancy process <ArrowRight size={18} className="transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true" />
          </a>
        </Reveal>
      </div>
    </section>
  );
}
