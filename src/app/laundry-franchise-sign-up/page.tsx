import type { Metadata } from "next";
import { Reveal } from "@/components/reveal";
import { FranchiseSignupForm } from "./franchise-signup-form";

export const metadata: Metadata = {
  title: "Become a Laundry Franchisee",
  description: "Apply to join the Wash Studio self-service laundry franchise network in Malaysia.",
  alternates: { canonical: "/laundry-franchise-sign-up" },
};

export default function LaundryFranchiseSignupPage() {
  return (
    <>
      <section aria-labelledby="signup-title" className="relative overflow-hidden bg-deep px-5 pb-20 pt-40 text-white sm:pb-24 sm:pt-48">
        <div
          aria-hidden="true"
          className="absolute inset-0 opacity-15"
          style={{
            backgroundImage: "linear-gradient(rgba(255,255,255,.16) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.16) 1px, transparent 1px)",
            backgroundSize: "72px 72px",
          }}
        />
        <div className="relative mx-auto max-w-7xl">
          <p className="rise-in text-xs font-bold uppercase tracking-[0.16em] text-cyan">
            Franchise Sign-Up
          </p>
          <h1 id="signup-title" className="hero-title-enter font-display mt-5 max-w-4xl text-balance text-[48px] font-medium leading-[1.02] tracking-[-0.03em] sm:text-[76px]">
            Become a Laundry Franchisee
          </h1>
          <p className="rise-in mt-6 max-w-2xl text-[17px] leading-relaxed text-white/70" style={{ animationDelay: "160ms" }}>
            Wash Studio<sup>®</sup> Laundry franchise opportunities in Malaysia.
          </p>
        </div>
      </section>

      <section aria-labelledby="application-title" className="bg-[#eaf4f8] py-16 sm:py-24">
        <div className="mx-auto grid max-w-7xl items-start gap-9 px-5 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <Reveal>
            <h2 id="application-title" className="font-display text-balance text-[clamp(2.25rem,4vw,3.625rem)] font-medium leading-[1.04] tracking-[-0.03em] text-navy">
              Apply Today!
            </h2>
            <p className="mt-5 max-w-lg text-[17px] leading-relaxed text-muted">
              Take the first step toward owning and operating a self-service laundry business. Apply to join the Wash Studio<sup>®</sup> Laundry franchise network.
            </p>
            <h3 className="font-display mt-9 text-[28px] font-medium leading-tight text-navy">Investment in Yourself</h3>
            <p className="mt-3 max-w-lg text-[17px] leading-relaxed text-muted">
              Explore self-employment through Wash Studio, with the opportunity to work flexible hours, build an income and grow the business at a pace that suits your goals.
            </p>
          </Reveal>
          <Reveal delay={0.08}>
            <FranchiseSignupForm />
          </Reveal>
        </div>
      </section>
    </>
  );
}
