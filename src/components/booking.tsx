"use client";

import { ArrowRight, ChevronDown } from "lucide-react";
import { Reveal } from "./reveal";

export default function Booking({ standalone = false }: { standalone?: boolean }) {
  return (
    <section id="book" className="w-full scroll-mt-20 bg-[#eaf4f8] py-24 sm:py-32">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 lg:grid-cols-2">
        <Reveal>
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-cyan">
            {standalone ? "Strategy session" : "07 / Strategy session"}
          </p>
          <h2 className="font-display mt-4 text-balance text-[44px] font-medium leading-[1.02] tracking-[-0.03em] text-navy sm:text-[64px]">
            Book a Free Consultation with Deric.
          </h2>
          <p className="mt-5 max-w-md leading-relaxed text-muted">
            Tell us where you are in the process. We&apos;ll discuss your site, investment goals and the route that fits—independent setup or Wash Studio franchise.
          </p>
          <p className="mt-4 text-xs text-faint">Your message opens in WhatsApp for you to review and send.</p>
        </Reveal>

        <Reveal delay={0.1} className="rounded-3xl border border-line bg-white p-6 text-navy shadow-[0_24px_64px_-48px_rgba(11,35,58,0.34)] sm:p-8">
            <form
              className="space-y-4"
              onSubmit={(e) => {
                e.preventDefault();
                const data = new FormData(e.currentTarget);
                const value = (field: string) => String(data.get(field) ?? "").trim();
                const message = [
                  "Hello Wash Studio, I would like to request an initial Business Consultancy Session.",
                  `Name: ${value("name")}`,
                  `Stage: ${value("stage")}`,
                  `Location / area: ${value("location") || "Not specified"}`,
                  `Budget range: ${value("budget")}`,
                  `Timeline: ${value("timeline")}`,
                  `Main question: ${value("question") || "Please help me identify the next steps."}`,
                  "Please share available times and the session arrangements.",
                ].join("\n");
                const params = new URLSearchParams({
                  phone: "60123317977",
                  text: message,
                  type: "phone_number",
                  app_absent: "0",
                });
                window.location.href = `https://api.whatsapp.com/send/?${params}`;
              }}
            >
              <div>
                <label htmlFor="bk-name" className="text-xs font-bold text-navy">Your name</label>
                <input id="bk-name" name="name" type="text" autoComplete="name" required placeholder="e.g. Tan Wei Loon" className="mt-1.5 w-full rounded-xl border border-line bg-cream px-3.5 py-3 text-sm text-navy outline-none placeholder:text-faint focus:border-cyan" />
              </div>
              <div>
                <label htmlFor="bk-stage" className="text-xs font-bold text-navy">Business stage</label>
                <div className="relative mt-1.5">
                  <select id="bk-stage" name="stage" required defaultValue="" className="h-[46px] w-full appearance-none rounded-xl border border-line bg-cream pl-3.5 pr-10 text-sm text-navy outline-none focus:border-cyan">
                    <option value="" disabled>Select your stage</option>
                    <option>Exploring my first laundromat</option>
                    <option>Assessing a proposed location</option>
                    <option>Ready to plan a setup</option>
                    <option>Improving an existing outlet</option>
                  </select>
                  <ChevronDown size={16} className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-faint" aria-hidden="true" />
                </div>
              </div>
              <div>
                <label htmlFor="bk-location" className="text-xs font-bold text-navy">Proposed location / area <span className="font-normal text-muted">(optional)</span></label>
                <input id="bk-location" name="location" type="text" placeholder="e.g. Petaling Jaya, Selangor" className="mt-1.5 w-full rounded-xl border border-line bg-cream px-3.5 py-3 text-sm text-navy outline-none placeholder:text-faint focus:border-cyan" />
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="bk-budget" className="text-xs font-bold text-navy">Investment budget</label>
                  <div className="relative mt-1.5">
                    <select id="bk-budget" name="budget" required defaultValue="" className="h-[46px] w-full appearance-none rounded-xl border border-line bg-cream pl-3.5 pr-10 text-sm text-navy outline-none focus:border-cyan">
                      <option value="" disabled>Select a range</option>
                      <option>Not decided</option>
                      <option>Below RM150,000</option>
                      <option>RM150,000–RM250,000</option>
                      <option>RM250,000–RM400,000</option>
                      <option>Above RM400,000</option>
                    </select>
                    <ChevronDown size={16} className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-faint" aria-hidden="true" />
                  </div>
                </div>
                <div>
                  <label htmlFor="bk-timeline" className="text-xs font-bold text-navy">Intended timeline</label>
                  <div className="relative mt-1.5">
                    <select id="bk-timeline" name="timeline" required defaultValue="" className="h-[46px] w-full appearance-none rounded-xl border border-line bg-cream pl-3.5 pr-10 text-sm text-navy outline-none focus:border-cyan">
                      <option value="" disabled>Select a timeline</option>
                      <option>Exploring options</option>
                      <option>Within 3 months</option>
                      <option>3–6 months</option>
                      <option>More than 6 months</option>
                    </select>
                    <ChevronDown size={16} className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-faint" aria-hidden="true" />
                  </div>
                </div>
              </div>
              <div>
                <label htmlFor="bk-question" className="text-xs font-bold text-navy">Your main question <span className="font-normal text-muted">(optional)</span></label>
                <textarea id="bk-question" name="question" rows={3} placeholder="What would you like us to help with?" className="mt-1.5 w-full resize-y rounded-xl border border-line bg-cream px-3.5 py-3 text-sm text-navy outline-none placeholder:text-faint focus:border-cyan" />
              </div>
              <button type="submit" className="btn-press inline-flex w-full items-center justify-center gap-2 rounded-full bg-yellow px-3 py-4 text-center text-[13px] font-bold text-navy sm:px-6">
                Book My Free Business Consultation
                <ArrowRight size={16} className="shrink-0" aria-hidden="true" />
              </button>
              <p className="text-center text-sm text-muted">Prefer to call? <a href="tel:+60123317977" className="font-semibold text-cyan-deep underline-offset-4 hover:underline focus-visible:underline">012-331 7977</a></p>
              <p className="text-center text-[11px] text-faint">Opens WhatsApp. Your details are not sent until you confirm there.</p>
            </form>
        </Reveal>
      </div>
    </section>
  );
}
