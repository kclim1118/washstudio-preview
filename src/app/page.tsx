import dynamic from "next/dynamic";
import Hero from "@/components/hero";

const Start = dynamic(() => import("@/components/start").then((m) => m.Start));
const Compare = dynamic(() => import("@/components/compare").then((m) => m.Compare));
const Consultancy = dynamic(() => import("@/components/consultancy").then((m) => m.Consultancy));
const Process = dynamic(() => import("@/components/process").then((m) => m.Process));
const Calculator = dynamic(() => import("@/components/calculator"));
const Cases = dynamic(() => import("@/components/cases").then((m) => m.Cases));
const Equipment = dynamic(() => import("@/components/equipment").then((m) => m.Equipment));
const Advisor = dynamic(() => import("@/components/advisor").then((m) => m.Advisor));
const Booking = dynamic(() => import("@/components/booking"));

export default function Home() {
  return (
    <>
      <Hero />
      <Start />
      <Compare />
      <Consultancy />
      <Process />
      <Calculator />
      <Cases />
      <Equipment />
      <Advisor />
      <Booking />
    </>
  );
}
