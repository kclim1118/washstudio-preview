import type { Metadata } from "next";
import Image from "next/image";
import { FranchiseClosing } from "@/components/franchise-closing";
import { Reveal } from "@/components/reveal";

export const metadata: Metadata = {
  title: "Steps to Own a Laundry Franchise",
  description: "See the eight steps to opening a Wash Studio laundry franchise, from the initial consultation to opening day.",
  alternates: { canonical: "/how-to-become-laundry-franchise-owner" },
};

const concerns = [
  "Improving your return on investment while managing risk",
  "Maintaining your lifestyle with a steady income after retirement",
  "Supporting your family if you lose your job",
  "Finding the time to start a business while working",
];

const steps = [
  "Initial Business Consultation",
  "Finalization of Terms & Contract Signing",
  "Site Selection & Mutual Agreement",
  "Outlet Design, Setup, & Renovation",
  "Equipment Installation, Testing, & Commissioning",
  "Comprehensive Staff Training",
  "Local Awareness Campaign & Grand Opening Promotion",
  "Opening Ceremony & Consumer Education on Equipment Usage",
];

export default function LaundryFranchiseOwnerPage() {
  return (
    <>
      <section aria-labelledby="owner-title" className="relative flex min-h-[430px] items-end overflow-hidden bg-deep text-white sm:min-h-[500px]">
        <Image src="/photo-gallery/hero.jpg" alt="" fill preload sizes="100vw" className="object-cover" />
        <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-r from-deep/95 via-deep/80 to-deep/50" />
        <div className="relative mx-auto w-full max-w-7xl px-5 pb-16 pt-40 sm:pb-20">
          <p className="rise-in text-xs font-bold uppercase tracking-[0.16em] text-cyan">
            Franchise Ownership
          </p>
          <h1 id="owner-title" className="hero-title-enter font-display mt-5 max-w-5xl text-balance text-[clamp(2.5rem,6vw,4.75rem)] font-medium leading-[1.02] tracking-[-0.035em]">
            Steps to Own a Laundry Franchise
          </h1>
          <p className="rise-in mt-6 max-w-2xl text-[17px] leading-relaxed text-white/85 sm:text-[19px]" style={{ animationDelay: "160ms" }}>
            Opening a laundromat takes capital and involves risk. A franchise offers another route into the laundry business, with support through setup and opening.
          </p>
        </div>
      </section>

      <section aria-labelledby="owner-concerns-title" className="bg-white py-16 sm:py-24">
        <Reveal className="mx-auto grid max-w-7xl items-center gap-8 px-5 lg:grid-cols-2 lg:gap-16">
          <div>
            <h2 id="owner-concerns-title" className="font-display text-balance text-[clamp(2.25rem,4vw,3.625rem)] font-medium leading-[1.04] tracking-[-0.03em] text-navy">
              What are your concerns?
            </h2>
            <ul className="mt-6 max-w-xl list-disc space-y-3 pl-5 text-[17px] leading-relaxed text-muted marker:text-cyan-deep">
              {concerns.map((concern) => <li key={concern}>{concern}</li>)}
            </ul>
            <p className="mt-6 max-w-xl text-[17px] leading-relaxed text-muted">
              Wash Studio<sup>®</sup> Laundry helps you work through these questions and decide whether a franchise fits your financial and personal goals.
            </p>
          </div>
          <div className="relative aspect-[16/10] overflow-hidden rounded-[24px] bg-cyan-pale">
            <Image src="/laundry-franchise/handshake.png" alt="" fill sizes="(min-width: 1280px) 588px, (min-width: 1024px) 50vw, 100vw" className="object-cover object-[78%_center]" />
          </div>
        </Reveal>
      </section>

      <section className="relative isolate overflow-hidden bg-deep text-white" aria-label="Be inspired">
        <Image src="/laundry-franchise/inspiration.jpg" alt="" fill sizes="100vw" className="object-cover" />
        <div aria-hidden="true" className="absolute inset-0 bg-deep/85" />
        <figure className="relative mx-auto max-w-7xl px-5 py-16 sm:py-24">
          <blockquote className="font-display max-w-4xl text-balance text-[clamp(1.75rem,4vw,3.25rem)] font-medium leading-[1.1] tracking-[-0.02em]">
            “Whenever you see a successful business, someone once made a courageous decision”
          </blockquote>
          <figcaption className="mt-5 text-sm font-semibold text-white/85">Peter F. Drucker</figcaption>
        </figure>
      </section>

      <section aria-labelledby="joining-process-title" className="bg-white py-16 sm:py-24">
        <Reveal className="mx-auto max-w-7xl px-5">
          <h2 id="joining-process-title" className="font-display text-[clamp(2.25rem,4vw,3.625rem)] font-medium leading-[1.04] tracking-[-0.03em] text-navy">
            Joining Process
          </h2>
          <p className="mt-5 text-[17px] leading-relaxed text-muted">
            From the first consultation to opening day.
          </p>
          <ol role="list" className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((step, index) => (
              <li key={step} className="flex min-h-28 items-start gap-3 rounded-[20px] bg-[#f3f8fb] p-5">
                <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-cyan-pale font-mono text-sm font-bold text-cyan-deep" aria-hidden="true">{index + 1}</span>
                <span className="pt-1.5 font-semibold leading-snug text-navy">{step}</span>
              </li>
            ))}
          </ol>
        </Reveal>
      </section>

      <FranchiseClosing />
    </>
  );
}
