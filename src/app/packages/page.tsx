import type { Metadata } from "next";
import Image from "next/image";
import { Check, Flame, Hammer, WashingMachine } from "lucide-react";
import { FranchiseClosing } from "@/components/franchise-closing";
import { Reveal } from "@/components/reveal";

const intro = "Launch your self-service laundry business with our Standard (RM205K) or Premium Package (RM215K). Get top-quality equipment, renovations, and a licensed gas system.";

export const metadata: Metadata = {
  title: "Packages",
  description: intro,
  alternates: { canonical: "/packages" },
};

const equipment = [
  "16Kg Stack Washer/Dryer (4 units)",
  "Token Machine (1 unit)",
  "Detergent Pumps (12 units)",
];

const renovation = [
  "Water Tanks (600 gallon), Water filter, Other Water Works",
  "Washer platform, partition, tiles, other civil works",
  "Electrical & lighting",
];

const gasSystem = [
  "LPG Gas System",
  "Gas Manifold System",
  "Gas Detectors & Auto-Shutoff System",
];

const premiumRenovation = "Plaster ceiling & downlights";

const packages = [
  {
    id: "standard-package",
    name: "Standard Package",
    description: "Forget hidden charges with our hassle-free package, tailored to meet your needs. Experience the ultimate laundry business solution in Malaysia with premium equipment and expert support. The Standard Package guarantees a smooth path to success with no extra fees. Get started today and grow your laundry business with Wash Studio Laundry!",
    renovation: [...renovation, "CCTV"],
    image: "/packages/standard.webp",
    imageAlt: "Wash Studio laundromat with the Standard Package interior",
    design: "Our budget-friendly interior design prioritizes functionality and efficiency, creating a clean, organized space to streamline your laundry business operations.",
    price: "205,000",
    featured: false,
  },
  {
    id: "premium-package",
    name: "Premium Package",
    description: "Say goodbye to unexpected costs with our Premium Package, offering a superior laundry business setup in Malaysia. Equipped with top-tier features and expert support, it ensures efficiency and long-term success. Upgrade your business with a seamless, high-quality solution. Start your journey today with Wash Studio Laundry!",
    renovation: [...renovation, premiumRenovation, "CCTV"],
    image: "/packages/premium.webp",
    imageAlt: "Wash Studio laundromat with the Premium Package interior",
    design: "Our premium interior design enhances functionality and aesthetics, creating a modern, well-organized space that elevates your laundry business and ensures a seamless customer experience.",
    price: "215,000",
    featured: true,
  },
];

export default function PackagesPage() {
  return (
    <>
      <section aria-labelledby="packages-title" className="relative flex min-h-[430px] items-end overflow-hidden bg-deep text-white sm:min-h-[500px]">
        <Image src="/packages/hero.jpg" alt="" fill preload sizes="100vw" className="object-cover" />
        <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-r from-deep/95 via-deep/80 to-deep/50" />
        <div className="relative mx-auto w-full max-w-7xl px-5 pb-16 pt-40 sm:pb-20">
          <p className="rise-in text-xs font-bold uppercase tracking-[0.16em] text-cyan">Self-Service Laundry</p>
          <h1 id="packages-title" className="hero-title-enter font-display mt-5 text-[clamp(3rem,7vw,5rem)] font-medium leading-none tracking-[-0.035em]">
            Packages
          </h1>
          <p className="rise-in mt-6 max-w-2xl text-[17px] leading-relaxed text-white/85 sm:text-[19px]" style={{ animationDelay: "160ms" }}>
            {intro}
          </p>
        </div>
      </section>

      {packages.map((pack) => (
        <section
          key={pack.id}
          id={pack.id}
          aria-labelledby={`${pack.id}-title`}
          className={`scroll-mt-28 py-16 sm:py-24 ${pack.featured ? "bg-mist" : "bg-white"}`}
        >
          <div className="mx-auto max-w-7xl px-5">
            <Reveal className="flex flex-wrap items-end justify-between gap-x-10 gap-y-6 border-b border-line pb-7 sm:pb-9">
              <div className="max-w-2xl">
                <h2 id={`${pack.id}-title`} className="font-display text-balance text-[clamp(2.25rem,5vw,3.875rem)] font-medium leading-[1.02] tracking-[-0.035em] text-navy">
                  {pack.name}
                </h2>
                <p className="mt-4 text-[17px] leading-relaxed text-muted sm:mt-5">{pack.description}</p>
              </div>
              <p className="font-display text-[clamp(2.25rem,4.5vw,3.5rem)] leading-none font-medium tracking-[-0.035em] text-navy tabular-nums">
                <span className="mr-1.5 text-[0.52em] tracking-normal text-cyan-deep">RM</span>{pack.price}
              </p>
            </Reveal>

            <div className={`mt-8 grid items-start gap-7 sm:mt-10 lg:gap-12 ${pack.featured ? "lg:grid-cols-[0.9fr_1.1fr]" : "lg:grid-cols-[1.1fr_0.9fr]"}`}>
              <Reveal delay={0.08} className={pack.featured ? "lg:col-start-2 lg:row-start-1" : undefined}>
                <figure className="overflow-hidden rounded-[24px] bg-deep text-white">
                  <Image
                    src={pack.image}
                    alt={pack.imageAlt}
                    width={1400}
                    height={788}
                    sizes="(min-width: 1280px) 650px, (min-width: 1024px) 55vw, 100vw"
                    className="h-auto w-full"
                  />
                  <figcaption className="border-t border-white/15 p-6 sm:px-8 sm:py-7">
                    <p className="font-display text-[24px] leading-tight font-medium">{pack.name}</p>
                    <p className="mt-2 max-w-[52ch] text-sm leading-relaxed text-white/75 sm:text-base">{pack.design}</p>
                  </figcaption>
                </figure>
              </Reveal>

              <Reveal delay={0.14} className={pack.featured ? "lg:col-start-1 lg:row-start-1" : undefined}>
                <div className="divide-y divide-line rounded-[24px] border border-line bg-white px-5 sm:px-7">
                  {[
                    { label: "Equipments", items: equipment, Icon: WashingMachine },
                    { label: "Renovation", items: pack.renovation, Icon: Hammer },
                    { label: "Gas System (with Suruhanjaya License)", items: gasSystem, Icon: Flame },
                  ].map(({ label, items, Icon }) => (
                    <div key={label} className="grid grid-cols-[auto_minmax(0,1fr)] gap-3 py-5 sm:gap-4 sm:py-6">
                      <span className="grid size-9 place-items-center rounded-xl bg-cyan-pale text-cyan-deep" aria-hidden="true">
                        <Icon size={18} />
                      </span>
                      <div>
                        <h3 className="flex min-h-9 items-center text-base font-semibold leading-snug text-navy">{label}</h3>
                        <ul role="list" className="mt-2 space-y-2 text-sm leading-relaxed text-muted">
                          {items.map((item) => (
                            <li key={item} className={`flex items-start gap-2.5 ${item === premiumRenovation ? "font-semibold text-navy" : ""}`}>
                              <Check size={15} aria-hidden="true" className="mt-[3px] shrink-0 text-cyan-deep" />
                              {item}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  ))}
                </div>
              </Reveal>
            </div>
          </div>
        </section>
      ))}

      <FranchiseClosing>
        <p>Come join us at Wash Studio<sup>®</sup> Laundry Malaysia, where one owns a business and lives stress-free. We provide a one-stop solution to helping you build a successful laundry business from the ground up.</p>
        <p>Contact our experts to have your self-service laundry opened in no time.</p>
      </FranchiseClosing>
    </>
  );
}
