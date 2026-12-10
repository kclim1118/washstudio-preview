import type { Metadata } from "next";
import { InvestmentPage, type InvestmentPageContent } from "@/components/investment-page";

export const metadata: Metadata = {
  title: "Independent Setup Advisory",
  description: "Plan an independent laundromat around your location, investment and customers, with feasibility, equipment, branding and launch support from Wash Studio.",
  alternates: { canonical: "/independent-setup" },
};

const content: InvestmentPageContent = {
  eyebrow: "Investment / your brand",
  title: "Independent Setup Advisory",
  intro: "Build a laundromat that belongs to you, with a plan shaped by your site, market and investment — not a fixed franchise template.",
  heroImage: "/equipment/commercial-washers.jpg",
  heroAlt: "Commercial laundromat equipment",
  openingLabel: "The independent path",
  openingTitle: "Your business first. The machine list follows.",
  openingText: "We connect the commercial decisions before recommending equipment: who the outlet serves, what the site can support and how the numbers need to work.",
  openingSteps: [
    { title: "Check the site", description: "Review catchment, competitors, visibility, access and practical constraints before committing." },
    { title: "Model the investment", description: "Work through setup costs, operating assumptions, demand scenarios and working capital." },
    { title: "Shape your offer", description: "Plan an outlet experience, positioning and brand that make sense for the local market." },
    { title: "Plan the delivery", description: "Connect layout, machines, payments, technical work and launch preparation." },
  ],
  processLabel: "How it works",
  processTitle: "An independent outlet, planned end to end.",
  processIntro: "Each decision builds on the one before it, so the finished setup has a reason behind it.",
  processSteps: [
    { title: "Discovery", description: "Tell us your goals, available budget, timeline and whether you already have a site in mind." },
    { title: "Feasibility", description: "Assess location, local demand, nearby operators and site requirements." },
    { title: "Business model", description: "Test pricing, costs and demand assumptions to identify the investment priorities." },
    { title: "Outlet design", description: "Plan customer flow, brand direction, machine mix and payment convenience." },
    { title: "Technical delivery", description: "Define the installation, utilities, testing and commissioning scope." },
    { title: "Launch & support", description: "Prepare for opening and agree the maintenance and after-sales arrangements." },
  ],
  closingTitle: "Explore the independent path with us.",
  closingText: "Bring your proposed location or an early idea. We’ll help you understand the decisions, trade-offs and next steps before you invest.",
  note: "Independent setup is separate from the Wash Studio franchise. Scope, costs and support terms are confirmed in a written proposal.",
};

export default function IndependentSetupPage() {
  return <InvestmentPage content={content} />;
}
