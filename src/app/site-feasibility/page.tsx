import type { Metadata } from "next";
import { InvestmentPage, type InvestmentPageContent } from "@/components/investment-page";

export const metadata: Metadata = {
  title: "Site Feasibility & Demographic Analysis",
  description: "Assess a proposed laundromat location with a practical review of catchment, local demand, competitors, access and technical constraints.",
  alternates: { canonical: "/site-feasibility" },
};

const content: InvestmentPageContent = {
  eyebrow: "Investment / site intelligence",
  title: "Site Feasibility & Demographic Analysis",
  intro: "A promising shoplot is not yet a business case. Understand the people, competition and practical limits around a proposed site before you sign.",
  heroImage: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2400&auto=format&fit=crop",
  heroAlt: "Urban buildings near a proposed business location",
  openingLabel: "Before the lease",
  openingTitle: "Look beyond the address.",
  openingText: "A useful site review connects local demand with the outlet you could realistically build there. We surface strengths, constraints and open questions for your investment decision.",
  openingSteps: [
    { title: "Catchment", description: "Consider nearby households, movement patterns and the customers the outlet may serve." },
    { title: "Competition", description: "Map nearby laundromats and examine the offer customers can already choose." },
    { title: "Access & visibility", description: "Review how easily people can find, reach and use the proposed outlet." },
    { title: "Site constraints", description: "Check space, utilities and technical requirements that may affect the setup." },
  ],
  processLabel: "How it works",
  processTitle: "A clearer view before you commit.",
  processIntro: "The assessment turns a location into a set of commercial and technical questions you can act on.",
  processSteps: [
    { title: "Define the site", description: "Share the proposed address, unit details and your investment objectives." },
    { title: "Study the catchment", description: "Review surrounding homes, local activity and likely customer needs." },
    { title: "Compare alternatives", description: "Look at competing outlets and the gaps or pressures they create." },
    { title: "Inspect practicality", description: "Consider visibility, access, space and utility requirements." },
    { title: "Test assumptions", description: "Discuss what demand and operating costs would need to look like for the site to make sense." },
    { title: "Decide next steps", description: "Identify what supports the opportunity, what needs checking and whether to continue." },
  ],
  closingTitle: "Have a location in mind? Start here.",
  closingText: "Share the proposed area or unit with us. We’ll discuss the review scope and the questions that matter before you commit to the site.",
  note: "Feasibility findings are an aid to decision-making, not a guarantee of sales or financial returns. Scope and deliverables are agreed before work begins.",
};

export default function SiteFeasibilityPage() {
  return <InvestmentPage content={content} />;
}
