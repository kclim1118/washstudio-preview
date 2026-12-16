import { ArrowRight, Calculator, MapPinned, MessagesSquare, Rocket, Wrench } from "lucide-react";
import { Reveal } from "./reveal";
import { RollingText } from "./rolling-text";

const steps = [
  { n: "01", t: "Consult", d: "Free investment review. We assess your goals, budget, and timeline to help you avoid unsuitable investments.", icon: MessagesSquare },
  { n: "02", t: "Scout", d: "Catchment, foot traffic, utilities, and competitors. Get a site assessment before signing the lease.", icon: MapPinned },
  { n: "03", t: "Model", d: "Machine mix, vend rates, and break-even period. A five-year profit and loss projection.", icon: Calculator },
  { n: "04", t: "Build", d: "ST-certified gas, water, exhaust and IoT cashless systems. Turnkey handover.", icon: Wrench },
  { n: "05", t: "Launch", d: "Opening strategy, Google Maps optimisation, remote monitoring, and servicing.", icon: Rocket },
];

export function Process({ bookingHref = "#book" }: { bookingHref?: string }) {
  return (
    <section
      id="process"
      className="relative w-full scroll-mt-20 overflow-hidden bg-[#0a4a6e] bg-gradient-to-br from-[#0b233a] via-[#0a4a6e] to-[#009bd6] bg-no-repeat py-24 sm:py-32"
    >
      <div className="relative mx-auto max-w-7xl px-5">
        <Reveal className="mx-auto max-w-3xl text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.16em] text-white/85">
            Systematic Execution
          </p>
          <h2 className="font-display mt-4 text-balance text-[44px] font-medium leading-[1.02] tracking-[-0.03em] text-white sm:text-[64px]">
            The End-to-End Advisory Framework
          </h2>
          <p className="mx-auto mt-4 max-w-xl leading-relaxed text-white/75">
            From the first site inspection to cash flow optimisation, every phase is structured around
            milestone gates that protect your capital.
          </p>
        </Reveal>
        <ol className="mx-auto mt-16 grid max-w-6xl gap-12 md:grid-cols-2 lg:grid-cols-5 lg:gap-6">
          {steps.map((s, i) => (
            <Reveal key={s.n} delay={Math.min(i * 0.06, 0.18)}>
              <li className="relative flex flex-col items-center text-center">
                {i < steps.length - 1 && (
                  <span
                    aria-hidden="true"
                    className="absolute left-[calc(50%+60px)] top-12 hidden w-[calc(100%-96px)] lg:block"
                  >
                    <span className="block h-0 w-full border-t-2 border-dashed border-white/30" />
                  </span>
                )}
                <span className="flex h-24 w-24 items-center justify-center rounded-full border border-cyan-pale bg-cyan-pale">
                  <s.icon size={36} strokeWidth={1.5} className="text-cyan-deep" aria-hidden="true" />
                </span>
                <p className="font-display mt-8 text-[22px] font-bold tracking-tight text-white/40">
                  {s.n}.
                </p>
                <h3 className="font-display mt-2 text-xl font-semibold text-white">{s.t}</h3>
                <p className="mt-2 max-w-[220px] text-[15px] leading-relaxed text-white/70">{s.d}</p>
              </li>
            </Reveal>
          ))}
        </ol>
        <Reveal className="mt-14 text-center">
          <a
            href={bookingHref}
            className="btn-press btn-roll inline-flex items-center gap-2 rounded-full bg-yellow px-7 py-4 font-mono text-[13px] font-bold uppercase tracking-[0.08em] text-navy"
          >
            <span className="btn-roll-text">
              <RollingText text="Book a Consultation" />
            </span>
            <ArrowRight size={16} />
          </a>
        </Reveal>
      </div>
    </section>
  );
}
