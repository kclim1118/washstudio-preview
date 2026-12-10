import { ArrowRight } from "lucide-react";
import Image from "next/image";
import { Reveal } from "./reveal";

export function Advisor() {
  return (
    <section id="about" className="scroll-mt-20 bg-white py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5">
        <Reveal className="grid overflow-hidden rounded-[26px] bg-navy text-white lg:grid-cols-[0.85fr_1.15fr]">
          <figure className="relative min-h-[420px] lg:min-h-[620px]">
            <Image src="/deric-tan-profileimage.png" alt="Deric Tan, co-founder of Wash Studio" fill sizes="(min-width: 1024px) 42vw, 100vw" className="object-cover object-[center_25%]" />
            <figcaption className="absolute bottom-5 left-5 rounded-full bg-navy px-4 py-2 text-xs font-bold tracking-[0.08em] text-white">DERIC TAN / CO-FOUNDER</figcaption>
          </figure>
          <div className="flex flex-col justify-between p-7 sm:p-12 lg:p-16">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-cyan">06 / About & founder</p>
              <h2 className="font-display mt-7 max-w-xl text-balance text-[44px] font-medium leading-[1.02] sm:text-[60px]">A person behind the plan, not just a machine quotation.</h2>
              <p className="mt-7 max-w-lg text-[17px] leading-relaxed text-white/70">Deric Tan is the principal consultant and co-founder of Wash Studio. His work connects site assessment, customer demand, equipment decisions and technical delivery—so each recommendation has a business reason behind it.</p>
              <p className="mt-5 max-w-lg text-[15px] leading-relaxed text-white/55">We help investors compare an independent setup with the Wash Studio franchise, understand the investment assumptions and plan what happens after installation.</p>
            </div>
            <div className="mt-10 flex flex-wrap items-center justify-between gap-6 pt-6">
              <span className="text-sm text-white/55">From first site review to ongoing support</span>
              <a href="#book" className="inline-flex items-center gap-2 text-sm font-semibold text-yellow hover:text-white">Speak with our team <ArrowRight size={18} aria-hidden="true" /></a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
