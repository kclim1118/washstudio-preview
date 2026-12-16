import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";
import { Reveal } from "@/components/reveal";

export const metadata: Metadata = {
  title: "Why Invest in Laundry Business",
  description: "Explore Wash Studio’s self-service laundry business and franchise opportunities in Malaysia.",
  alternates: { canonical: "/laundry-franchise/why-invest-in-laundry-business" },
};

const benefits = [
  "High Success Rate",
  "No Experience Necessary",
  "Inelastic Demand",
  "Steady, All-Cash Business",
  "Scalable to Your Needs and Investment",
  "Limited Staffing Requirement",
  "Minimal Inventory",
  "Supported by the Industry Leader",
];

export default function WhyInvestInLaundryBusinessPage() {
  return (
    <>
      <section aria-labelledby="investment-hero-title" className="relative flex min-h-[430px] items-end overflow-hidden bg-deep text-white sm:min-h-[500px]">
        <Image src="/photo-gallery/hero.jpg" alt="" fill preload sizes="100vw" className="object-cover" />
        <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-r from-deep/95 via-deep/80 to-deep/45" />
        <div className="relative mx-auto w-full max-w-7xl px-5 pb-16 pt-40 sm:pb-20">
          <p className="rise-in text-xs font-bold uppercase tracking-[0.16em] text-cyan">
            Laundry Investment
          </p>
          <h1 id="investment-hero-title" className="hero-title-enter font-display mt-5 max-w-5xl text-balance text-[clamp(2.5rem,6vw,4.75rem)] font-medium leading-[1.02] tracking-[-0.035em]">
            Why Invest in Laundry Business
          </h1>
          <p className="rise-in mt-6 max-w-2xl text-[17px] leading-relaxed text-white/85 sm:text-[19px]" style={{ animationDelay: "160ms" }}>
            In launderette industry business, you have the ability to realise a 30-35% in return on your investment with possibility receiving a full payback period of within 2 years
          </p>
        </div>
      </section>

      <section aria-labelledby="why-invest-title" className="bg-white py-16 sm:py-24">
        <Reveal className="mx-auto grid max-w-7xl items-start gap-6 px-5 lg:grid-cols-[1fr_1fr] lg:gap-16">
          <h2 id="why-invest-title" className="font-display text-balance text-[clamp(2.25rem,4vw,3.625rem)] font-medium leading-[1.04] tracking-[-0.03em] text-navy">
            Why Invest in Self Service Laundry Business?
          </h2>
          <p className="max-w-xl text-[17px] leading-relaxed text-muted lg:pt-2">
            With the ongoing challenging economy, launderette business has been tested and proven that it is far more recession-proof than any other businesses. In good and bad times, people must have clean clothes. Launderettes are offering valuable services to communities everywhere.
          </p>
        </Reveal>
      </section>

      <section aria-labelledby="launderette-investing-title" className="bg-[#f3f8fb] py-16 sm:py-24">
        <Reveal className="mx-auto grid max-w-7xl items-center gap-9 px-5 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div className="relative aspect-[4/3] overflow-hidden rounded-[24px] bg-deep lg:aspect-[7/8]">
            <Image src="/laundry-franchise/why-invest-in-laundry-business/launderette.jpg" alt="" fill sizes="(min-width: 1280px) 480px, (min-width: 1024px) 40vw, 100vw" className="object-cover" />
          </div>
          <div>
            <h2 id="launderette-investing-title" className="font-display text-balance text-[clamp(2.25rem,4vw,3.625rem)] font-medium leading-[1.04] tracking-[-0.03em] text-navy">
              Investing in Self Service Launderette
            </h2>
            <p className="mt-5 max-w-2xl text-[17px] leading-relaxed text-muted">
              Are you interested in a reliable investment launderette opportunity? Do you want that investment opportunity to be both profitable and adaptable to your lifestyle? Then a launderette investment is exactly what you’re looking for. No alternative investment opportunities offer the unique combination of excellent ROI and owner freedom quite like the launderette business. And that’s just the tip of the iceberg when it comes to all the advantages that come with a launderette investment.
            </p>
            <ul role="list" className="mt-7 grid gap-x-5 gap-y-4 sm:grid-cols-2">
              {benefits.map((benefit) => (
                <li key={benefit} className="flex items-start gap-3 text-[15px] font-semibold leading-relaxed text-navy">
                  <Check size={18} className="mt-0.5 shrink-0 text-cyan-deep" aria-hidden="true" />
                  {benefit}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </section>

      <section aria-labelledby="franchise-enquiry-title" className="bg-[#eaf4f8] py-20 sm:py-24">
        <Reveal className="mx-auto flex max-w-7xl flex-col items-start gap-8 px-5 lg:flex-row lg:items-end lg:justify-between">
          <div className="min-w-0 max-w-3xl">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-cyan-deep">Your next step</p>
            <h2 id="franchise-enquiry-title" className="font-display mt-4 text-balance text-[40px] font-medium leading-[1.03] tracking-[-0.03em] text-navy sm:text-[58px]">
              Laundry Franchise Opportunities
            </h2>
            <p className="mt-5 max-w-2xl text-[17px] leading-relaxed text-muted">
              Come join us at Wash Studio<sup>®</sup> Laundry Malaysia where you’ll embark on your own business journey and live a stress-free life. We offer a one-stop solution to help you build a successful laundry business from the ground up.
            </p>
            <p className="mt-5 max-w-2xl text-sm leading-relaxed text-muted">
              Contact our experts to have your self-service coin operated launderette open in no time!
            </p>
          </div>
          <Link href="/contact-us" className="btn-press inline-flex shrink-0 items-center gap-3 rounded-full bg-yellow px-7 py-4 font-mono text-[13px] font-bold uppercase tracking-[0.08em] text-navy focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-navy">
            Book a Consultation <ArrowUpRight size={17} aria-hidden="true" />
          </Link>
        </Reveal>
      </section>
    </>
  );
}
