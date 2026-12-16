import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/reveal";

export const metadata: Metadata = {
  title: "About Wash Studio",
  description: "Learn about Wash Studio, the laundry brand of Duo Art Resources Sdn Bhd, and its end-to-end approach to laundromat setup, equipment and support.",
  alternates: { canonical: "/laundry-equipment-supplier" },
};

const capabilities = [
  { number: "01", title: "Plan the business", text: "Connect the proposed site, local demand, investment budget and customer offer before specifying equipment." },
  { number: "02", title: "Build the outlet", text: "Bring layout, commercial laundry equipment, payment systems and technical delivery into one practical scope." },
  { number: "03", title: "Support what opens", text: "Discuss operating needs and after-sales arrangements as part of the project, not as an afterthought." },
];

const partnerVideos = [
  { id: "W8enfo_AHpA", title: "SimpleClean introduction" },
  { id: "JCmGNSoYL-Y", title: "Electrolux Professional factory tour" },
];

export default function AboutWashStudioPage() {
  return (
    <>
      <section className="relative flex min-h-screen w-full items-end overflow-hidden bg-deep text-white">
        <Image src="/hero.jpg" alt="" fill priority sizes="100vw" className="object-cover object-center opacity-35" />
        <div className="absolute inset-0 bg-gradient-to-r from-deep via-deep/85 to-deep/35" aria-hidden="true" />
        <div className="relative mx-auto w-full max-w-7xl px-5 pb-20 pt-44 sm:pb-24 lg:pb-28">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-cyan">About Wash Studio</p>
          <h1 className="font-display mt-5 max-w-4xl text-balance text-[50px] font-medium leading-[1.01] sm:text-[78px]">More Than Machines: A Complete Outlet Plan.</h1>
          <p className="mt-7 max-w-2xl text-[18px] leading-relaxed text-white/75">Wash Studio is the laundromat brand of Duo Art Resources Sdn Bhd. We bring together business planning, commercial laundry equipment, technical delivery and ongoing support for people opening or developing an outlet in Malaysia.</p>
          <Link href="/contact-us" className="btn-press mt-9 inline-flex items-center gap-2 rounded-full bg-yellow px-6 py-3.5 font-mono text-[13px] font-bold uppercase tracking-[0.06em] text-navy">Book a Consultation <ArrowRight size={16} aria-hidden="true" /></Link>
        </div>
      </section>

      <section className="bg-white py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-5">
          <Reveal className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-cyan-deep">Franchise Holder of Wash Studio®</p>
            <div>
              <h2 className="font-display max-w-3xl text-balance text-[42px] font-medium leading-[1.04] text-navy sm:text-[62px]">One team from first question to an operating laundromat.</h2>
              <div className="mt-6 max-w-2xl space-y-4 text-[17px] leading-relaxed text-muted">
                <p>
                  At Duo Art Resources Sdn Bhd, we are proud to be the authorized distributor of <strong>Electrolux Professional</strong>, a global leader in sustainable and flexible laundry solutions; and <strong>SimpleClean</strong>, the innovative brand by <strong>Suzhou Simple Clean Co., Ltd</strong> renowned for its cutting-edge commercial laundry equipment, leveraging IoT, big data, and cloud computing to deliver tailored solutions for laundromats, healthcare facilities, and beyond.
                </p>
                <p>
                  We are also the franchise holder of <strong>Wash Studio®</strong>, a recognized and proven business model that has earned the prestigious Franchise License from the Ministry of Domestic Trade, Co-operatives &amp; Consumerism of Malaysia.
                </p>
                <p>
                  At Duo Art Resources, we provide comprehensive, end-to-end solutions for self-service laundry setups. From initial concept to full execution. Our team delivers expert guidance in technical design, financial planning, and operational strategy. Whether you’re starting a new venture or expanding an existing business, we are committed to helping you build a successful and sustainable laundry operation.
                </p>
                <p>Partner with us to experience excellence and innovation in the commercial laundry industry.</p>
              </div>
            </div>
          </Reveal>
          <div className="mt-16 grid gap-4 md:grid-cols-3">
            {capabilities.map((item) => (
              <Reveal key={item.number} className="rounded-[22px] border border-[#d7e2ea] bg-[#f8fbfd] p-7 sm:p-9">
                <p className="font-mono text-xs font-bold text-cyan-deep">{item.number} / END TO END</p>
                <h3 className="font-display mt-10 text-[30px] font-medium leading-tight text-navy">{item.title}</h3>
                <p className="mt-4 text-[16px] leading-relaxed text-muted">{item.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section id="equipment-partners" className="scroll-mt-20 bg-[#f3f8fb] py-24 sm:py-32" aria-labelledby="equipment-partners-title">
        <div className="mx-auto max-w-7xl px-5">
          <Reveal className="mx-auto max-w-4xl text-center">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-cyan-deep">Our equipment partners</p>
            <h2 id="equipment-partners-title" className="font-display mt-5 text-balance text-[42px] font-medium leading-[1.04] text-navy sm:text-[62px]">The Brands Behind Your Laundromat.</h2>
            <p className="mx-auto mt-6 max-w-3xl text-[17px] leading-relaxed text-muted">Duo Art Resources Sdn Bhd, the company behind Wash Studio, is an authorised distributor of Electrolux Professional and SimpleClean. We assess each range against your outlet plan, site requirements and customer demand.</p>
          </Reveal>

          <div className="mt-14 grid gap-5 md:grid-cols-2">
            <Reveal className="flex h-full flex-col rounded-[24px] border border-[#d7e2ea] bg-white p-7 sm:p-9">
              <div className="flex min-h-[210px] items-center justify-center rounded-[18px] bg-[#f8fbfd] px-6 py-8">
                <Image src="/equipment/simpleclean-logo.png" alt="SimpleClean" width={768} height={137} sizes="(min-width: 768px) 420px, 85vw" className="h-auto w-full max-w-[420px] object-contain" />
              </div>
              <div className="flex flex-1 flex-col pt-8">
                <p className="text-xs font-bold uppercase tracking-[0.14em] text-cyan-deep">Authorised distribution</p>
                <h3 className="font-display mt-3 text-[32px] font-medium leading-tight text-navy">SimpleClean</h3>
                <p className="mt-4 max-w-lg text-[16px] leading-relaxed text-muted">Commercial laundry equipment with connected technology and space-conscious washer and dryer options.</p>
                <Link href="/equipment/commercial-washers-dryers?range=simpleclean#equipment-ranges" className="mt-auto inline-flex items-center justify-between gap-3 border-t border-line pt-6 text-sm font-semibold text-cyan-deep hover:text-navy focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan sm:mt-9">Explore SimpleClean <ArrowUpRight size={18} aria-hidden="true" /></Link>
              </div>
            </Reveal>
            <Reveal className="flex h-full flex-col rounded-[24px] border border-[#d7e2ea] bg-white p-7 sm:p-9">
              <div className="flex min-h-[210px] items-center justify-center rounded-[18px] bg-[#070e35] px-6 py-8">
                <Image src="/equipment/electrolux-professional-logo.png" alt="Electrolux Professional" width={366} height={381} sizes="180px" className="h-[170px] w-auto object-contain" />
              </div>
              <div className="flex flex-1 flex-col pt-8">
                <p className="text-xs font-bold uppercase tracking-[0.14em] text-cyan-deep">Authorised distribution</p>
                <h3 className="font-display mt-3 text-[32px] font-medium leading-tight text-navy">Electrolux Professional</h3>
                <p className="mt-4 max-w-lg text-[16px] leading-relaxed text-muted">Professional washers and dryers to compare against the capacity, utilities and operating needs of your site.</p>
                <Link href="/equipment/commercial-washers-dryers?range=electrolux#equipment-ranges" className="mt-auto inline-flex items-center justify-between gap-3 border-t border-line pt-6 text-sm font-semibold text-cyan-deep hover:text-navy focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan sm:mt-9">Explore Electrolux <ArrowUpRight size={18} aria-hidden="true" /></Link>
              </div>
            </Reveal>
          </div>

          <div className="mt-8 grid gap-5 md:grid-cols-2">
            {partnerVideos.map(({ id, title }) => (
              <figure key={id} className="min-w-0">
                <figcaption className="mb-3 text-sm font-semibold text-navy">{title}</figcaption>
                <iframe
                  src={`https://www.youtube.com/embed/${id}`}
                  title={title}
                  loading="lazy"
                  allow="encrypted-media; picture-in-picture"
                  allowFullScreen
                  referrerPolicy="strict-origin-when-cross-origin"
                  className="block aspect-video w-full rounded-[18px] bg-deep"
                />
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#eaf4f8] py-20 sm:py-24">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 lg:grid-cols-[1fr_1fr] lg:items-end lg:gap-20">
          <Reveal>
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-cyan-deep">The people and the paths</p>
            <h2 className="font-display mt-5 text-balance text-[42px] font-medium leading-[1.04] text-navy sm:text-[58px]">Choose the right next conversation.</h2>
          </Reveal>
          <div className="grid gap-3">
            <Link href="/principal-consultant" className="group flex items-center justify-between rounded-[18px] bg-white px-6 py-5 font-display text-[22px] text-navy hover:text-cyan-deep">Meet Deric Tan <ArrowUpRight size={21} aria-hidden="true" /></Link>
            <Link href="/independent-setup" className="group flex items-center justify-between rounded-[18px] bg-white px-6 py-5 font-display text-[22px] text-navy hover:text-cyan-deep">Independent setup <ArrowUpRight size={21} aria-hidden="true" /></Link>
            <Link href="/laundry-franchise" className="group flex items-center justify-between rounded-[18px] bg-white px-6 py-5 font-display text-[22px] text-navy hover:text-cyan-deep">Wash Studio franchise <ArrowUpRight size={21} aria-hidden="true" /></Link>
          </div>
        </div>
      </section>
    </>
  );
}
