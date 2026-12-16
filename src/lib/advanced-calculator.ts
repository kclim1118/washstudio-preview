export const MACHINE_BRANDS = ["simpleclean", "electrolux"] as const;
type MachineBrand = (typeof MACHINE_BRANDS)[number];
export type Brand = MachineBrand | "hybrid";

export const PROJECT_REGIONS = {
  "klang-valley": { label: "Klang Valley", renovation: 75000, installationLabel: "Installation within Klang Valley", installationFee: 1500 },
  other: { label: "Outside Klang Valley", renovation: 80000, installationLabel: "Installation outside Klang Valley", installationFee: 2000 },
  "east-malaysia": { label: "East Malaysia", renovation: 90000, installationLabel: "Installation in East Malaysia", installationFee: 2500 },
} as const;
export type ProjectRegion = keyof typeof PROJECT_REGIONS;
export const YEAR_ONE_CLOUD_SERVICES = { maxMonths: 12, monthlyRate: 150 } as const;
export const DETERGENT_PUMPS_PER_WASHER = 3;
export const DETERGENT_PUMP_PRICE = 600;

export type PriceTier = 16 | 22 | 28;
export type Machine = {
  id: string;
  label: string;
  price: number;
  washTier?: PriceTier;
  dryTier?: PriceTier;
  activationPoints: number;
};

export const MACHINES: Record<MachineBrand, Machine[]> = {
  simpleclean: [
    { id: "sc-16-w", label: "16kg Washer", price: 17000, washTier: 16, activationPoints: 1 },
    { id: "sc-28-w", label: "28kg Washer", price: 24000, washTier: 28, activationPoints: 1 },
    { id: "sc-16-sd", label: "16kg Stack Dryer", price: 22500, dryTier: 16, activationPoints: 2 },
    { id: "sc-28-sd", label: "28kg Stack Dryer", price: 27500, dryTier: 28, activationPoints: 2 },
    { id: "sc-22-d", label: "22kg Single Dryer", price: 15000, dryTier: 22, activationPoints: 1 },
    { id: "sc-28-d", label: "28kg Single Dryer", price: 16000, dryTier: 28, activationPoints: 1 },
    { id: "sc-12-swd", label: "12kg Stack Washer/Dryer", price: 23500, washTier: 16, dryTier: 16, activationPoints: 2 },
    { id: "sc-16-swd", label: "16kg Stack Washer/Dryer", price: 25500, washTier: 16, dryTier: 16, activationPoints: 2 },
    { id: "sc-28-swd", label: "28kg Stack Washer/Dryer", price: 31500, washTier: 28, dryTier: 28, activationPoints: 2 },
    { id: "sc-15-c", label: "15kg Combo 2-in-1", price: 32500, washTier: 16, dryTier: 16, activationPoints: 1 },
    { id: "sc-22-c", label: "22kg Combo 2-in-1", price: 36500, washTier: 22, dryTier: 22, activationPoints: 1 },
    { id: "sc-28-c", label: "28kg Combo 2-in-1", price: 38500, washTier: 28, dryTier: 28, activationPoints: 1 },
  ],
  electrolux: [
    { id: "el-14-w", label: "14kg Washer", price: 25500, washTier: 16, activationPoints: 1 },
    { id: "el-28-w", label: "28kg Washer", price: 36500, washTier: 28, activationPoints: 1 },
    { id: "el-17-sd", label: "17kg Stack Dryer", price: 36500, dryTier: 16, activationPoints: 2 },
    { id: "el-24-sd", label: "24kg Stack Dryer", price: 50500, dryTier: 22, activationPoints: 2 },
    { id: "el-30-d", label: "30kg Single Dryer", price: 25500, dryTier: 28, activationPoints: 1 },
    { id: "el-15-c", label: "15kg Combo 2-in-1", price: 54500, washTier: 16, dryTier: 16, activationPoints: 1 },
    { id: "el-25-c", label: "25kg Combo 2-in-1", price: 63500, washTier: 28, dryTier: 28, activationPoints: 1 },
  ],
};

export function getMachineBrands(brand: Brand): readonly MachineBrand[] {
  return brand === "hybrid" ? MACHINE_BRANDS : [brand];
}

export type CalculatorInputs = {
  brand: Brand;
  quantities: Record<string, number>;
  tokenMachines: number;
  includeDetergentPumps: boolean;
  detergentPumpQuantity: number | null;
  renovation: ProjectRegion;
  gasSystem: number;
  transportInstallation: number;
  communications: number;
  ePayment: boolean;
  cloudMonths: number;
  paymentInstallation: ProjectRegion | null;
  households: number;
  usersPercent: number;
  competitors: number;
  washPrices: Record<PriceTier, number>;
  dryPrices: Record<PriceTier, number>;
  utilitiesPercent: number;
  detergentPercent: number;
  rent: number;
  maintenance: number;
  cleaner: number;
  internet: number;
  extraDryPercent: number;
  otherOverhead: number;
};

