import type { Metadata } from "next";
import { Reveal } from "@/components/reveal";
import Image from "next/image";
import { InvestmentPage, type InvestmentPageContent } from "@/components/investment-page";

export const metadata: Metadata = {
  title: "Self Service Laundry Franchise",
  description: "Explore opening a Wash Studio franchise outlet: location fit, package scope, initial investment, equipment and operating support.",
  alternates: { canonical: "/laundry-franchise" },
};

const content: InvestmentPageContent = {
  eyebrow: "Investment / our brand",
  title: "Self Service Laundry Franchise",
  intro: "Open an outlet under the Wash Studio identity with a clearer starting framework for the brand, equipment and operating experience.",
  heroImage: "/case-studies/sibu.jpg",
  heroAlt: "Wash Studio laundromat exterior in Sibu",
  openingLabel: "The franchise path",
  openingTitle: "A known identity, shaped for your location.",
  openingText: "A franchise package should still make commercial sense for the site. We discuss the location, investment and operating scope before defining the right proposal.",
  openingSteps: [
    { title: "Review the market", description: "Consider local demand, competing outlets, access and visibility." },
    { title: "Understand the package", description: "Discuss what is included in the outlet setup and what sits outside the proposed scope." },
    { title: "Plan the investment", description: "Examine initial costs, operating assumptions and available capital before making a commitment." },
    { title: "Prepare to operate", description: "Map the brand experience, technical delivery, opening and ongoing support arrangements." },
  ],
  processLabel: "How it works",
  processTitle: "From enquiry to a working outlet.",
  processIntro: "The franchise conversation moves from fit and feasibility to a clearly scoped proposal and opening plan.",
  processSteps: [
    { title: "Initial discussion", description: "Share your preferred area, budget, timeline and goals for the outlet." },
    { title: "Site review", description: "Examine catchment, competitors, access and utility constraints." },
    { title: "Package scope", description: "Review the proposed format, equipment, branding and customer experience." },
    { title: "Investment plan", description: "Work through setup and operating assumptions, with the commercial terms set out in writing." },
    { title: "Build & handover", description: "Coordinate the agreed layout, installation, testing and preparation for opening." },
    { title: "Ongoing support", description: "Confirm after-sales, maintenance and operating support arrangements for the outlet." },
  ],
  closingTitle: "See whether the franchise is the right fit.",
  closingText: "Tell us about your proposed location and investment range. We’ll walk through the opportunity and the information needed for a tailored proposal.",
  note: "Package contents, initial investment, fees and support arrangements depend on the agreed proposal and written terms.",
};

export default function LaundryFranchisePage() {
  return (
    <InvestmentPage
      content={content}
      slowHero
      beforeProcess={
        <section className="bg-[#eaf4f8] py-20 sm:py-24" aria-labelledby="franchise-business-opportunity-title">
          <Reveal className="mx-auto grid max-w-7xl items-start gap-7 px-5 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
            <h2 id="franchise-business-opportunity-title" className="font-display text-balance text-[clamp(2.25rem,4vw,3.625rem)] font-medium leading-[1.04] tracking-[-0.03em] text-navy">
              Wash Studio® Laundry Franchise Business Opportunity
            </h2>
            <div className="max-w-2xl space-y-5 text-[17px] leading-relaxed text-muted">
              <p>
                A self-service launderette business featuring <strong className="font-semibold text-navy">Electrolux Professional or SimpleClean</strong> commercial coin laundry equipment is a unique business and smart investment for the savvy entrepreneur.
              </p>
              <p>
                When you have a launderette with Wash Studio® Laundry, you can step right into our sustainable business model and make that positive impact from day one.
              </p>
              <p>And, you can do it all with confidence; knowing that you can.</p>
            </div>
          </Reveal>
        </section>
      }
      beforeClosing={
        <section className="border-t border-line bg-white py-16 sm:py-20" aria-labelledby="recognition-title">
          <Reveal className="mx-auto grid max-w-7xl items-center gap-8 px-5 sm:grid-cols-[minmax(0,1fr)_auto] sm:gap-12">
            <div>
              <h2 id="recognition-title" className="font-display text-[40px] font-medium leading-[1.03] tracking-[-0.03em] text-navy sm:text-[58px]">
                Our Recognition
              </h2>
              <p className="mt-5 max-w-3xl text-[17px] leading-relaxed text-muted">
                Wash Studio® Laundry is a registered franchisor under the Ministry of Domestic Trade &amp; Consumer Affairs (KPDNHEP). We offer assistance in securing equipment financing through licensed leasing organizations, ensuring a seamless setup process for our franchise partners.
              </p>
            </div>
            <div className="w-fit rounded-[20px] border border-line bg-white p-4 sm:p-6">
              <Image
                src="/kpdnhep-logo.png"
                alt="KPDNHEP logo"
                width={280}
                height={280}
                sizes="(min-width: 640px) 144px, 112px"
                className="h-auto w-28 sm:w-36"
              />
            </div>
          </Reveal>
        </section>
      }
    />
  );
}
