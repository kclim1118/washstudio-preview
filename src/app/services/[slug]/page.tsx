import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, ArrowUpRight, ChevronDown } from "lucide-react";
import { Reveal } from "@/components/reveal";
import { servicePages } from "@/lib/service-pages";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return servicePages.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const service = servicePages.find((item) => item.slug === slug);
  if (!service) return {};
  return {
    title: service.title,
    description: service.intro,
    alternates: { canonical: `/services/${slug}` },
  };
}

export default async function ServicePage({ params }: Props) {
  const { slug } = await params;
  const service = servicePages.find((item) => item.slug === slug);
  if (!service) notFound();
  const currentIndex = servicePages.indexOf(service);

  return (
    <>
      <section className="relative overflow-hidden bg-deep text-white">
        <div className="absolute inset-0" aria-hidden="true">
          <Image src={service.image} alt="" fill priority sizes="100vw" className="object-cover opacity-30" />
          <div className="absolute inset-0 bg-gradient-to-r from-deep via-deep/90 to-deep/40" />
        </div>
        <div className="relative mx-auto max-w-7xl px-5 pb-24 pt-44 sm:pb-32 sm:pt-52">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-cyan">Services / 0{currentIndex + 1}</p>
          <h1 className="font-display mt-5 max-w-4xl text-balance text-[50px] font-medium leading-[1.01] sm:text-[76px]">{service.title}</h1>
          <p className="mt-7 max-w-2xl text-[19px] leading-relaxed text-white/75">{service.intro}</p>
          <Link href="/contact-us" className="btn-press mt-9 inline-flex items-center gap-2 rounded-full bg-yellow px-6 py-3.5 font-mono text-[13px] font-bold uppercase tracking-[0.06em] text-navy">Book a Consultation <ArrowRight size={16} aria-hidden="true" /></Link>
        </div>
      </section>

      <section className="bg-white py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-5">
          <Reveal className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-cyan-deep">The question to answer</p>
              <h2 className="font-display mt-5 max-w-xl text-balance text-[42px] font-medium leading-[1.04] text-navy sm:text-[58px]">{service.question}</h2>
            </div>
            <div className="flex flex-col justify-end">
              <p className="max-w-xl text-[19px] leading-relaxed text-muted">{service.lead}</p>
              <p className="mt-5 max-w-xl text-[16px] leading-relaxed text-muted">{service.decisionContext}</p>
            </div>
          </Reveal>
          <div className="mt-16 grid gap-4 md:grid-cols-3">
            {service.scope.map((item) => (
              <Reveal key={item.title} className="rounded-[22px] border border-[#d7e2ea] bg-[#f8fbfd] p-7 sm:p-9">
                <p className="font-mono text-xs font-bold uppercase tracking-[0.08em] text-cyan-deep">What we examine</p>
                <h3 className="font-display mt-10 text-[30px] font-medium leading-tight text-navy">{item.title}</h3>
                <p className="mt-4 text-[16px] leading-relaxed text-muted">{item.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-navy py-24 text-white sm:py-32">
        <div className="mx-auto grid max-w-7xl gap-14 px-5 lg:grid-cols-[0.82fr_1.18fr] lg:gap-20">
          <Reveal className="lg:sticky lg:top-28 lg:self-start">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-cyan">How the work moves</p>
            <h2 className="font-display mt-5 max-w-xl text-balance text-[42px] font-medium leading-[1.04] text-white sm:text-[58px]">{service.processHeadline}</h2>
            <p className="mt-6 max-w-lg text-[17px] leading-relaxed text-white/70">{service.processIntro}</p>
          </Reveal>
          <ol className="border-t border-white/20">
            {service.process.map((step, index) => (
              <li key={step.title} className="border-b border-white/20 py-8 sm:py-10">
                <Reveal className="grid gap-4 sm:grid-cols-[64px_1fr] sm:gap-6">
                  <span className="font-mono text-sm font-bold text-cyan">0{index + 1}</span>
                  <div>
                    <h3 className="font-display text-[29px] font-medium leading-[1.08] text-white sm:text-[34px]">{step.title}</h3>
                    <p className="mt-3 max-w-xl text-[16px] leading-relaxed text-white/65">{step.text}</p>
                  </div>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="bg-[#f8fbfd] py-24 sm:py-32">
        <div className="mx-auto grid max-w-7xl gap-14 px-5 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          <Reveal>
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-cyan-deep">What to bring</p>
            <h2 className="font-display mt-5 max-w-xl text-balance text-[42px] font-medium leading-[1.04] text-navy sm:text-[58px]">Start with what you know.</h2>
            <p className="mt-6 max-w-lg text-[17px] leading-relaxed text-muted">{service.prepareIntro}</p>
          </Reveal>
          <div className="border-t border-[#d7e2ea]">
            {service.prepare.map((item) => (
              <Reveal key={item} className="flex gap-4 border-b border-[#d7e2ea] py-6 sm:py-7">
                <span aria-hidden="true" className="mt-2 h-2 w-2 shrink-0 rounded-full bg-cyan" />
                <p className="font-display max-w-xl text-[23px] font-medium leading-[1.18] text-navy sm:text-[28px]">{item}</p>
              </Reveal>
            ))}
          </div>
        </div>
        <Reveal className="mx-auto mt-16 grid max-w-7xl gap-6 px-5 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-cyan-deep">What this helps clarify</p>
          <div className="border-l-2 border-cyan pl-6 sm:pl-8">
            <h3 className="font-display text-[30px] font-medium leading-[1.08] text-navy sm:text-[38px]">{service.clarifyTitle}</h3>
            <p className="mt-4 max-w-2xl text-[17px] leading-relaxed text-muted">{service.clarifyText}</p>
          </div>
        </Reveal>
      </section>

      <section className="bg-white py-24 sm:py-32">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 lg:grid-cols-[0.78fr_1.22fr] lg:gap-20">
          <Reveal>
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-cyan-deep">Common questions</p>
            <h2 className="font-display mt-5 max-w-md text-balance text-[42px] font-medium leading-[1.04] text-navy sm:text-[58px]">Before you go further.</h2>
          </Reveal>
          <div className="border-t border-[#d7e2ea]">
            {service.faqs.map((faq) => (
              <details key={faq.question} className="group border-b border-[#d7e2ea]">
                <summary className="flex cursor-pointer list-none items-start justify-between gap-5 py-7 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan [&::-webkit-details-marker]:hidden">
                  <span className="font-display max-w-xl text-[23px] font-medium leading-[1.14] text-navy sm:text-[28px]">{faq.question}</span>
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-cyan-pale text-navy transition-transform group-open:rotate-180 motion-reduce:transition-none"><ChevronDown size={17} aria-hidden="true" /></span>
                </summary>
                <p className="max-w-xl pb-7 pr-12 text-[16px] leading-relaxed text-muted">{faq.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#eaf4f8] py-20 sm:py-24">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 lg:grid-cols-[1fr_1fr] lg:items-end lg:gap-20">
          <Reveal>
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-cyan-deep">What you take away</p>
            <h2 className="font-display mt-5 text-balance text-[42px] font-medium leading-[1.04] text-navy sm:text-[58px]">A clearer next decision.</h2>
          </Reveal>
          <div>
            <p className="text-[18px] leading-relaxed text-muted">{service.outcome}</p>
            <Link href={service.relatedHref} className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-cyan-deep hover:text-navy">{service.relatedLabel} <ArrowUpRight size={17} aria-hidden="true" /></Link>
          </div>
        </div>
      </section>
    </>
  );
}