export const DEFAULT_INPUTS: CalculatorInputs = {
  brand: "simpleclean",
  quantities: {},
  tokenMachines: 0,
  includeDetergentPumps: false,
  detergentPumpQuantity: null,
  renovation: "klang-valley",
  gasSystem: 18000,
  transportInstallation: 5000,
  communications: 5000,
  ePayment: false,
  cloudMonths: YEAR_ONE_CLOUD_SERVICES.maxMonths,
  paymentInstallation: null,
  households: 2000,
  usersPercent: 30,
  competitors: 2,
  washPrices: { 16: 6, 22: 8, 28: 10 },
  dryPrices: { 16: 5, 22: 6.5, 28: 8 },
  utilitiesPercent: 25,
  detergentPercent: 5,
  rent: 4000,
  maintenance: 600,
  cleaner: 500,
  internet: 200,
  extraDryPercent: 10,
  otherOverhead: 0,
};

export function calculateEstimate(inputs: CalculatorInputs, participationScale = 1) {
  const machines = getMachineBrands(inputs.brand).flatMap((brand) => MACHINES[brand]);
  const quantity = (id: string) => Math.max(0, inputs.quantities[id] || 0);
  const washerCount = machines.reduce((sum, machine) => sum + (machine.washTier ? quantity(machine.id) : 0), 0);
  const dryerCount = machines.reduce((sum, machine) => sum + (machine.dryTier ? quantity(machine.id) : 0), 0);
  const activationPoints = machines.reduce((sum, machine) => sum + quantity(machine.id) * machine.activationPoints, 0);
  const suggestedDetergentPumps = washerCount * DETERGENT_PUMPS_PER_WASHER;
  const detergentPumps = inputs.includeDetergentPumps
    ? Math.max(0, Math.floor(inputs.detergentPumpQuantity ?? suggestedDetergentPumps))
    : 0;
  const detergentPumpCost = detergentPumps * DETERGENT_PUMP_PRICE;
  const machineRrp = machines.reduce((sum, machine) => sum + quantity(machine.id) * machine.price, 0) + inputs.tokenMachines * 7500;
  const equipmentCost = machineRrp + detergentPumpCost;
  const projectAllowances = PROJECT_REGIONS[inputs.renovation].renovation + inputs.gasSystem + inputs.transportInstallation + inputs.communications;
  const installationFee = inputs.paymentInstallation ? PROJECT_REGIONS[inputs.paymentInstallation].installationFee : 0;
  const cloudMonths = Math.min(YEAR_ONE_CLOUD_SERVICES.maxMonths, Math.max(0, Math.floor(inputs.cloudMonths)));
  const paymentCost = inputs.ePayment
    ? activationPoints * 400 + cloudMonths * YEAR_ONE_CLOUD_SERVICES.monthlyRate + installationFee
    : 0;
  const investment = equipmentCost + projectAllowances + paymentCost;
  const participatingHouseholds = inputs.households * (inputs.usersPercent / 100) * participationScale;
  const marketWashes = participatingHouseholds * 2;
  const clientWashes = marketWashes / (inputs.competitors + 1);
  const averageWashPrice = washerCount
    ? machines.reduce((sum, machine) => sum + (machine.washTier ? quantity(machine.id) * inputs.washPrices[machine.washTier] : 0), 0) / washerCount
    : 0;
  const averageDryPrice = dryerCount
    ? machines.reduce((sum, machine) => sum + (machine.dryTier ? quantity(machine.id) * inputs.dryPrices[machine.dryTier] : 0), 0) / dryerCount
    : 0;
  const revenue = (clientWashes * averageWashPrice + clientWashes * (1 + inputs.extraDryPercent / 100) * averageDryPrice) * (52 / 12);
  const operatingCosts = revenue * ((inputs.utilitiesPercent + inputs.detergentPercent) / 100) + inputs.rent + inputs.maintenance + inputs.cleaner + inputs.internet + inputs.otherOverhead;
  const monthlyProfit = revenue - operatingCosts;
  const annualProfit = monthlyProfit * 12;

  return {
    washerCount,
    dryerCount,
    activationPoints,
    detergentPumps,
    detergentPumpCost,
    suggestedDetergentPumps,
    machineRrp,
    equipmentCost,
    projectAllowances,
    paymentCost,
    investment,
    participatingHouseholds,
    marketWashes,
    clientWashes,
    clientDrying: clientWashes,
    washerCyclesPerDay: washerCount ? clientWashes / 7 / washerCount : 0,
    dryerCyclesPerDay: dryerCount ? clientWashes / 7 / dryerCount : 0,
    revenue,
    operatingCosts,
    monthlyProfit,
    annualProfit,
    annualYield: investment ? (annualProfit / investment) * 100 : null,
    paybackYears: monthlyProfit > 0 ? investment / annualProfit : null,
  };
}

export function formatRm(value: number) {
  return `${value < 0 ? "−" : ""}RM ${Math.round(Math.abs(value)).toLocaleString("en-MY")}`;
}
