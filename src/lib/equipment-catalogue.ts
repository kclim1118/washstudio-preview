export const equipmentRanges = [
  {
    id: "electrolux",
    name: "Electrolux Professional",
    logo: "/equipment/electrolux-professional-logo.png",
    logoClass: "h-[76px] w-[88px]",
    intro: "Professional washers and dryers in the Line 6000 and myPRO XL ranges. Compare drum capacity, extraction, heating and drying features against your site and customer demand.",
    features: [
      {
        title: "Commercial Washers",
        intro: "Our commercial washers are expertly designed to deliver superior performance, efficiency, and hygiene; meeting diverse consumer needs.",
        points: [
          { icon: "power", title: "Energy Efficient", description: "Powered by 3-phase electricity for reduced operating costs and time savings." },
          { icon: "temperature", title: "Consistent Performance", description: "Built-in heaters ensure reliable hot water supply." },
          { icon: "capacity", title: "High Capacity", description: "Available in various drum sizes to accommodate different business demand." },
        ],
      },
      {
        title: "Industrial Dryers",
        intro: "Our industrial dryers are built for optimal performance, durability, and cost-efficiency, designed to excel in a variety of operational environments.",
        points: [
          { icon: "temperature", title: "Efficiency", description: "Precise temperature control ensures faster, more energy-efficient drying." },
          { icon: "moisture", title: "Quality Drying", description: "Residual moisture control automatically adjusts drying cycles, saving time and reducing costs." },
          { icon: "airflow", title: "Durability", description: "Advanced blower wheel system optimizes airflow and minimizes maintenance." },
          { icon: "rotation", title: "Enhanced Performance", description: "Reverse-spinning technology improves drying efficiency, especially for bulky items" },
        ],
      },
    ],
    models: [
      {
        type: "Washer · Line 6000",
        name: "WN6-28",
        image: "/equipment/models/electrolux-wn6-28.png",
        intro: "Designed with excellent care to deliver best Washing performance.",
        points: [
          "Bigger capacity : 250-litre drum",
          "Efficient and time–saving : 3-phase powered and comes with built-in heaters for sufficient and timely boiled water during washing",
          "Long-term savings : very efficient water and energy consumption; with high extraction force for efficient dewatering and “Super Balance” function that guarantees the correct extraction force",
        ],
      },
      {
        type: "Washer · Line 6000",
        name: "WN6-14",
        image: "/equipment/models/electrolux-wn6-14.png",
        intro: "Designed with excellent care to deliver best Washing performance.",
        points: [
          "Efficient and time–saving : 3-phase powered and comes with built-in heaters for sufficient and timely boiled water during washing",
          "Excellent performance : 130G-Force spinning; delivering efficient washing",
          "Long-term savings : very efficient water and energy consumption",
        ],
      },
      {
        type: "Washer · myPRO XL",
        name: "myPRO XL",
        image: "/equipment/models/electrolux-mypro-xl.png",
        intro: "Designed with excellent care to deliver best Washing performance.",
        points: [
          "Top Durability : 15,000+ cycles lifetime; more durable with 8-point spring suspension and premium steel counterweights",
          "Faster & More Efficient Washing : 300 G-Force with greatest spin moisture reduction and faster dry time",
          "Increased flexibility & serviceability : superb cleanability with 4 field adjustable wash programs, real-time clock for happy hour & promotional pricing",
        ],
      },
      {
        type: "Dryer · Line 6000",
        name: "TD6-17S",
        image: "/equipment/models/electrolux-td6-17s.png",
        intro: "Designed with excellent care to deliver best Drying performance.",
        points: [
          "Bigger capacity than the norm : 17Kg (300-litre Drum volume)",
          "Outstanding Productivity : 2-way spinning (especially useful for bulky items such as comforter, blankets, curtains); minimizes wrinkles and drying time",
          "Durable and practical : Very durable roller bearing (3 times more than the norm); reduces risks of drum damages and tearing of clothes.",
          "Magnetized Door : eliminates the problem of partial door opening whilst spinning (a common problem on mechanical door system)",
        ],
      },
    ],
  },
  {
    id: "simpleclean",
    name: "SimpleClean",
    logo: "/equipment/simpleclean-logo.png",
    logoClass: "h-[68px] w-[178px]",
    intro: "A stack washer–dryer and dedicated 16 kg washer and dryer options. Consider the space-saving format, utility choices and customer controls for the proposed outlet.",
    features: [
      {
        title: "Simple Clean Stack Washer Dryer",
        intro: "Designed for reliability, efficiency, and long-lasting performance, our Stack Washer Dryer delivers exceptional results while optimizing operational costs across various environments.",
        points: [
          { icon: "power", title: "Efficiency", description: "Come with delta inverters optimize power usage, reducing energy consumption and operational costs." },
          { icon: "construction", title: "Complex & Intricate Designs", description: "Adopt with full mold manufacturing to enhance the overall design and looking." },
          { icon: "rotation", title: "Enhanced Performance", description: "Reverse rotary function improves drying efficiency, especially for bulky items" },
        ],
      },
      {
        title: "SimpleClean washer features",
        points: [
          { icon: "touchscreen", title: "User-Friendly", description: "Touchscreen controls (SimpleClean models only) for seamless operation" },
          { icon: "hygiene", title: "Advanced Hygiene", description: "UV-enabled washing (SimpleClean models only) eliminates 99.99% of bacteria." },
        ],
      },
    ],
    models: [
      {
        type: "Stack washer–dryer · 16 kg",
        name: "EC/16HWDD",
        image: "/equipment/models/simpleclean-ec-16hwdd.jpg",
        points: [
          "A series of after-sales services help you operate a single outlet or a huge chain laundromat.",
          "Most durable and necessary machines in apartments and universities laundry process.",
          "All washer install UV light help to kill bacteria, especially in Inn, B&B, Hostel, Resort, Guest House, Capsule Hotel.",
          "We offers electric options on all machines to accommodate the needs of most Condominium environment.",
        ],
      },
      {
        type: "Stack tumble dryer · 16 kg",
        name: "EC/16DD",
        image: "/equipment/models/simpleclean-ec-16dd.jpg",
        points: [
          "Stack type become more popular in single outlet or a huge chain laundromat, it save more space and more strong. Higher durability and higher profitability help you be your own boss.",
          "We have both Gas-operated and Electrical-powered Stack Dryers. Touchscreen enabled; these Dryers are stainless steel and spins in reverse directions for more efficient drying.",
        ],
      },
      {
        type: "Hard-mount washer extractor · 16 kg",
        name: "EC/16HW",
        image: "/equipment/models/simpleclean-ec-16hw.jpg",
        points: [
          "A series of after-sales services help you operate a single outlZet or a huge chain laundromat.",
          "Most durable and necessary machines in apartments and universities laundry process.",
          "All washer install UV light help to kill bacteria, especially in Inn, B&B, Hostel, Resort, Guest House, Capsule Hotel.",
          "We offers electric options on all machines to accommodate the needs of most Condominium environment.",
        ],
      },
    ],
  },
] as const;

