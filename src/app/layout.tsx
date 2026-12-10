import type { Metadata } from "next";
import Image from "next/image";
import { Inter, Inter_Tight } from "next/font/google";
import { GeistMono } from "geist/font/mono";
import "./globals.css";
import SmoothScroll from "@/components/smooth-scroll";
import Header from "@/components/header";
import Footer from "@/components/footer";

const inter = Inter({ variable: "--font-body", subsets: ["latin"], display: "swap" });
const tight = Inter_Tight({
  variable: "--font-display",
  subsets: ["latin"],
  display: "swap",
  weight: ["500", "600", "700", "800"],
});


export const metadata: Metadata = {
  title: {
    default: "Wash Studio — Laundromats that pay for themselves",
    template: "%s | Wash Studio",
  },
  description:
    "Independent laundromat feasibility, engineering, and launch in Malaysia. Data-driven advisory with 100% owner profit — no franchise royalties.",
  keywords: ["laundromat Malaysia", "laundromat investment", "laundry business advisory", "Wash Studio"],
  authors: [{ name: "Wash Studio" }],
  creator: "Wash Studio",
  metadataBase: new URL("https://washstudio.my"),
  alternates: { canonical: "/" },
  robots: { index: true, follow: true },
  openGraph: {
    title: "Wash Studio — Laundromats that pay for themselves",
    description: "Feasibility, engineering, and launch for passive cash flow.",
    url: "https://washstudio.my/",
    siteName: "Wash Studio",
    locale: "en_MY",
    type: "website",
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "Wash Studio" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Wash Studio — Laundromats that pay for themselves",
    description: "Feasibility, engineering, and launch for passive cash flow.",
    images: ["/opengraph-image"],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      name: "Wash Studio",
      url: "https://washstudio.my/",
      description: "Independent laundromat investment advisory and turnkey engineering in Malaysia.",
    },
    { "@type": "WebSite", name: "Wash Studio", url: "https://washstudio.my/" },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${tight.variable} ${GeistMono.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col bg-deep font-body text-ink">
        <link rel="preconnect" href="https://images.unsplash.com" />
        <link rel="dns-prefetch" href="https://images.unsplash.com" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <div data-site-chrome className="contents">
          <SmoothScroll />
          <div className="fixed inset-0 -z-10 bg-deep" aria-hidden="true">
            <Image
              src="https://images.unsplash.com/photo-1545173168-9f1947eebb7f?q=80&w=2400&auto=format&fit=crop"
              alt=""
              fill
              priority
              sizes="100vw"
              className="object-cover object-center"
            />
            <div className="absolute inset-0 bg-deep/40" />
            <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/25 to-transparent" />
          </div>
          <Header />
        </div>
        <main className="flex-1">{children}</main>
        <div data-site-chrome className="contents"><Footer /></div>
      </body>
    </html>
  );
}
