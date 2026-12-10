import type { Metadata } from "next";
import CaseStudyPage from "@/components/case-study-page";

export const metadata: Metadata = {
  title: "Case Study #01 — Light Industrial Lot",
  description: "How an overlooked light-industrial lot near central Kuala Lumpur became a resilient 12-year laundromat: site foresight, equipment upgrades and service decisions behind the numbers.",
  alternates: { canonical: "/case-studies/light-industrial" },
};

export default function LightIndustrialCaseStudyPage() {
  return <CaseStudyPage />;
}
