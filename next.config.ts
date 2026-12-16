import type { NextConfig } from "next";

const legacyInsightSlugs = {
  "is-buying-a-laundromat-a-good-investment": "is-buying-a-laundromat-a-good-investment",
  "a-beginners-guide-to-starting-a-coin-operated-laundry-business": "coin-operated-laundry-beginners-guide",
  "how-to-open-a-launderette-with-no-money": "how-to-open-a-launderette-with-no-money",
  "5-reasons-to-invest-in-a-coin-laundry-business-2": "five-reasons-to-invest-in-coin-laundry",
  "5-reasons-to-invest-in-a-coin-laundry-business": "five-reasons-to-invest-in-coin-laundry",
  "how-to-start-a-coin-operated-laundry": "how-to-start-a-coin-operated-laundry",
  "how-to-start-a-coin-operated-laundry-2": "how-to-start-a-coin-operated-laundry",
  "invest-in-coin-laundry-investment-opportunity": "invest-in-coin-laundry-investment-opportunity",
  "invest-in-coin-laundry-reliable-investment-opportunity": "invest-in-coin-laundry-reliable-investment-opportunity",
};

const nextConfig: NextConfig = {
  // Keystatic's GitHub mode redirects localhost → 127.0.0.1 in dev; Next 16
  // blocks that origin unless it is explicitly allowed.
  allowedDevOrigins: ["127.0.0.1"],
  redirects() {
    return [
      {
        source: "/about",
        destination: "/laundry-equipment-supplier",
        permanent: true,
      },
      {
        source: "/contact",
        destination: "/contact-us",
        permanent: true,
      },
      {
        source: "/franchise-opportunity",
        destination: "/laundry-franchise",
        permanent: true,
      },
      {
        source: "/self-service-laundry-business-investment",
        destination: "/insights",
        permanent: true,
      },
      {
        source: "/malaysia/coin-laundry-business-plan-in-malaysia",
        destination: "/insights/how-to-start-a-coin-operated-laundry",
        permanent: true,
      },
      ...Object.entries(legacyInsightSlugs).map(([source, destination]) => ({
        source: `/malaysia/${source}`,
        destination: `/insights/${destination}`,
        permanent: true,
      })),
    ];
  },
  images: {
    remotePatterns: [{ protocol: "https", hostname: "images.unsplash.com" }],
    formats: ["image/avif", "image/webp"],
  },
};

export default nextConfig;
