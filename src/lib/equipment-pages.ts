export type EquipmentPageContent = {
  slug: string;
  number: string;
  title: string;
  description: string;
  image: string;
  heroImage: string;
  imageAlt: string;
  principle: string;
  overview: string;
  points: { title: string; description: string }[];
  question: string;
  nextStep: string;
};

export const equipmentPages: EquipmentPageContent[] = [
  {
    slug: "commercial-washers-dryers",
    number: "01",
    title: "Commercial Washers & Dryers",
    description: "Choose a machine mix that fits the customers, space and economics of your proposed outlet.",
    image: "/equipment/commercial-washers.jpg",
    heroImage: "/equipment/commercial-washers-hero.jpg",
    imageAlt: "Commercial washing machines in a laundromat",
    principle: "The right capacity for the site.",
    overview: "Machine choice follows demand, space, utilities and your investment plan—not a standard package. We compare available Electrolux Professional and SimpleClean ranges against the practical needs of the outlet.",
    points: [
      { title: "Start with demand", description: "Consider the customer catchment, likely usage and the services the outlet needs to offer." },
      { title: "Fit the space", description: "Review capacity, configuration, customer flow and the room available for installation and servicing." },
      { title: "Check the infrastructure", description: "Confirm the site’s water, drainage, power and gas requirements before finalising a specification." },
      { title: "Compare the investment", description: "Discuss the trade-offs between machine mix, upfront cost and the operating plan." },
    ],
    question: "Which machines belong in your outlet?",
    nextStep: "Share your proposed site and investment range. We can discuss a suitable starting specification, then confirm it against the site requirements in a written proposal.",
  },
  {
    slug: "payment-automation",
    number: "02",
    title: "Payment & Automation Tech",
    description: "Make payment convenient for customers and day-to-day operation clearer for the owner.",
    image: "/equipment/payment-automation.jpg",
    heroImage: "/equipment/payment-automation-hero.jpg",
    imageAlt: "Digital payment interface at a self-service laundry",
    principle: "Convenience and control should work together.",
    overview: "Payment affects both the customer experience and how the outlet is managed. We look at e-wallet payments, remote activation, monitoring and loyalty features where they fit the business—not as add-ons for their own sake.",
    points: [
      { title: "Customer checkout", description: "Consider a payment journey that is easy to understand at the machine and suitable for local customers." },
      { title: "Operator visibility", description: "Explore what can be monitored remotely and which operating information is useful to review." },
      { title: "Automation scope", description: "Identify where remote activation or connected functions can simplify routine work." },
      { title: "Retention features", description: "Assess whether loyalty options support the outlet’s positioning and repeat visits." },
    ],
    question: "What should your payment system do?",
    nextStep: "Tell us how you expect customers to use the outlet. We’ll discuss the appropriate payment and automation scope alongside the machine and operating plan.",
  },
  {
    slug: "technical-delivery",
    number: "03",
    title: "Technical Delivery",
    description: "Connect the business plan to a site that is ready for installation, testing and opening.",
    image: "/equipment/technical-delivery.jpg",
    heroImage: "/equipment/technical-delivery-hero.png",
    imageAlt: "Technical installation work in a laundry outlet",
    principle: "A workable site comes before a final quotation.",
    overview: "The proposed unit’s physical conditions shape what can be installed and how. We review site requirements and coordinate the agreed installation, utility works, testing and commissioning with the project team.",
    points: [
      { title: "Review the site", description: "Check space, access and the existing utility provision against the proposed outlet layout." },
      { title: "Define the works", description: "Identify the installation and utility works that need to be included in the project scope." },
      { title: "Coordinate delivery", description: "Align the agreed equipment, contractors and site readiness before installation begins." },
      { title: "Test and hand over", description: "Plan testing and commissioning so the operating team understands what is ready for use." },
    ],
    question: "Is your proposed unit ready for the plan?",
    nextStep: "Share the site details or layout with us. We’ll discuss what needs to be checked and define the delivery scope before a final quotation is agreed.",
  },
  {
    slug: "maintenance-support",
    number: "04",
    title: "Maintenance & Technical Support",
    description: "Plan the care of your outlet before the first customers arrive.",
    image: "/equipment/maintenance-support.jpg",
    heroImage: "/equipment/maintenance-support-hero.png",
    imageAlt: "Technician maintaining laundry equipment",
    principle: "Support terms should be clear before opening.",
    overview: "An outlet needs more than installation. We discuss preventive maintenance, coverage, charges, breakdown response and warranty terms so the after-sales arrangements are understood and recorded in writing.",
    points: [
      { title: "Preventive care", description: "Agree what routine checks and servicing are appropriate for the installed equipment." },
      { title: "Coverage", description: "Clarify which equipment and situations are covered by the proposed support arrangement." },
      { title: "Breakdown process", description: "Understand how issues are reported, assessed and handled when the outlet is operating." },
      { title: "Written terms", description: "Confirm charges, response arrangements and warranty conditions in the agreement." },
    ],
    question: "What happens after opening day?",
    nextStep: "Let’s discuss the support needs of your outlet. We’ll explain the available arrangements and confirm the agreed coverage in writing.",
  },
];
