import type { Metadata } from "next";
import { InvestmentPage, type InvestmentPageContent } from "@/components/investment-page";

export const metadata: Metadata = {
  title: "Wash Studio Franchise Opportunity",
  description: "Explore opening a Wash Studio franchise outlet: location fit, package scope, initial investment, equipment and operating support.",
  alternates: { canonical: "/franchise-opportunity" },
};

const content: InvestmentPageContent = {
  eyebrow: "Investment / our brand",
  title: "Wash Studio Franchise Opportunity",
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

export default function FranchiseOpportunityPage() {
  return <InvestmentPage content={content} />;
}
