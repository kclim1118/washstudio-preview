import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Banknote, Layers3 } from "lucide-react";
import { Consultancy } from "@/components/consultancy";
import { FranchiseClosing } from "@/components/franchise-closing";
import { Process } from "@/components/process";
import { Reveal } from "@/components/reveal";

const pagePath = "/laundry-franchise/wash-studio-laundry-different";
const title = "Why Wash Studio® Laundry";
const description = "Explore what Wash Studio brings to a self-service laundry franchise in Malaysia, from commercial equipment and site planning to opening and ongoing support.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: pagePath },
  openGraph: { title, description, url: pagePath },
};

const brands = [
  {
    name: "Electrolux Professional",
    image: "/laundry-franchise/wash-studio-laundry-different/electrolux.png",
    width: 313,
    height: 121,
  },
  {
    name: "SimpleClean",
    image: "/laundry-franchise/wash-studio-laundry-different/simpleclean.jpeg",
    width: 1400,
    height: 250,
  },
];

const outlets = [
  { name: "Chow Kit", image: "/photo-gallery/chow-kit-outlet/01.jpg" },
  { name: "Prima Selayang", image: "/photo-gallery/prima-selayang-outlet/01.jpg" },
  { name: "Pekan", image: "/photo-gallery/pekan-outlet/01.jpg" },
];

const planningLinks = [
  {
    title: "Compare the packages",
    description: "Review the Standard and Premium options, including the equipment, renovation and gas system in each package.",
    href: "/packages",
    icon: Layers3,
  },
  {
    title: "Explore leasing and finance",
    description: "See which financing routes are available to discuss and what information to prepare before speaking with a provider.",
    href: "/laundry-franchise/laundry-business-loan",
    icon: Banknote,
  },
];

export default function WashStudioLaundryDifferentPage() {
  return (
    <>
      <section aria-labelledby="wash-studio-difference-title" className="relative flex min-h-[430px] items-end overflow-hidden bg-deep text-white sm:min-h-[500px]">
        <Image src="/packages/hero.jpg" alt="" fill preload sizes="100vw" className="object-cover" />
        <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-r from-deep/95 via-deep/80 to-deep/50" />
        <div className="relative mx-auto w-full max-w-7xl px-5 pb-16 pt-40 sm:pb-20">
          <p className="rise-in text-xs font-bold uppercase tracking-[0.16em] text-cyan">Laundry Franchise</p>
          <h1 id="wash-studio-difference-title" className="hero-title-enter font-display mt-5 max-w-5xl text-balance text-[clamp(2.5rem,6vw,4.75rem)] font-medium leading-[1.02] tracking-[-0.035em]">
            {title}
          </h1>
          <p className="rise-in mt-6 max-w-2xl text-[17px] leading-relaxed text-white/85 sm:text-[19px]" style={{ animationDelay: "160ms" }}>
            Wash Studio<sup>®</sup> Laundry provides a quality wash with complimentary detergent, softener and sanitiser.
          </p>
        </div>
      </section>

      <section aria-labelledby="franchise-value-title" className="bg-white py-16 sm:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-9 px-5 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
          <Reveal>
            <h2 id="franchise-value-title" className="font-display text-balance text-[clamp(2.25rem,4vw,3.625rem)] font-medium leading-[1.04] tracking-[-0.03em] text-navy">
              Always a Better Value
            </h2>
            <div className="mt-5 max-w-2xl space-y-4 text-[17px] leading-relaxed text-muted">
              <p>Opening a laundromat takes capital and carries risk. A Wash Studio franchise gives owners an established operating model and a team to work with as they set up their outlet.</p>
              <p>Wash Studio<sup>®</sup> Laundry offers commercial laundry equipment from <strong className="font-semibold text-navy">Electrolux Professional and SimpleClean</strong>, along with financing options and marketing support.</p>
              <p>The relationship continues after opening. We work with franchisees on the day-to-day questions that come with running and growing a laundry business.</p>
            </div>
          </Reveal>
          <Reveal delay={0.08} className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
            {brands.map((brand) => (
              <div key={brand.name} className="grid min-h-32 place-items-center rounded-[20px] border border-line bg-white px-6 py-5">
                <Image
                  src={brand.image}
                  alt={brand.name}
                  width={brand.width}
                  height={brand.height}
                  sizes="200px"
                  className="h-auto max-h-20 w-full max-w-[200px] object-contain"
                />
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      <Consultancy eyebrow="Our Services" />
      <Process bookingHref="/contact-us" />

      <section aria-labelledby="franchise-outlets-title" className="bg-white py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-5">
          <Reveal className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <h2 id="franchise-outlets-title" className="font-display text-balance text-[clamp(2.25rem,4vw,3.625rem)] font-medium leading-[1.04] tracking-[-0.03em] text-navy">
                See Wash Studio outlets
              </h2>
              <p className="mt-4 max-w-xl text-[17px] leading-relaxed text-muted">
                Explore how Wash Studio laundromats are laid out and fitted out across different locations.
              </p>
            </div>
            <Link href="/photo-gallery" className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-cyan-deep hover:text-navy focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan">
              View the Photo Gallery <ArrowUpRight size={17} aria-hidden="true" />
            </Link>
          </Reveal>
          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            {outlets.map((outlet, index) => (
              <Reveal key={outlet.name} delay={index * 0.06}>
                <figure className="overflow-hidden rounded-[20px] border border-line bg-cream">
                  <Image
                    src={outlet.image}
                    alt={`Wash Studio outlet in ${outlet.name}`}
                    width={960}
                    height={720}
                    sizes="(min-width: 1280px) 400px, (min-width: 640px) 33vw, 100vw"
                    className="h-auto w-full"
                  />
                  <figcaption className="px-5 py-4 text-sm font-semibold text-navy">{outlet.name}</figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section aria-labelledby="franchise-planning-title" className="bg-mist py-16 sm:py-24">
        <div className="mx-auto grid max-w-7xl gap-8 px-5 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <Reveal>
            <h2 id="franchise-planning-title" className="font-display text-balance text-[clamp(2.25rem,4vw,3.625rem)] font-medium leading-[1.04] tracking-[-0.03em] text-navy">
              Plan your franchise investment
            </h2>
            <p className="mt-5 max-w-lg text-[17px] leading-relaxed text-muted">
              Start with what each setup includes, then consider how you would fund it before committing to a site.
            </p>
          </Reveal>
          <Reveal delay={0.08} className="grid gap-3">
            {planningLinks.map(({ title, description, href, icon: Icon }) => (
              <Link key={href} href={href} className="card-lift grid grid-cols-[auto_minmax(0,1fr)_auto] items-start gap-3 rounded-[20px] border border-line bg-white p-5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan sm:gap-4 sm:p-6">
                <span className="grid size-10 place-items-center rounded-xl bg-cyan-pale text-cyan-deep">
                  <Icon size={20} aria-hidden="true" />
                </span>
                <span>
                  <span className="font-display block text-[23px] font-medium leading-tight text-navy">{title}</span>
                  <span className="mt-2 block text-sm leading-relaxed text-muted">{description}</span>
                </span>
                <ArrowUpRight size={18} className="mt-1 text-cyan-deep" aria-hidden="true" />
              </Link>
            ))}
          </Reveal>
        </div>
      </section>

      <FranchiseClosing />
    </>
  );
}
