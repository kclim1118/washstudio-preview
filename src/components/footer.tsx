import { Logo } from "./logo";
import Link from "next/link";

const cols = [
  { h: "Explore", links: [["About Wash Studio", "/about"], ["Meet Deric Tan", "/principal-consultant"], ["Services", "/services/site-market-feasibility"], ["ROI calculator", "/calculator"], ["Case studies", "/case-studies"], ["Insights", "/insights"], ["Blog", "/blog"], ["Equipment & support", "/#equipment"]] },
  { h: "Blog articles", links: [["Starting a coin laundry", "/insights/coin-operated-laundry-beginners-guide"], ["5 reasons to invest", "/insights/five-reasons-to-invest-in-coin-laundry"]] },
  { h: "Contact us", links: [["Book a Consultation", "/contact"], ["WhatsApp our team", "https://wa.me/60123317977"], ["Email us", "mailto:enquiry@washstudiolaundry.com.my"], ["Official contact page", "https://www.washstudiolaundry.com.my/contact-us/"]] },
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
              </div>
            ))}
          </div>
        </div>
        <div className="mt-12 flex flex-col items-center justify-between gap-4 pt-6 text-xs sm:flex-row">
          <p>© 2026 Wash Studio Malaysia. All rights reserved.</p>
          <Link href="/contact" className="foot-link">Contact us</Link>
        </div>
      </div>
    </footer>
  );
}
