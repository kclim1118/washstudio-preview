import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/reveal";
import { RollingText } from "@/components/rolling-text";

type Step = { title: string; description: string };

export type InvestmentPageContent = {
  eyebrow: string;
  title: string;
  intro: string;
  heroImage: string;
  heroAlt: string;
  openingLabel: string;
  openingTitle: string;
  openingText: string;
  openingSteps: [Step, Step, Step, Step];
  processLabel: string;
  processTitle: string;
  processIntro: string;
  processSteps: [Step, Step, Step, Step, Step, Step];
  closingTitle: string;
  closingText: string;
  note?: string;
};

const CARD_THEMES = [
  "bg-cyan text-white",
  "bg-yellow text-navy",
  "bg-navy text-white",
  "bg-white text-navy",
] as const;

export function InvestmentPage({
  content,
  slowHero = false,
  beforeProcess,
  beforeClosing,
}: {
  content: InvestmentPageContent;
  slowHero?: boolean;
  beforeProcess?: ReactNode;
  beforeClosing?: ReactNode;
}) {
  return (
    <>
      <section className="relative overflow-hidden bg-deep">
        <div className="absolute inset-0" aria-hidden="true">
          <Image
            src={content.heroImage}
            alt={content.heroAlt}
            fill
            priority
            sizes="100vw"
            className="object-cover object-center"
          />
          <div className="absolute inset-0 bg-deep/50" />
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/45 to-black/10" />
        </div>

        <div className="relative z-10 mx-auto max-w-7xl px-5 pb-20 pt-44 sm:pb-24 sm:pt-52">
          <p className="rise-in text-xs font-bold uppercase tracking-[0.16em] text-white">
            {content.eyebrow}
          </p>
          <h1 className={`${slowHero ? "hero-title-enter" : "rise-in"} font-display mt-4 max-w-5xl text-balance text-[48px] font-medium leading-[1.02] tracking-[-0.03em] text-white sm:text-[76px]`}>
            {content.title}
          </h1>
          <p className="rise-in font-display mt-6 max-w-xl text-[17px] font-medium leading-relaxed text-white/80" style={{ animationDelay: slowHero ? "160ms" : "80ms" }}>
            {content.intro}
          </p>

          <div className="mt-20 grid gap-12 lg:mt-24 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
            <Reveal className="lg:sticky lg:top-28 lg:self-start">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-cyan">
                {content.openingLabel}
              </p>
              <h2 className="font-display mt-4 max-w-lg text-balance text-[30px] font-medium leading-[1.05] tracking-[-0.02em] text-white sm:text-[40px]">
                {content.openingTitle}
              </h2>
              <p className="mt-5 max-w-md leading-relaxed text-white/75">
                {content.openingText}
              </p>
              <Link
                href="/#book"
                className="btn-press btn-roll mt-6 inline-flex items-center gap-2 rounded-full bg-yellow px-6 py-3.5 font-mono text-[13px] font-bold uppercase tracking-[0.08em] text-navy"
              >
                <span className="btn-roll-text"><RollingText text="Book a Consultation" /></span>
                <ArrowRight size={15} aria-hidden="true" />
              </Link>
            </Reveal>

            <div className="grid gap-4 sm:grid-cols-2">
              {content.openingSteps.map((step, index) => (
                <Reveal key={step.title} delay={Math.min(index * 0.06, 0.18)} className="h-full">
                  <div className={`flex h-full min-h-[230px] flex-col rounded-[20px] p-6 ${CARD_THEMES[[0, 1, 1, 0][index]]}`}>
                    <p className="font-mono text-xs font-bold tracking-[0.08em] opacity-60">0{index + 1}</p>
                    <h3 className="font-display mt-4 text-[29px] font-medium leading-[1.06] tracking-[-0.02em]">
                      {step.title}
                    </h3>
                    <p className="mt-auto pt-6 text-[15px] font-medium leading-relaxed opacity-75">
                      {step.description}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {beforeProcess}

      <section className="bg-white py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-5">
          <div className="relative overflow-hidden rounded-[32px] bg-gradient-to-br from-[#0b233a] via-[#0a4a6e] to-[#009bd6] px-5 py-16 sm:px-10 sm:py-20 lg:p-16">
            <div
              aria-hidden="true"
              className="absolute inset-0"
              style={{
                backgroundImage: "linear-gradient(rgba(255,255,255,0.07) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.07) 1px, transparent 1px)",
                backgroundSize: "72px 72px",
              }}
            />
            <div className="relative">
              <Reveal className="mx-auto max-w-3xl text-center">
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-white/85">
                  {content.processLabel}
                </p>
                <h2 className="font-display mt-4 text-balance text-[42px] font-medium leading-[1.02] tracking-[-0.03em] text-white sm:text-[64px]">
                  {content.processTitle}
                </h2>
                <p className="mx-auto mt-4 max-w-xl leading-relaxed text-white/75">
                  {content.processIntro}
                </p>
              </Reveal>

              <div className="mx-auto mt-16 grid max-w-6xl gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {content.processSteps.map((step, index) => (
                  <Reveal key={step.title} delay={Math.min(index * 0.06, 0.18)} className="h-full">
                    <div className={`flex h-full min-h-[240px] flex-col rounded-[20px] p-6 ${CARD_THEMES[[2, 1, 3, 3, 2, 1][index]]}`}>
                      <p className="font-mono text-xs font-bold tracking-[0.08em] opacity-60">0{index + 1}</p>
                      <h3 className="font-display mt-4 text-[29px] font-medium leading-[1.06] tracking-[-0.02em]">
                        {step.title}
                      </h3>
                      <p className="mt-auto pt-6 text-[15px] font-medium leading-relaxed opacity-75">
                        {step.description}
                      </p>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {beforeClosing}

      <section className="bg-[#eaf4f8] py-20 sm:py-24">
        <Reveal className="mx-auto flex max-w-7xl flex-col items-start gap-8 px-5 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-cyan-deep">Your next step</p>
            <h2 className="font-display mt-4 text-balance text-[40px] font-medium leading-[1.03] tracking-[-0.03em] text-navy sm:text-[58px]">
              {content.closingTitle}
            </h2>
            <p className="mt-5 max-w-2xl text-[17px] leading-relaxed text-muted">{content.closingText}</p>
            {content.note && <p className="mt-5 max-w-2xl text-sm leading-relaxed text-muted">{content.note}</p>}
          </div>
          <Link href="/#book" className="btn-press inline-flex shrink-0 items-center gap-3 rounded-full bg-yellow px-7 py-4 font-mono text-[13px] font-bold uppercase tracking-[0.08em] text-navy">
            Book a Consultation <ArrowUpRight size={17} aria-hidden="true" />
          </Link>
        </Reveal>
      </section>
    </>
  );
}
