import type { Metadata } from "next";
import AdvancedCalculator from "@/components/advanced-calculator";

export const metadata: Metadata = {
  title: "ROI Calculator",
  description: "Build a preliminary laundromat investment scenario with equipment, setup costs, local demand, pricing and monthly operating expenses.",
  alternates: { canonical: "/calculator" },
};

export default function CalculatorPage() {
  return <AdvancedCalculator />;
}
