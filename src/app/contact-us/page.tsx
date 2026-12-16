import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import Booking from "@/components/booking";
import { Reveal } from "@/components/reveal";

export const metadata: Metadata = {
  title: "Contact Wash Studio",
  description:
    "Request an initial business consultancy session with Wash Studio, or contact the team by phone, WhatsApp or email.",
  alternates: { canonical: "/contact-us" },
};

const contactOptions = [
  { label: "WhatsApp", value: "Message our team", href: "https://wa.me/60123317977" },
  { label: "Email", value: "enquiry@washstudiolaundry.com.my", href: "mailto:enquiry@washstudiolaundry.com.my" },
];

export default function ContactPage() {
  return (
    <>
      <section className="relative overflow-hidden bg-deep px-5 pb-20 pt-40 text-white sm:pb-24 sm:pt-48">
        <div aria-hidden="true" className="absolute inset-0 opacity-15" style={{ backgroundImage: "linear-gradient(rgba(255,255,255,.16) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.16) 1px, transparent 1px)", backgroundSize: "72px 72px" }} />
        <div className="relative mx-auto max-w-7xl">
          <p className="rise-in text-xs font-bold uppercase tracking-[0.16em] text-cyan">Contact Wash Studio</p>
          <h1 className="hero-title-enter font-display mt-5 max-w-4xl text-balance text-[48px] font-medium leading-[1.02] tracking-[-0.03em] sm:text-[76px]">Start with a conversation.</h1>
          <p className="rise-in mt-6 max-w-2xl text-[17px] leading-relaxed text-white/70" style={{ animationDelay: "160ms" }}>Whether you have a location in mind or are still comparing the options, tell us what you’re planning. We’ll discuss the questions that matter for your next move.</p>
        </div>
      </section>

      <Booking standalone />

      <section className="bg-white py-20 sm:py-24">
        <Reveal className="mx-auto max-w-6xl px-5">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-cyan-deep">Other ways to reach us</p>
          <h2 className="font-display mt-3 max-w-2xl text-balance text-[36px] font-medium leading-[1.06] text-navy sm:text-[48px]">Choose the channel that suits you.</h2>
          <div className="mt-10 grid gap-4 md:grid-cols-3">
            <div className="flex min-h-[170px] min-w-0 flex-col justify-between gap-5 rounded-[20px] border border-[#d7e2ea] bg-[#f8fbfd] p-6">
              <h3 className="text-xs font-bold uppercase tracking-[0.11em] text-cyan-deep">Call</h3>
              <ul className="space-y-2 text-[16px] font-semibold leading-snug text-navy">
                <li>
                  <a href="https://wa.me/60182131136" className="flex items-center justify-between gap-2 rounded-sm hover:text-cyan-deep focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan">
                    018-213 1136 (Deric)
                    <ArrowUpRight size={16} className="shrink-0" aria-hidden="true" />
                  </a>
                </li>
                <li>
                  <a href="https://wa.me/60123317977" className="flex items-center justify-between gap-2 rounded-sm hover:text-cyan-deep focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan">
                    012-331 7977 (Patrick)
                    <ArrowUpRight size={16} className="shrink-0" aria-hidden="true" />
                  </a>
                </li>
              </ul>
            </div>
            {contactOptions.map((option) => (
              <a key={option.label} href={option.href} className="group flex min-h-[170px] min-w-0 flex-col justify-between rounded-[20px] border border-[#d7e2ea] bg-[#f8fbfd] p-6 transition-colors hover:border-cyan focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan">
                <span className="text-xs font-bold uppercase tracking-[0.11em] text-cyan-deep">{option.label}</span>
                <span className="flex min-w-0 items-end justify-between gap-3 font-display text-[22px] font-medium leading-tight text-navy">
                  <span className="min-w-0 [overflow-wrap:anywhere]">{option.value}</span><ArrowUpRight size={20} className="shrink-0 transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" aria-hidden="true" />
                </span>
              </a>
            ))}
          </div>
        </Reveal>
      </section>
    </>
  );
}
