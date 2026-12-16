import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/reveal";

export const metadata: Metadata = {
  title: "Meet the Principal Consultant — Deric Tan",
  description:
    "Meet Deric Tan, Wash Studio's co-founder and principal consultant, and learn how business planning connects with technical delivery and ongoing support.",
  alternates: { canonical: "/principal-consultant" },
};

const perspectives = [
  {
    label: "Business perspective",
    title: "Deric Tan · Director",
    description:
      "Discuss your investment objectives, ownership direction and the decisions behind your proposed outlet.",
  },
  {
    label: "Technical capability",
    title: "Planning through maintenance",
    description:
      "Business recommendations need to work within the physical and operating requirements of the site.",
  },
  {
    label: "Our approach",
    title: "Surface risks before the proposal",
    description:
      "An assessment may point to a revised budget, a different machine mix or further investigation before you commit.",
  },
];

export default function AboutPage() {
  return (
    <>
      <section className="relative overflow-hidden bg-deep text-white">
        <div aria-hidden="true" className="absolute inset-0 opacity-15" style={{ backgroundImage: "linear-gradient(rgba(255,255,255,.16) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.16) 1px, transparent 1px)", backgroundSize: "72px 72px" }} />
        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 pb-20 pt-40 lg:min-h-[680px] lg:grid-cols-[1.05fr_0.95fr] lg:gap-20 lg:py-36">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-cyan">Meet the Principal Consultant</p>
            <h1 className="font-display mt-5 max-w-3xl text-balance text-[48px] font-medium leading-[1.02] tracking-[-0.03em] sm:text-[72px]">
              The Person Behind the Plan.
            </h1>
            <p className="mt-7 max-w-xl text-[18px] leading-relaxed text-white/75">
              Deric Tan is the co-founder and principal consultant of Wash Studio. His work connects site assessment, customer demand, equipment decisions and technical delivery, so every recommendation is grounded in a clear business case.
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-5">
              <Link href="/contact-us" className="btn-press inline-flex items-center gap-2 rounded-full bg-yellow px-6 py-3.5 font-mono text-[13px] font-bold uppercase tracking-[0.06em] text-navy">
                Book a Consultation <ArrowRight size={16} aria-hidden="true" />
              </Link>
              <Link href="/advisory" className="inline-flex items-center gap-2 text-sm font-semibold text-white/80 transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan">
                See our approach <ArrowUpRight size={17} aria-hidden="true" />
              </Link>
            </div>
          </div>
          <figure className="relative min-h-[420px] overflow-hidden rounded-[24px] bg-[#d9e0e6] sm:min-h-[550px] lg:min-h-[570px]">
            <Image src="/deric-tan-profileimage.png" alt="Portrait of Deric Tan, co-founder of Wash Studio" fill priority sizes="(min-width: 1024px) 42vw, 100vw" className="object-cover object-[center_25%]" />
            <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-deep/90 via-deep/55 to-transparent px-6 pb-6 pt-20">
              <span className="block font-display text-[28px] font-medium leading-none text-white">Deric Tan</span>
              <span className="mt-2 block text-xs font-semibold uppercase tracking-[0.12em] text-white/75">Co-founder · Principal Consultant</span>
            </figcaption>
          </figure>
        </div>
      </section>

      <section className="bg-white py-24 sm:py-32">
        <div className="mx-auto grid max-w-7xl gap-14 px-5 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          <Reveal className="lg:sticky lg:top-28 lg:self-start">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-cyan-deep">The work behind the advice</p>
            <h2 className="font-display mt-5 max-w-xl text-balance text-[42px] font-medium leading-[1.04] tracking-[-0.03em] text-navy sm:text-[58px]">
              Business experience backed by implementation capability.
            </h2>
            <p className="mt-7 max-w-lg text-[17px] leading-relaxed text-muted">
              Wash Studio is the laundromat brand of Duo Art Resources Sdn Bhd. Our experience covers outlet setup, franchising, payment systems and technical support.
            </p>
          </Reveal>
          <div className="border-t border-[#d7e2ea]">
            {perspectives.map((item) => (
              <Reveal key={item.label} variant="fade" className="grid gap-3 border-b border-[#d7e2ea] py-9 sm:grid-cols-[0.48fr_1fr] sm:gap-6 sm:py-11">
                <p className="text-xs font-bold uppercase tracking-[0.11em] text-cyan-deep">{item.label}</p>
                <div>
                  <h3 className="font-display text-[28px] font-medium leading-[1.08] text-navy sm:text-[32px]">{item.title}</h3>
                  <p className="mt-4 max-w-xl text-[16px] leading-relaxed text-muted">{item.description}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#eaf4f8] py-20 sm:py-24">
        <Reveal className="mx-auto flex max-w-7xl flex-col gap-8 px-5 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-cyan-deep">Before you commit</p>
            <h2 className="font-display mt-4 text-balance text-[40px] font-medium leading-[1.04] tracking-[-0.03em] text-navy sm:text-[58px]">Make the important decisions visible.</h2>
            <p className="mt-5 max-w-2xl text-[17px] leading-relaxed text-muted">We help investors compare an independent setup with the Wash Studio franchise, understand investment assumptions and plan what happens after installation.</p>
          </div>
          <Link href="/contact-us" className="btn-press inline-flex shrink-0 items-center gap-2 rounded-full bg-navy px-7 py-4 font-mono text-[13px] font-bold uppercase tracking-[0.06em] text-white">
            Speak with our team <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </Reveal>
      </section>
    </>
  );
}
