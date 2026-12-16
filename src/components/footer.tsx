import { Logo } from "./logo";
import Link from "next/link";
import { enquiryEmailHref } from "@/lib/enquiry-email";

const cols = [
  { h: "Explore", links: [["About Wash Studio", "/laundry-equipment-supplier"], ["Meet Deric Tan", "/principal-consultant"], ["Services", "/services/site-market-feasibility"], ["Laundry Setup Services", "/laundry-setup-services"], ["ROI calculator", "/calculator"], ["Case studies", "/case-studies"], ["Photo Gallery", "/photo-gallery"], ["Insights", "/insights"]] },
  {
    h: "Franchise",
    links: [
      ["Why Wash Studio® Laundry", "/laundry-franchise/wash-studio-laundry-different"],
      ["Why Invest in Laundry Business", "/laundry-franchise/why-invest-in-laundry-business"],
      ["Steps to Own a Laundry Franchise", "/how-to-become-laundry-franchise-owner"],
      ["Leasing & Finance", "/laundry-franchise/laundry-business-loan"],
    ],
  },
  {
    h: "Contact us",
    links: [
      ["Book a Consultation", "/contact-us"],
      ["Contact us", enquiryEmailHref],
    ],
  },
];

export default function Footer() {
  return (
    <footer className="text-white/60">
      <div className="mx-auto max-w-6xl px-5 py-16">
        <div className="grid gap-10 lg:grid-cols-[1fr_2.4fr]">
          <div>
            <Logo light />
            <p className="mt-4 max-w-xs text-sm leading-relaxed">
              Laundromat consultancy, equipment and ongoing support for independent operators and Wash Studio franchise partners.
            </p>
            <a href="tel:+60331321453" className="foot-link mt-4 inline-block text-xs">Selangor, Malaysia · +60 3-3132 1453</a>
            <div className="mt-4 flex gap-2">
              <a
                href="https://www.facebook.com/WashStudioLaundry/"
                aria-label="Wash Studio on Facebook"
                className="grid size-11 place-items-center rounded-full border border-white/20 text-white/80 transition-colors hover:border-cyan hover:text-cyan focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan"
              >
                <svg width="19" height="19" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M14 21v-8h2.7l.4-3H14V8.1c0-.9.3-1.6 1.6-1.6H17V3.8c-.3 0-1.3-.1-2.4-.1-2.5 0-4.2 1.5-4.2 4.3v2H8v3h2.4v8H14Z" />
                </svg>
              </a>
              <a
                href="https://www.instagram.com/washstudiolaundry/"
                aria-label="Wash Studio on Instagram"
                className="grid size-11 place-items-center rounded-full border border-white/20 text-white/80 transition-colors hover:border-cyan hover:text-cyan focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan"
              >
                <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <rect x="3" y="3" width="18" height="18" rx="5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
                </svg>
              </a>
            </div>
          </div>
          <div className="grid gap-8 sm:grid-cols-3">
            {cols.map((c) => (
              <div key={c.h}>
                <p className="text-xs font-bold uppercase tracking-[0.14em] text-white/40">{c.h}</p>
                <ul className="mt-4 space-y-2.5 text-[15px]">
                  {c.links.map(([label, href]) => (
                    <li key={label}>
                      <a href={href} className="foot-link text-white/80">{label}</a>
                    </li>
                  ))}
                </ul>
                {c.h === "Contact us" && (
                  <div className="mt-5 text-[15px]">
                    <p className="text-white/80">WhatsApp our team:</p>
                    <ul className="mt-2 space-y-2.5">
                      <li><a href="https://wa.me/60182131136" className="foot-link text-white/80">018-213 1136 (Deric)</a></li>
                      <li><a href="https://wa.me/60123317977" className="foot-link text-white/80">012-331 7977 (Patrick)</a></li>
                    </ul>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
        <div className="mt-12 flex flex-col items-center justify-between gap-4 pt-6 text-xs sm:flex-row">
          <p>© 2026 Wash Studio Malaysia. All rights reserved.</p>
          <Link href="/contact-us" className="foot-link">Contact us</Link>
        </div>
      </div>
    </footer>
  );
}
