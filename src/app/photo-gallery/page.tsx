import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/reveal";
import { OutletGallery } from "./outlet-gallery";

export const metadata: Metadata = {
  title: "Photo Gallery",
  description: "Showcase some of our Wash Studio® Laundry franchises and outlets in Malaysia.",
  alternates: { canonical: "/photo-gallery" },
};

export default function PhotoGalleryPage() {
  return (
    <>
      <section aria-labelledby="gallery-title" className="relative flex min-h-[420px] items-end overflow-hidden bg-deep text-white sm:min-h-[500px]">
        <Image src="/photo-gallery/hero.jpg" alt="" fill preload sizes="100vw" className="object-cover object-center" />
        <div className="absolute inset-0 bg-deep/75" aria-hidden="true" />
        <div className="relative mx-auto w-full max-w-7xl px-5 pb-16 pt-40 sm:pb-20">
          <p className="rise-in text-xs font-bold uppercase tracking-[0.16em] text-cyan">
            Wash Studio Outlets
          </p>
          <h1 id="gallery-title" className="hero-title-enter font-display mt-5 text-[clamp(3rem,7vw,5rem)] font-medium leading-none tracking-[-0.035em]">
            Photo Gallery
          </h1>
          <p className="rise-in mt-6 max-w-2xl text-[18px] leading-relaxed text-white/85" style={{ animationDelay: "160ms" }}>
            Showcase some of our Wash Studio® Laundry franchises and outlets in Malaysia.
          </p>
        </div>
      </section>

      <OutletGallery />

      <section className="bg-[#eaf4f8] py-20 sm:py-24" aria-labelledby="gallery-franchise-title">
        <Reveal className="mx-auto flex max-w-7xl flex-col items-start gap-8 px-5 lg:flex-row lg:items-end lg:justify-between">
          <div className="min-w-0 max-w-3xl">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-cyan-deep">Your next step</p>
            <h2 id="gallery-franchise-title" className="font-display mt-4 text-balance text-[clamp(2.5rem,4.5vw,3.625rem)] font-medium leading-[1.03] tracking-[-0.03em] text-navy">
              Wanna own a business &amp; Live stress-free?
            </h2>
            <p className="mt-5 max-w-2xl text-[17px] leading-relaxed text-muted">
              Wash Studio<sup>®</sup> Laundry, provides quick and easy steps to{" "}
              <Link href="/laundry-setup-services" className="font-semibold text-cyan-deep underline underline-offset-4">Starting a Laundry Business</Link>.
              {" "}Take Advantage Of The Booming Laundromat Industry. Simple management, stable extra income!
            </p>
          </div>
          <div className="flex flex-wrap gap-3 sm:gap-4">
            <Link href="/contact-us" className="btn-press inline-flex min-h-11 items-center gap-2 rounded-full bg-yellow px-6 py-3 text-sm font-semibold text-navy focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-navy">
              Sign Up Now! <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
            <Link href="/services/investment-financial-planning" className="inline-flex min-h-11 items-center gap-2 rounded-full border border-navy/20 px-6 py-3 text-sm font-semibold text-navy hover:border-navy focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-navy">
              Loan &amp; Finance <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
          </div>
        </Reveal>
      </section>
    </>
  );
}
