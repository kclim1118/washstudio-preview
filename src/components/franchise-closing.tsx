import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Reveal } from "./reveal";

export function FranchiseClosing({ children }: { children?: ReactNode }) {
  return (
    <section aria-labelledby="franchise-closing-title" className="bg-[#eaf4f8] py-20 sm:py-24">
      <Reveal className="mx-auto flex max-w-7xl flex-col items-start gap-8 px-5 lg:flex-row lg:items-end lg:justify-between">
        <div className="min-w-0 max-w-3xl">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-cyan-deep">Your next step</p>
          <h2 id="franchise-closing-title" className="font-display mt-4 text-balance text-[40px] font-medium leading-[1.03] tracking-[-0.03em] text-navy sm:text-[58px]">
            Laundry Franchise Opportunities
          </h2>
          <div className="mt-5 max-w-2xl space-y-3 text-[17px] leading-relaxed text-muted">
            {children ?? (
              <p>Talk to Wash Studio<sup>®</sup> Laundry Malaysia about opening a self-service laundromat. Our team can help you work through the setup from the first conversation to opening day.</p>
            )}
          </div>
        </div>
        <Link href="/contact-us" className="btn-press inline-flex min-h-11 shrink-0 items-center gap-3 rounded-full bg-yellow px-7 py-4 font-mono text-[13px] font-bold uppercase tracking-[0.08em] text-navy focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-navy">
          Book a Consultation <ArrowUpRight size={17} aria-hidden="true" />
        </Link>
      </Reveal>
    </section>
  );
}
