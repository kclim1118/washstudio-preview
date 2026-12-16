import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";
import { FranchiseClosing } from "@/components/franchise-closing";
import { Reveal } from "@/components/reveal";

export const metadata: Metadata = {
  title: "Leasing & Finance",
  description: "Learn about leasing and financing options for a Wash Studio laundry business in Malaysia.",
  alternates: { canonical: "/laundry-franchise/laundry-business-loan" },
};

const requirements = [
  "Register or license your business in Malaysia. Enterprise registration is accepted.",
  "Sign the quotation and pay a token deposit. The original programme described the deposit as fully refundable if the application was unsuccessful.",
  "Have a clean financial track record to qualify for financing.",
  "The original leasing programme listed Malaysians aged 21 to 60 as eligible.",
];

export default function LaundryBusinessLoanPage() {
  return (
    <>
      <section aria-labelledby="finance-title" className="relative flex min-h-[430px] items-end overflow-hidden bg-deep text-white sm:min-h-[500px]">
        <Image src="/photo-gallery/hero.jpg" alt="" fill preload sizes="100vw" className="object-cover" />
        <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-r from-deep/95 via-deep/80 to-deep/50" />
        <div className="relative mx-auto w-full max-w-7xl px-5 pb-16 pt-40 sm:pb-20">
          <p className="rise-in text-xs font-bold uppercase tracking-[0.16em] text-cyan">
            Laundry Business Financing
          </p>
          <h1 id="finance-title" className="hero-title-enter font-display mt-5 max-w-5xl text-balance text-[clamp(2.5rem,6vw,4.75rem)] font-medium leading-[1.02] tracking-[-0.035em]">
            Leasing &amp; Finance
          </h1>
          <p className="rise-in mt-6 max-w-2xl text-[17px] leading-relaxed text-white/85 sm:text-[19px]" style={{ animationDelay: "160ms" }}>
            Wash Studio helps prospective operators explore leasing and financing options for a self-service laundromat.
          </p>
        </div>
      </section>

      <section aria-labelledby="leasing-requirements-title" className="bg-white py-16 sm:py-24">
        <Reveal className="mx-auto grid max-w-7xl items-start gap-8 px-5 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <h2 id="leasing-requirements-title" className="font-display text-balance text-[clamp(2.25rem,4vw,3.625rem)] font-medium leading-[1.04] tracking-[-0.03em] text-navy">
            Licensed Leasing Companies
          </h2>
          <div>
            <ul role="list" className="divide-y divide-line border-y border-line">
              {requirements.map((requirement) => (
                <li key={requirement} className="flex items-start gap-3 py-4 text-[17px] leading-relaxed text-navy">
                  <Check size={19} className="mt-1 shrink-0 text-cyan-deep" aria-hidden="true" />
                  {requirement}
                </li>
              ))}
            </ul>
            <p className="mt-5 text-sm leading-relaxed text-muted">
              Confirm current eligibility, approval conditions and deposit terms with the leasing provider before applying.
            </p>
          </div>
        </Reveal>
      </section>

      <section aria-labelledby="other-financing-title" className="bg-[#f3f8fb] py-16 sm:py-24">
        <Reveal className="mx-auto grid max-w-7xl items-center gap-8 px-5 lg:grid-cols-2 lg:gap-16">
          <div className="relative aspect-[3/2] overflow-hidden rounded-[24px] bg-cyan-pale">
            <Image src="/laundry-franchise/why-invest-in-laundry-business/franchise.jpg" alt="" fill sizes="(min-width: 1280px) 588px, (min-width: 1024px) 50vw, 100vw" className="object-cover" />
          </div>
          <div>
            <h2 id="other-financing-title" className="font-display text-balance text-[clamp(2.25rem,4vw,3.625rem)] font-medium leading-[1.04] tracking-[-0.03em] text-navy">
              Other financing options
            </h2>
            <p className="mt-5 max-w-xl text-[17px] leading-relaxed text-muted">
              Other avenues include financial institutions and government agencies. Options listed by Wash Studio include Credit Guarantee Corporation and Credit Leasing.
            </p>
            <p className="mt-4 max-w-xl text-[17px] leading-relaxed text-muted">
              Contact us for details about the requirements and how to apply for financing.
            </p>
            <Link href="/contact-us" className="mt-5 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-cyan-deep underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-deep">
              Contact Us <ArrowUpRight size={17} aria-hidden="true" />
            </Link>
          </div>
        </Reveal>
      </section>

      <FranchiseClosing />
    </>
  );
}
