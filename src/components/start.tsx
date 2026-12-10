import { ArrowUpRight } from "lucide-react";
import { Reveal } from "./reveal";

const routes = [
  {
    number: "01 / YOUR BRAND",
    title: "Build an independent laundromat.",
    body: "A business shaped around your site and market. We help with feasibility, equipment, customer experience, branding, launch planning and ongoing support—without a fixed franchise template.",
    note: "Independent setup",
    href: "/independent-setup",
    light: false,
  },
  {
    number: "02 / OUR BRAND",
    title: "Open a Wash Studio franchise.",
    body: "Prefer an established identity and a more defined starting point? Explore the Wash Studio package, initial investment, equipment mix and operating support with our team.",
    note: "Franchise opportunity",
    href: "/franchise-opportunity",
    light: true,
  },
];

export function Start() {
  return (
    <section id="start" className="scroll-mt-20 bg-[#f4f8fb] py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5">
        <Reveal variant="fade" className="grid gap-6 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-cyan">01 / Start a laundromat</p>
          <div>
            <h2 className="font-display max-w-3xl text-balance text-[44px] font-medium leading-[1.02] text-navy sm:text-[64px]">
              Two Ways to Begin. One Plan Built Around Your Goals.
            </h2>
            <p className="mt-5 max-w-xl text-[17px] leading-relaxed text-muted">
              Choose the level of independence and structure that fits your investment. We can help you understand the trade-offs before you commit.
            </p>
          </div>
        </Reveal>
        <div className="mt-12 grid gap-4 lg:grid-cols-2">
          {routes.map((route, index) => (
            <Reveal key={route.number} delay={index * 0.08}>
              <a href={route.href} className={`card-lift group flex min-h-[360px] flex-col justify-between rounded-[24px] border p-7 sm:p-9 ${route.light ? "border-[#d6e8f1] bg-white text-navy" : "border-navy bg-navy text-white"}`}>
                <div>
                  <p className={`text-xs font-bold tracking-[0.1em] ${route.light ? "text-cyan-deep" : "text-cyan"}`}>{route.number}</p>
                  <h3 className="font-display mt-8 max-w-md text-[34px] font-medium leading-[1.06] sm:text-[43px]">{route.title}</h3>
                  <p className={`mt-5 max-w-lg leading-relaxed ${route.light ? "text-muted" : "text-white/70"}`}>{route.body}</p>
                </div>
                <span className="mt-9 flex items-center justify-between pt-5 text-sm font-semibold">
                  {route.note}<ArrowUpRight size={20} className="transition-transform duration-200 group-hover:-translate-y-1 group-hover:translate-x-1" aria-hidden="true" />
                </span>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