export const sharedEquipmentFeatures: { title: string; points: string[]; intro?: string; note?: string }[] = [
  {
    title: "Detergent, Sanitizer and Softener",
    points: [
      "Detergent : Uses advanced German technology to deliver brighter, fresher clothes, combining powerful cleaning with fabric care for all washing machines. Suitable for all skin-types",
      "Softener: delivers silky softness, long-lasting fragrance, and eco-friendly care for all fabrics, with a plant-based, biodegradable formula free from harmful chemicals.",
      "Sanitizer : Harness the power of a concentrated formula with proven effectiveness against harmful bacteria and coronavirus. Tested by SGS*, it provides reliable protection for a cleaner, safer environment.",
    ],
    note: "*SGS (Société Générale de Surveillance) is a global leader in testing, inspection, and certification, ensuring product quality and safety across industries; based in Geneva, Switzerland",
  },
  {
    title: "Wash Studio’s Proprietary e-Payment & Monitoring System",
    intro: "The MyWashStudio System enhances productivity, efficiency, and customer engagement, while fostering business sustainability. Key features include:",
    points: [
      "Remote Machine Activation: Streamlines customer service and operational efficiency.",
      "Sales Performance Monitoring: Optimizes time management and cost efficiency.",
      "Machine Utilization Tracking: Supports data-driven promotional planning.",
      "e-Payment Integration: Reduces reliance on cash, eliminating associated challenges.",
      "e-Vouchers: Strengthens customer relationships and loyalty.",
      "Virtual e-Token Reloads: Encourages repeat business and fosters customer loyalty.",
      "e-StampCard Loyalty Program: Rewards loyal customers while attracting new ones.",
    ],
  },
  {
    title: "Gas Auto-Charger",
    points: [
      "Automatically transfer to Reserve Tank when current supply is exhausted.",
      "Equipped with an auto cut-off system for safety, activating when a gas leak is detected.",
      "Fully approved by the Malaysia Energy Commission (Suruhanjaya Tenaga Malaysia).",
    ],
  },
];
