import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/reveal";

export const metadata: Metadata = {
  title: "Coin Laundry Setup Services",
  description: "Commercial laundry equipment supply, installation, warranty, preventive maintenance, repairs and spare parts from Wash Studio in Malaysia.",
  alternates: { canonical: "/laundry-setup-services" },
};

const support = [
  {
    title: "Experienced Technical Team",
    description: "Our experienced technical teams are all fully trained and qualified to support your business operations by ensuring a sustainable high performance equipment .",
  },
  {
    title: "Warranty",
    description: "You can operate your 24/7 laundry business smoothly with a peace of mind. All our Washers and Tumble Dryers come with a 3-year warranty period.",
  },
  {
    title: "Preventive Maintenance Program",
    description: "We provide 3 times per annum scheduled preventive maintenance to ensure all machines are performing at optimal level, thereby delivering efficient and effective washing and drying.",
  },
  {
    title: "Equipment Spare Parts",
    description: "In an inevitable parts replacement, our warehouse is fully stocked with equipment parts for any repairs. Minimizing machine downtime, reducing business operating hour losses and keeping customers happy.",
  },
];

export default function LaundrySetupServicesPage() {
  return (
    <>
      <section className="relative overflow-hidden bg-deep text-white" aria-labelledby="laundry-hero-heading">
        <Image
          src="/equipment/commercial-washers-hero.jpg"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div aria-hidden="true" className="absolute inset-0 bg-deep/75" />
        <div className="relative mx-auto max-w-7xl px-5 pb-16 pt-36 sm:pb-20 sm:pt-44">
          <p className="rise-in text-xs font-bold uppercase tracking-[0.16em] text-cyan">
            Laundry Setup Services
          </p>
          <h1 id="laundry-hero-heading" className="hero-title-enter font-display mt-5 max-w-5xl text-balance text-[clamp(2.5rem,6vw,4.75rem)] font-medium leading-[1.02] tracking-[-0.035em]">
            Setting Up a Coin Laundry Business
          </h1>
          <p className="rise-in mt-6 max-w-2xl text-[17px] leading-relaxed text-white/85 sm:text-[19px]" style={{ animationDelay: "160ms" }}>
            Wash Studio® Laundry help you to setting up a Self Service Coin Laundry Business in Malaysia.
          </p>
        </div>
      </section>

      <section className="bg-white py-16 sm:py-24" aria-labelledby="laundry-setup-heading">
        <Reveal className="mx-auto grid max-w-7xl items-start gap-8 px-5 md:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          <Image
            src="/equipment/laundry-setup-services.jpg"
            alt="Stacked Electrolux Professional laundry machines"
            width={700}
            height={700}
            sizes="(min-width: 1280px) 500px, (min-width: 768px) 42vw, calc(100vw - 40px)"
            className="aspect-square w-full rounded-[20px] object-cover"
          />
          <div className="lg:pt-3">
            <h2 id="laundry-setup-heading" className="font-display text-balance text-[clamp(2.5rem,4.4vw,4rem)] font-medium leading-[1.04] tracking-[-0.035em] text-navy">
              Coin Laundry Setup Services
            </h2>
            <div className="mt-6 max-w-2xl space-y-5 text-[17px] leading-relaxed text-muted sm:text-[18px]">
              <p>
                Wash Studio<sup>®</sup> Laundry offers professional laundry setup services; from supply, installation, maintenance, service and repair for a comprehensive range of commercial laundry equipment. Our customer call service is a rapid response 24/7 that covers nationwide.
              </p>
              <p>
                Our Sales Consultants have hands-on experience in the <strong>entire process of laundry business set-up</strong> and its operations. Some of them own launderette themselves too. They know what it takes to set up and run the business sustainably and profitably.
              </p>
            </div>
            <Link href="/contact-us" className="btn-press mt-8 inline-flex items-center gap-3 rounded-full bg-yellow px-6 py-4 font-mono text-[13px] font-bold uppercase tracking-[0.08em] text-navy focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-navy sm:px-7">
              Book a Consultation <ArrowUpRight size={17} aria-hidden="true" />
            </Link>
          </div>
        </Reveal>
      </section>

      <section className="bg-[#f3f8fb] py-20 sm:py-28" aria-labelledby="laundry-support-heading">
        <Reveal className="mx-auto grid max-w-7xl gap-10 px-5 lg:grid-cols-[0.82fr_1.18fr] lg:gap-20">
          <h2 id="laundry-support-heading" className="font-display max-w-lg text-balance text-[38px] font-medium leading-[1.04] tracking-[-0.03em] text-navy sm:text-[52px]">
            Setup and ongoing support
          </h2>
          <div className="divide-y divide-line border-y border-line">
            {support.map(({ title, description }) => (
              <div key={title} className="py-7 sm:py-9">
                <h3 className="font-display text-[27px] font-medium leading-[1.12] text-navy sm:text-[33px]">
                  {title}
                </h3>
                <p className="mt-3 max-w-xl text-[16px] leading-relaxed text-muted">
                  {description}
                </p>
              </div>
            ))}
          </div>
        </Reveal>
      </section>
    </>
  );
}
