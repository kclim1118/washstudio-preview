import Image from "next/image";
import { ArrowUpRight, Download } from "lucide-react";
import { Reveal } from "./reveal";

export const cases = [
  {
    place: "Light industrial · opened 2014",
    title: "Deserted after dark. A thriving laundromat today.",
    figure: "+7.2%",
    measure: "2025 sales compared with 2024",
    story: "Our consultancy saw untapped laundry demand where others saw an empty industrial area.",
    caveat: "2025 marked a partial recovery, although sales remained approximately 25.2% below 2023 levels.",
    image: "/case-studies/light-industrial.jpg",
    imageAlt: "Blue and yellow Wash Studio laundromat exterior at the light-industrial site",
    presentation: "/case-studies/light-industrial-2014.pptx",
    downloadName: "wash-studio-light-industrial-case-study.pptx",
  },
  {
    place: "Deserted Commercial Square - Opened October 2018",
    title: "Two years vacant. Eight years of growth.",
    figure: "+72.3%",
    measure: "full-year sales, 2019–2025",
    story: "Our consultancy turned a hidden, hard-to-rent shoplot into a thriving 24-hour laundromat.",
    caveat: "Full-year gross sales, 2019–2025. Jan–Sep 2026 sales were +7.8% compared with the same 2025 period.",
    image: "/case-studies/sibu.jpg",
    imageAlt: "Wash Studio Sibu storefront with blue frontage and self-service laundry bays",
    presentation: "/case-studies/sibu-2018.pptx",
    downloadName: "wash-studio-sibu-case-study.pptx",
  },
  {
    place: "Condominium catchment · four nearby competitors",
    title: "Four rivals. One clear advantage.",
    figure: "+9.6%",
    measure: "2025 sales compared with 2024",
    story: "Our consultancy helped a smaller outlet compete through convenience, business accounts and digital loyalty.",
    caveat: "Jan–Sep 2026 sales were +4.2% compared with the same period in 2025.",
    image: "/case-studies/condominium-catchment.jpg",
    imageAlt: "Washers and dryers inside the condominium-catchment laundromat",
    presentation: "/case-studies/condominium-catchment.pptx",
    downloadName: "wash-studio-condominium-catchment-case-study.pptx",
  },
  {
    place: "Residential catchment · eight competitors",
    title: "Eight competitors. Comfort changed the game.",
    figure: "+114.3%",
    measure: "September 2026 sales compared with September 2025",
    story: "Our consultancy made hygiene and air-conditioned comfort the reason to choose this outlet.",
    caveat: "Monthly gross sales; the three-month average was +83.4% for Jul–Sep 2026 compared with Sep–Nov 2025.",
    image: "/case-studies/residential-catchment.jpg",
    imageAlt: "Rows of washers and seating inside the residential-catchment laundromat",
    presentation: "/case-studies/residential-catchment.pptx",
    downloadName: "wash-studio-residential-catchment-case-study.pptx",
  },
];

export function Cases() {
  return (
    <section id="cases" className="scroll-mt-20 bg-navy py-24 text-white sm:py-32 lg:pb-20">
      <div className="mx-auto max-w-7xl px-5">
        <Reveal variant="fade" className="grid gap-6 lg:grid-cols-[0.7fr_1.3fr] lg:gap-16">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-cyan">04 / Case studies</p>
          <div>
            <h2 className="font-display max-w-3xl text-balance text-[44px] font-medium leading-[1.02] sm:text-[64px]">Different sites. Different decisions. Real operating stories.</h2>
            <p className="mt-5 max-w-2xl leading-relaxed text-white/65">Four outlets show how location, positioning and service choices shaped their businesses. These are examples to study, not returns to expect.</p>
          </div>
        </Reveal>
        <div className="case-stack mt-12 grid gap-4 md:grid-cols-2">
          {cases.map((item, i) => (
            <Reveal key={item.title} className="case-stack-card" y={80}>
              <article className="group flex h-full flex-col overflow-hidden rounded-[22px] border border-white/10 bg-white/[0.06]">
                <div className="relative aspect-[16/9] overflow-hidden bg-white/5 lg:aspect-[4/1]">
                  <Image
                    src={item.image}
                    alt={item.imageAlt}
                    fill
                    sizes="(min-width: 1024px) 64vw, (min-width: 768px) 50vw, 100vw"
                    className="case-image object-cover"
                  />
                </div>
                <div className="case-content flex flex-1 flex-col p-7 sm:p-9">
                  <div className="flex items-start justify-between gap-4">
                    <p className="text-xs font-bold uppercase tracking-[0.14em] text-cyan">{item.place}</p>
                    <span className="case-number text-xs text-white/40">0{i + 1}</span>
                  </div>
                  <h3 className="case-title font-display mt-7 max-w-md text-[30px] font-medium leading-[1.08] sm:text-[36px]">{item.title}</h3>
                  <p className="case-story mt-5 max-w-lg text-[15px] leading-relaxed text-white/70">{item.story}</p>
                  <div className="case-metric mt-auto flex flex-wrap items-end justify-between gap-5 pt-7">
                    <div><p className="font-display text-[48px] font-medium leading-none text-yellow">{item.figure}</p><p className="mt-2 text-sm text-white/75">{item.measure}</p></div>
                    <p className="max-w-[210px] text-xs leading-relaxed text-white/50">{item.caveat}</p>
                  </div>
                  <a
                    href={item.presentation}
                    download={item.downloadName}
                    aria-label={`Download ${item.place} case study presentation (PowerPoint)`}
                    className="case-download mt-7 inline-flex items-center justify-between gap-3 border-t border-white/15 pt-5 text-sm font-semibold text-yellow transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-yellow"
                  >
                    <span>Download presentation <span className="font-normal text-white/55">· PowerPoint</span></span>
                    <Download size={18} className="case-download-icon shrink-0" aria-hidden="true" />
                  </a>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
        <Reveal className="mt-8 flex flex-col gap-5 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="max-w-3xl text-xs leading-relaxed text-white/55">Case details and gross sales are operator-supplied. Sales growth is not profit; these examples do not isolate the effect of consultancy or guarantee another outlet’s performance.</p>
          <a href="/case-studies" className="inline-flex shrink-0 items-center gap-2 text-sm font-semibold text-yellow hover:text-white">View full case studies <ArrowUpRight size={17} aria-hidden="true" /></a>
        </Reveal>
      </div>
    </section>
  );
}
