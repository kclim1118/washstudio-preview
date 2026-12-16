import type { Metadata } from "next";
import { MessageCircle, Phone } from "lucide-react";
import Booking from "@/components/booking";
import { Reveal } from "@/components/reveal";
import { enquiryEmailHref } from "@/lib/enquiry-email";

export const metadata: Metadata = {
  title: "Contact Wash Studio",
  description:
    "Request an initial business consultancy session with Wash Studio, or contact the team by phone, WhatsApp or email.",
  alternates: { canonical: "/contact-us" },
};

const team = [
  { name: "Deric", number: "018-213 1136", internationalNumber: "60182131136" },
  { name: "Patrick", number: "012-331 7977", internationalNumber: "60123317977" },
];

const contactActionClass =
  "inline-flex min-h-11 items-center justify-center gap-2 rounded-full border px-4 py-2 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-deep";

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
          <h2 className="font-display mt-3 max-w-2xl text-balance text-[36px] font-medium leading-[1.06] text-navy sm:text-[48px]">Get in touch with our team.</h2>
          <div className="mt-10 grid gap-4 sm:grid-cols-2">
            {team.map(({ name, number, internationalNumber }) => (
              <div key={name} className="min-w-0 rounded-[20px] border border-[#d7e2ea] bg-[#f8fbfd] p-6 sm:p-8">
                <h3 className="font-display text-[28px] font-medium leading-tight text-navy">{name}</h3>
                <p className="mt-2 text-lg font-medium tabular-nums text-muted">{number}</p>
                <div className="mt-6 flex flex-wrap gap-2.5">
                  <a
                    href={`tel:+${internationalNumber}`}
                    aria-label={`Call ${name} on ${number}`}
                    className={`${contactActionClass} border-[#d7e2ea] bg-white text-navy hover:border-cyan`}
                  >
                    <Phone size={16} aria-hidden="true" />
                    Call
                  </a>
                  <a
                    href={`https://wa.me/${internationalNumber}`}
                    aria-label={`WhatsApp ${name} on ${number}`}
                    className={`${contactActionClass} border-transparent bg-navy text-white hover:bg-cyan-deep`}
                  >
                    <MessageCircle size={16} aria-hidden="true" />
                    WhatsApp
                  </a>
                </div>
              </div>
            ))}
          </div>
          <p className="mt-7 flex flex-wrap gap-x-2 gap-y-1 text-sm text-muted">
            <span>Email us at</span>
            <a href={enquiryEmailHref} className="min-w-0 font-semibold text-cyan-deep underline-offset-4 [overflow-wrap:anywhere] hover:underline focus-visible:underline">
              enquiry@washstudiolaundry.com.my
            </a>
          </p>
        </Reveal>
      </section>
    </>
  );
}
