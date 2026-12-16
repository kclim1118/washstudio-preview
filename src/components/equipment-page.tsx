import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/reveal";
import { EquipmentBrands } from "@/components/equipment-brands";
import { equipmentPages, type EquipmentPageContent } from "@/lib/equipment-pages";

export function EquipmentPage({ content, selectedRange }: { content: EquipmentPageContent; selectedRange?: "electrolux" | "simpleclean" }) {
  const related = equipmentPages.filter((page) => page.slug !== content.slug);

  return (
    <>
      <section className="relative flex min-h-[680px] items-end overflow-hidden bg-deep text-white sm:min-h-[720px]">
        <Image src={content.heroImage} alt={content.imageAlt} fill priority sizes="100vw" className="object-cover object-center" />
        <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-deep via-deep/75 to-deep/25 lg:bg-gradient-to-r lg:from-deep/95 lg:via-deep/70 lg:to-deep/15" />
        <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-deep/65 to-transparent" />
        <div className="relative mx-auto w-full max-w-7xl px-5 pb-20 pt-44 sm:pb-24 lg:pb-28">
          <p className="rise-in font-mono text-xs font-bold uppercase tracking-[0.16em] text-cyan">Equipment & support / {content.number}</p>
          <h1 className="rise-in font-display mt-6 max-w-[800px] text-balance text-[48px] font-medium leading-[1.01] tracking-[-0.035em] sm:text-[76px]">
            {content.title}
          </h1>
          <p className="rise-in mt-6 max-w-xl text-[17px] leading-relaxed text-white/85 sm:text-[19px]" style={{ animationDelay: "80ms" }}>
            {content.description}
          </p>
          <p className="mt-7 max-w-lg border-l-2 border-cyan pl-4 font-display text-[19px] font-medium text-white/90 sm:text-[22px]">{content.principle}</p>
          <Link href="/contact-us" className="btn-press mt-9 inline-flex items-center gap-3 rounded-full bg-yellow px-7 py-4 font-mono text-[13px] font-bold uppercase tracking-[0.08em] text-navy">
            Discuss your outlet <ArrowUpRight size={17} aria-hidden="true" />
          </Link>
        </div>
      </section>

      <section className="bg-white py-20 sm:py-28">
        <div className="mx-auto grid max-w-7xl gap-14 px-5 lg:grid-cols-[0.82fr_1.18fr] lg:gap-20">
          <Reveal className="lg:sticky lg:top-28 lg:self-start">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-cyan-deep">How it fits the business</p>
            <h2 className="font-display mt-5 text-balance text-[42px] font-medium leading-[1.02] tracking-[-0.03em] text-navy sm:text-[56px]">Plan the whole system.</h2>
            <p className="mt-6 max-w-lg text-[17px] leading-relaxed text-muted">{content.overview}</p>
          </Reveal>
          <div className="border-t border-line">
            {content.points.map((point, index) => (
              <Reveal key={point.title} className="grid gap-3 border-b border-line py-7 sm:grid-cols-[50px_1fr] sm:gap-5 sm:py-9">
                <span className="font-mono text-sm font-bold text-cyan-deep">0{index + 1}</span>
                <div>
                  <h3 className="font-display text-[27px] font-medium leading-[1.12] text-navy sm:text-[33px]">{point.title}</h3>
                  <p className="mt-3 max-w-xl text-[16px] leading-relaxed text-muted">{point.description}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {content.slug === "commercial-washers-dryers" && <EquipmentBrands initialRange={selectedRange} />}

      <section className="bg-[#eaf4f8] py-20 sm:py-24">
        <Reveal className="mx-auto flex max-w-7xl flex-col items-start gap-8 px-5 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-cyan-deep">Your next step</p>
            <h2 className="font-display mt-4 text-balance text-[40px] font-medium leading-[1.03] tracking-[-0.03em] text-navy sm:text-[58px]">{content.question}</h2>
            <p className="mt-5 max-w-2xl text-[17px] leading-relaxed text-muted">{content.nextStep}</p>
          </div>
          <Link href="/contact-us" className="btn-press inline-flex shrink-0 items-center gap-3 rounded-full bg-yellow px-7 py-4 font-mono text-[13px] font-bold uppercase tracking-[0.08em] text-navy">
            Book a Consultation <ArrowUpRight size={17} aria-hidden="true" />
          </Link>
        </Reveal>
      </section>

      <section className="bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-5">
          <Reveal className="flex flex-wrap items-end justify-between gap-5">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-cyan-deep">Explore the system</p>
              <h2 className="font-display mt-4 text-[38px] font-medium leading-[1.04] tracking-[-0.03em] text-navy sm:text-[50px]">The other pieces.</h2>
            </div>
            <Link href="/#equipment" className="inline-flex items-center gap-2 text-[15px] font-semibold text-cyan-deep hover:text-navy">
              Equipment overview <ArrowRight size={17} aria-hidden="true" />
            </Link>
          </Reveal>
          <div className="mt-9 grid gap-4 md:grid-cols-3">
            {related.map((page) => (
              <Link key={page.slug} href={`/equipment/${page.slug}`} className="group overflow-hidden rounded-[20px] border border-line bg-white transition-colors hover:border-cyan">
                <div className="relative aspect-[16/9] overflow-hidden bg-cyan-pale">
                  <Image src={page.image} alt="" fill sizes="(max-width: 768px) 100vw, 33vw" className="object-cover transition-transform duration-700 group-hover:scale-[1.04] motion-reduce:transition-none" />
                </div>
                <div className="flex items-start justify-between gap-4 p-5 sm:p-6">
                  <div>
                    <span className="font-mono text-xs font-bold text-cyan-deep">{page.number} / 04</span>
                    <h3 className="font-display mt-2 text-[25px] font-medium leading-tight text-navy">{page.title}</h3>
                  </div>
                  <ArrowUpRight size={20} className="mt-1 shrink-0 text-cyan-deep" aria-hidden="true" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
