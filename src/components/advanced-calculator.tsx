"use client";

import { useState, type ReactNode } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, RotateCcw } from "lucide-react";
import {
  calculateEstimate,
  DEFAULT_INPUTS,
  DETERGENT_PUMP_PRICE,
  DETERGENT_PUMPS_PER_WASHER,
  formatRm,
  getMachineBrands,
  MACHINES,
  PROJECT_REGIONS,
  YEAR_ONE_CLOUD_SERVICES,
  type CalculatorInputs,
  type PriceTier,
  type ProjectRegion,
} from "@/lib/advanced-calculator";

const STEPS = ["Machine capacity", "Project costs", "Local demand", "Customer pricing", "Monthly costs", "Your estimate"] as const;
const TIERS: PriceTier[] = [16, 22, 28];
const BRAND_NAMES = { simpleclean: "SimpleClean", electrolux: "Electrolux" } as const;
const REGIONS = Object.keys(PROJECT_REGIONS) as ProjectRegion[];
// Each panel stat stays locked until its governing step is first reached (then stays revealed).
const REVEAL_STEP = { investment: 1, revenue: 3, profit: 4, yield: 5 } as const;

function NumberField({
  id, label, value, onChange, min = 0, max, step = 1, suffix, help,
}: {
  id: string;
  label: string;
  value: number;
  onChange: (value: number) => void;
  min?: number;
  max?: number;
  step?: number;
  suffix?: string;
  help?: ReactNode;
}) {
  return (
    <div>
      <label htmlFor={id} className="mb-2 block text-sm font-semibold text-navy">{label}</label>
      <div className="flex items-center rounded-xl border border-[#d7e2ea] bg-white focus-within:border-cyan focus-within:ring-2 focus-within:ring-cyan/15">
        <input
          id={id}
          type="number"
          inputMode="decimal"
          min={min}
          max={max}
          step={step}
          value={value}
          aria-describedby={help ? `${id}-help` : undefined}
          onChange={(event) => {
            const next = Number(event.target.value);
            onChange(Math.min(max ?? Infinity, Math.max(min, Number.isFinite(next) ? next : min)));
          }}
          className="min-w-0 flex-1 rounded-xl bg-transparent px-4 py-3 font-mono text-[15px] font-medium tabular-nums text-navy outline-none"
        />
        {suffix && <span className="pr-4 text-xs font-semibold text-muted">{suffix}</span>}
      </div>
      {help && <p id={`${id}-help`} className="mt-1.5 text-xs leading-relaxed text-muted">{help}</p>}
    </div>
  );
}

function Choice({
  title, detail, selected, onClick,
}: {
  title: string;
  detail?: string;
  selected: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      aria-pressed={selected}
      onClick={onClick}
      className={`min-h-[80px] rounded-[16px] border p-4 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan ${selected ? "border-cyan bg-cyan-pale" : "border-[#d7e2ea] bg-white hover:border-cyan"}`}
    >
      <span className="block font-display text-[19px] font-medium leading-tight text-navy">{title}</span>
      {detail && <span className="mt-1 block text-xs leading-snug text-muted">{detail}</span>}
    </button>
  );
}

function Metric({ label, value, note, locked = false }: { label: string; value: string; note?: string; locked?: boolean }) {
  return (
    <div className="border-b border-white/15 py-4 last:border-b-0">
      <dt className="text-xs font-semibold uppercase tracking-[0.08em] text-white/60">{label}</dt>
      <dd className={`font-mono mt-1 text-[25px] font-medium tabular-nums transition-colors duration-300 sm:text-[29px] ${locked ? "text-white/30" : "text-white"}`}>{value}</dd>
      {note && <p className="mt-1 text-xs leading-relaxed text-white/50">{note}</p>}
    </div>
  );
}

export default function AdvancedCalculator() {
  const [inputs, setInputs] = useState<CalculatorInputs>(DEFAULT_INPUTS);
  const [step, setStep] = useState(0);
  const [maxStep, setMaxStep] = useState(0);
  const result = calculateEstimate(inputs);
  const projectCostsRevealed = maxStep >= REVEAL_STEP.investment;
  const investmentRevealed = result.equipmentCost > 0 || projectCostsRevealed;
  const revenueRevealed = maxStep >= REVEAL_STEP.revenue;
  const profitRevealed = maxStep >= REVEAL_STEP.profit;
  const yieldRevealed = maxStep >= REVEAL_STEP.yield;
  const update = <K extends keyof CalculatorInputs>(key: K, value: CalculatorInputs[K]) => {
    setInputs((current) => ({ ...current, [key]: value }));
  };
  const setQuantity = (id: string, value: number) => {
    setInputs((current) => ({ ...current, quantities: { ...current.quantities, [id]: value } }));
  };
  const scrollToTop = () => document.getElementById("calculator-steps")?.scrollIntoView({
    behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
    block: "start",
  });
  const goTo = (next: number) => {
    setStep(next);
    setMaxStep((current) => Math.max(current, next));
    if (window.innerWidth < 1024) requestAnimationFrame(scrollToTop);
  };

  return (
    <>
      <section className="relative overflow-hidden bg-deep pt-40 pb-20 sm:pt-48 sm:pb-24">
        <div className="absolute inset-0 opacity-20" aria-hidden="true" style={{ backgroundImage: "linear-gradient(rgba(255,255,255,.18) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.18) 1px, transparent 1px)", backgroundSize: "64px 64px" }} />
        <div className="relative mx-auto max-w-7xl px-5">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-cyan">Wash Studio planning tool</p>
          <h1 className="font-display mt-5 max-w-4xl text-balance text-[48px] font-medium leading-[1.02] tracking-[-0.03em] text-white sm:text-[76px]">
            Model Your Business Before Building.
          </h1>
          <p className="mt-6 max-w-2xl text-[17px] leading-relaxed text-white/70">
            Work through equipment, setup costs, local demand, pricing and operating expenses to build a preliminary laundromat investment scenario.
          </p>
        </div>
      </section>

      <section id="calculator-steps" className="scroll-mt-24 bg-[#f4f8fb] py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-5">
          <div className="flex items-end justify-between gap-6">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-cyan-deep">Step {step + 1} of {STEPS.length}</p>
              <h2 className="font-display mt-2 text-[34px] font-medium leading-[1.04] text-navy sm:text-[48px]">{STEPS[step]}</h2>
            </div>
            <p className="hidden max-w-sm text-right text-sm leading-relaxed text-muted md:block">Change any assumption at any time. Your estimate updates as you go.</p>
          </div>

          <nav aria-label="Calculator steps" className="mt-8 flex gap-2 overflow-x-auto pb-2">
            {STEPS.map((name, index) => (
              <button
                key={name}
                type="button"
                aria-current={step === index ? "step" : undefined}
                onClick={() => goTo(index)}
                className={`flex shrink-0 items-center gap-2 rounded-full border px-4 py-2.5 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan ${step === index ? "border-navy bg-navy text-white" : "border-[#d7e2ea] bg-white text-muted hover:border-cyan hover:text-navy"}`}
              >
                <span className={`font-mono text-xs ${step === index ? "text-yellow" : "text-cyan-deep"}`}>{String(index + 1).padStart(2, "0")}</span>
                {name}
              </button>
            ))}
          </nav>

          <div className="mt-8 grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_340px] xl:grid-cols-[minmax(0,1fr)_380px]">
            <div className="min-w-0 rounded-[26px] bg-white p-6 shadow-[0_12px_44px_rgba(11,35,58,.05)] sm:p-9">
              {step === 0 && (
                <div>
                  <p className="max-w-2xl text-[15px] leading-relaxed text-muted">Select the equipment range and number of each machine. Final equipment pricing requires a written proposal.</p>
                  <div className="mt-7 grid gap-3 sm:grid-cols-3" role="group" aria-label="Select equipment brand">
                    <Choice title="SimpleClean" detail="Explore the SimpleClean range" selected={inputs.brand === "simpleclean"} onClick={() => update("brand", "simpleclean")} />
                    <Choice title="Electrolux" detail="Explore the Electrolux range" selected={inputs.brand === "electrolux"} onClick={() => update("brand", "electrolux")} />
                    <Choice title="Hybrid" detail="Mix machines from both brands" selected={inputs.brand === "hybrid"} onClick={() => update("brand", "hybrid")} />
                  </div>
                  {getMachineBrands(inputs.brand).map((brand) => (
                    <section key={brand} className="mt-10" aria-labelledby={`${brand}-machine-range`}>
                      <h3 id={`${brand}-machine-range`} className="font-display text-[25px] font-medium text-navy">{BRAND_NAMES[brand]} machine range</h3>
                      <div className="mt-4 grid gap-4 sm:grid-cols-2">
                        {MACHINES[brand].map((machine) => (
                          <NumberField
                            key={machine.id}
                            id={machine.id}
                            label={machine.label}
                            value={inputs.quantities[machine.id] ?? 0}
                            onChange={(value) => setQuantity(machine.id, Math.floor(value))}
                            max={30}
                          />
                        ))}
                      </div>
                    </section>
                  ))}
                  <div className="mt-10 border-t border-line pt-8">
                    <h3 className="font-display text-[25px] font-medium text-navy">Equipment add-ons</h3>
                    <div className="mt-4 grid gap-5 sm:grid-cols-2">
                      <NumberField id="token-machines" label="Token machines" value={inputs.tokenMachines} onChange={(value) => update("tokenMachines", Math.floor(value))} max={20} />
                      <fieldset className="min-w-0 rounded-xl bg-cyan-pale p-4" aria-describedby="detergent-pump-pricing">
                        <legend className="sr-only">Detergent pumps</legend>
                        <p className="text-sm font-semibold text-navy" aria-hidden="true">Detergent pumps</p>
                        <div className="mt-3 flex flex-wrap gap-x-5 gap-y-3">
                          {[false, true].map((include) => (
                            <label key={String(include)} className="inline-flex cursor-pointer items-center gap-2 text-sm text-navy">
                              <input
                                type="radio"
                                name="detergent-pumps"
                                value={include ? "include" : "exclude"}
                                checked={inputs.includeDetergentPumps === include}
                                onChange={() => update("includeDetergentPumps", include)}
                                className="size-4 shrink-0 accent-cyan-deep"
                              />
                              {include ? "Include pumps" : "Do not include"}
                            </label>
                          ))}
                        </div>
                        {inputs.includeDetergentPumps && (
                          <div className="mt-4">
                            <NumberField
                              id="detergent-pump-quantity"
                              label="Pump quantity"
                              value={result.detergentPumps}
                              onChange={(value) => update("detergentPumpQuantity", Math.floor(value))}
                              help={`Suggested: ${result.suggestedDetergentPumps} (${DETERGENT_PUMPS_PER_WASHER} per washer-capable machine).`}
                            />
                          </div>
                        )}
                        <p id="detergent-pump-pricing" className="mt-3 text-xs leading-relaxed text-muted">{formatRm(DETERGENT_PUMP_PRICE)} per pump when included.</p>
                      </fieldset>
                    </div>
                  </div>
                </div>
              )}

              {step === 1 && (
                <div>
                  <p className="max-w-2xl text-[15px] leading-relaxed text-muted">Add the site-specific allowances and choose whether to include ePayment in the preliminary investment estimate.</p>
                  <h3 className="font-display mt-8 text-[25px] font-medium text-navy">Renovation location</h3>
                  <div className="mt-4 grid gap-3 sm:grid-cols-3" role="group" aria-label="Select renovation location">
                    {REGIONS.map((region) => (
                      <Choice
                        key={region}
                        title={PROJECT_REGIONS[region].label}
                        detail={`${formatRm(PROJECT_REGIONS[region].renovation)} allowance`}
                        selected={inputs.renovation === region}
                        onClick={() => update("renovation", region)}
                      />
                    ))}
                  </div>
                  <div className="mt-7 grid gap-5 sm:grid-cols-2">
                    <NumberField id="gas-system" label="Gas system" value={inputs.gasSystem} onChange={(value) => update("gasSystem", value)} max={1000000} suffix="RM" />
                    <NumberField id="transport" label="Transportation and installation" value={inputs.transportInstallation} onChange={(value) => update("transportInstallation", value)} max={1000000} suffix="RM" />
                    <NumberField id="communications" label="Communications collateral" value={inputs.communications} onChange={(value) => update("communications", value)} max={1000000} suffix="RM" />
                  </div>
                  <div className="mt-9 border-t border-line pt-8">
                    <h3 className="font-display text-[25px] font-medium text-navy">Optional ePayment system</h3>
                    <p className="mt-2 text-sm text-muted">Activation points are calculated from the selected machine mix.</p>
                    <div className="mt-4 grid gap-3 sm:grid-cols-2" role="group" aria-label="Include optional ePayment system">
                      <Choice title="Do not include" selected={!inputs.ePayment} onClick={() => update("ePayment", false)} />
                      <Choice title="Include ePayment" selected={inputs.ePayment} onClick={() => update("ePayment", true)} />
                    </div>
                    {inputs.ePayment && (
                      <div className="mt-5 grid gap-5 sm:grid-cols-2">
                        <div className="rounded-xl bg-cyan-pale p-4">
                          <p className="text-sm font-semibold text-navy">Required activation points</p>
                          <p className="font-mono mt-2 text-[26px] text-navy">{result.activationPoints}</p>
                          <p className="mt-1 text-xs leading-relaxed text-muted">RM 400 each; stack machines use 2 points.</p>
                        </div>
                        <NumberField
                          id="cloud-months"
                          label="Year 1 cloud services"
                          value={inputs.cloudMonths}
                          onChange={(value) => update("cloudMonths", Math.floor(value))}
                          max={YEAR_ONE_CLOUD_SERVICES.maxMonths}
                          suffix="months"
                          help={
                            <>
                              {formatRm(YEAR_ONE_CLOUD_SERVICES.monthlyRate)} per month, included in setup estimate.
                              <span className="block">Collect annually</span>
                            </>
                          }
                        />
                        <fieldset className="min-w-0 sm:col-span-2">
                          <legend className="text-sm font-semibold text-navy">ePayment installation <span className="font-normal text-muted">(optional)</span></legend>
                          <div className="mt-2 grid gap-2">
                            {REGIONS.map((region) => (
                              <label key={region} className="flex cursor-pointer items-start gap-3 rounded-xl border border-[#d7e2ea] px-4 py-3 text-sm text-navy hover:border-cyan has-checked:border-cyan has-checked:bg-cyan-pale">
                                <input
                                  type="radio"
                                  name="epayment-installation"
                                  value={region}
                                  checked={inputs.paymentInstallation === region}
                                  onChange={() => update("paymentInstallation", region)}
                                  className="mt-0.5 size-4 shrink-0 accent-cyan-deep"
                                />
                                <span className="flex-1">{PROJECT_REGIONS[region].installationLabel}</span>
                                <span className="shrink-0 font-mono font-semibold">{formatRm(PROJECT_REGIONS[region].installationFee)}</span>
                              </label>
                            ))}
                          </div>
                          {inputs.paymentInstallation && (
                            <button type="button" onClick={() => update("paymentInstallation", null)} className="mt-2 rounded px-1 py-1 text-xs font-semibold text-cyan-deep hover:underline">Clear installation selection</button>
                          )}
                        </fieldset>
                      </div>
                    )}
                  </div>
                  <dl className="mt-8 grid gap-3 rounded-[18px] bg-[#f4f8fb] p-5 sm:grid-cols-2">
                    {([
                      ["Machine cost (RRP)", result.machineRrp],
                      ...(inputs.includeDetergentPumps ? [["Detergent pumps", result.detergentPumpCost] as const] : []),
                      ["Project allowances", result.projectAllowances],
                      ["Optional ePayment", result.paymentCost],
                      ["Total investment", result.investment],
                    ] satisfies ReadonlyArray<readonly [string, number]>).map(([label, value]) => (
                      <div key={label} className="flex justify-between gap-3 text-sm"><dt className="text-muted">{label}</dt><dd className="font-mono font-semibold tabular-nums text-navy">{formatRm(value)}</dd></div>
                    ))}
                  </dl>
                </div>
              )}

              {step === 2 && (
                <div>
                  <p className="max-w-2xl text-[15px] leading-relaxed text-muted">Estimate total local demand, then divide it equally between your proposed outlet and nearby competitors.</p>
                  <div className="mt-8 grid gap-5 sm:grid-cols-2">
                    <NumberField id="households" label="Households within 2 km" value={inputs.households} onChange={(value) => update("households", Math.floor(value))} max={1000000} />
                    <NumberField id="users-percent" label="Expected users from these households" value={inputs.usersPercent} onChange={(value) => update("usersPercent", value)} max={100} suffix="%" />
                    <NumberField id="competitors" label="Competitors nearby" value={inputs.competitors} onChange={(value) => update("competitors", Math.floor(value))} max={100} help="Your proposed outlet is added as one more player." />
                  </div>
                  <dl className="mt-9 grid gap-3 sm:grid-cols-2">
                    {[["Participating households", Math.round(result.participatingHouseholds).toLocaleString("en-MY")], ["Market washes per week", Math.round(result.marketWashes).toLocaleString("en-MY")], ["Total players", String(inputs.competitors + 1)], ["Your washes per week", Math.round(result.clientWashes).toLocaleString("en-MY")]].map(([label, value]) => (
                      <div key={label} className="rounded-[16px] bg-[#f4f8fb] p-5"><dt className="text-xs font-semibold uppercase tracking-[0.07em] text-muted">{label}</dt><dd className="font-mono mt-2 text-[27px] font-medium tabular-nums text-navy">{value}</dd></div>
                    ))}
                  </dl>
                  <p className="mt-5 text-sm leading-relaxed text-muted">Assumption: each participating household generates two wash loads and two drying loads each week. Market share is split equally among all players.</p>
                </div>
              )}

              {step === 3 && (
                <div>
                  <p className="max-w-2xl text-[15px] leading-relaxed text-muted">Set customer prices by capacity tier. The model uses the selected machine mix to calculate average wash and drying prices.</p>
                  <div className="mt-8 grid gap-5 sm:grid-cols-2">
                    {TIERS.map((tier) => (
                      <div key={tier} className="rounded-[18px] border border-[#e0e9ef] p-5">
                        <h3 className="font-display text-[23px] font-medium text-navy">{tier} kg tier</h3>
                        <div className="mt-4 grid gap-4">
                          <NumberField id={`wash-${tier}`} label="Wash price" value={inputs.washPrices[tier]} onChange={(value) => update("washPrices", { ...inputs.washPrices, [tier]: Math.round(value) })} max={100} suffix="RM" />
                          <NumberField id={`dry-${tier}`} label="Dry price" value={inputs.dryPrices[tier]} onChange={(value) => update("dryPrices", { ...inputs.dryPrices, [tier]: Math.round(value) })} max={100} suffix="RM" />
                        </div>
                      </div>
                    ))}
                  </div>
                  <p className="mt-5 text-sm leading-relaxed text-muted">Reference capacities map to the nearest pricing tier. A 24–25 kg machine uses the 22 kg or 28 kg tier, as in the source model.</p>
                </div>
              )}

              {step === 4 && (
                <div>
                  <p className="max-w-2xl text-[15px] leading-relaxed text-muted">Keep variable costs separate from fixed monthly overheads. These are planning assumptions you can revise after receiving quotations.</p>
                  <h3 className="font-display mt-8 text-[25px] font-medium text-navy">Variable costs</h3>
                  <div className="mt-4 grid gap-5 sm:grid-cols-2">
                    <NumberField id="utilities" label="Utilities" value={inputs.utilitiesPercent} onChange={(value) => update("utilitiesPercent", value)} max={100} suffix="% of revenue" />
                    <NumberField id="detergent" label="Detergent" value={inputs.detergentPercent} onChange={(value) => update("detergentPercent", value)} max={100} suffix="% of revenue" />
                    <NumberField id="extra-dry" label="Extra drying-only revenue" value={inputs.extraDryPercent} onChange={(value) => update("extraDryPercent", value)} max={100} suffix="%" help="Added to expected drying revenue." />
                  </div>
                  <h3 className="font-display mt-9 border-t border-line pt-8 text-[25px] font-medium text-navy">Fixed monthly costs</h3>
                  <div className="mt-4 grid gap-5 sm:grid-cols-2">
                    <NumberField id="rental" label="Rental" value={inputs.rent} onChange={(value) => update("rent", value)} max={1000000} suffix="RM" />
                    <NumberField id="maintenance" label="Maintenance" value={inputs.maintenance} onChange={(value) => update("maintenance", value)} max={1000000} suffix="RM" />
                    <NumberField id="cleaner" label="Cleaner" value={inputs.cleaner} onChange={(value) => update("cleaner", value)} max={1000000} suffix="RM" />
                    <NumberField id="internet" label="Internet" value={inputs.internet} onChange={(value) => update("internet", value)} max={1000000} suffix="RM" />
                    <NumberField id="other-overhead" label="Other monthly overheads" value={inputs.otherOverhead} onChange={(value) => update("otherOverhead", value)} max={1000000} suffix="RM" />
                  </div>
                </div>
              )}

              {step === 5 && (
                <div>
                  <p className="max-w-2xl text-[15px] leading-relaxed text-muted">This is a planning scenario based on your assumptions, not a site assessment or a promise of returns.</p>
                  <div className="mt-8 grid gap-3 sm:grid-cols-2">
                    {[["Total investment", formatRm(result.investment)], ["Monthly revenue", formatRm(result.revenue)], ["Operating costs", formatRm(result.operatingCosts)], ["Monthly operating profit", formatRm(result.monthlyProfit)], ["Annual operating profit", formatRm(result.annualProfit)], ["Estimated annual yield", result.annualYield === null ? "—" : `${result.annualYield.toFixed(1)}%`], ["Indicative payback", result.paybackYears === null ? "Not reached" : `${result.paybackYears.toFixed(1)} years`], ["Your washes per week", Math.round(result.clientWashes).toLocaleString("en-MY")]].map(([label, value]) => (
                      <div key={label} className="rounded-[17px] bg-[#f4f8fb] p-5"><p className="text-xs font-semibold uppercase tracking-[0.07em] text-muted">{label}</p><p className="font-mono mt-2 text-[26px] font-medium tabular-nums text-navy">{value}</p></div>
                    ))}
                  </div>
                  {result.washerCount === 0 || result.dryerCount === 0 ? (
                    <p className="mt-6 rounded-xl bg-yellow/20 p-4 text-sm leading-relaxed text-navy">Add at least one washer-capable and one dryer-capable machine in step 1 to model both services.</p>
                  ) : result.washerCyclesPerDay > 12 || result.dryerCyclesPerDay > 12 ? (
                    <p className="mt-6 rounded-xl bg-yellow/20 p-4 text-sm leading-relaxed text-navy">Estimated demand is high for this machine count. Review practical capacity and peak demand with an adviser.</p>
                  ) : null}
                  <div className="mt-10 border-t border-line pt-8">
                    <p className="text-xs font-bold uppercase tracking-[0.14em] text-cyan-deep">Sensitivity check</p>
                    <h3 className="font-display mt-2 text-balance text-[30px] font-medium leading-[1.08] text-navy">What if participation changes?</h3>
                    <p className="mt-3 text-sm leading-relaxed text-muted">Conservative and higher-usage cases apply 75% and 125% of your household participation assumption, with everything else held constant.</p>
                    <div className="mt-6 overflow-x-auto">
                      <table className="w-full min-w-[560px] border-collapse text-left text-sm">
                        <thead><tr className="border-b border-[#d7e2ea] text-xs uppercase tracking-[0.06em] text-muted"><th className="pb-3 pr-4">Scenario</th><th className="pb-3 pr-4">Weekly washes</th><th className="pb-3 pr-4">Monthly revenue</th><th className="pb-3 pr-4">Annual yield</th><th className="pb-3">Payback</th></tr></thead>
                        <tbody>
                          {([0.75, 1, 1.25] as const).map((scale, index) => {
                            const scenario = calculateEstimate(inputs, scale);
                            return <tr key={scale} className="border-b border-[#e0e9ef] last:border-0"><th className="py-4 pr-4 font-semibold text-navy">{["Conservative", "Your estimate", "Higher usage"][index]}</th><td className="py-4 pr-4 font-mono tabular-nums">{Math.round(scenario.clientWashes).toLocaleString("en-MY")}</td><td className="py-4 pr-4 font-mono tabular-nums">{formatRm(scenario.revenue)}</td><td className="py-4 pr-4 font-mono tabular-nums">{scenario.annualYield === null ? "—" : `${scenario.annualYield.toFixed(1)}%`}</td><td className="py-4 font-mono tabular-nums">{scenario.paybackYears === null ? "—" : `${scenario.paybackYears.toFixed(1)} years`}</td></tr>;
                          })}
                        </tbody>
                      </table>
                    </div>
                  </div>
                  <div className="mt-8 rounded-[18px] bg-cyan-pale p-5 text-sm leading-relaxed text-navy">
                    <p><strong>Demand:</strong> (households × users % × 2 weekly loads) ÷ (competitors + your outlet).</p>
                    <p className="mt-2"><strong>Yield:</strong> annual operating profit ÷ total estimated investment.</p>
                  </div>
                  <p className="mt-6 text-xs leading-relaxed text-muted">The model assumes equal market share and no throughput cap. It excludes opening ramp-up, finance repayments, tax, depreciation, deposits, working capital, insurance, licences and future recurring cloud charges. Final costs and support terms require a written proposal.</p>
                  <Link href="/#book" className="btn-press mt-7 inline-flex items-center gap-2 rounded-full bg-yellow px-6 py-4 font-mono text-[13px] font-bold uppercase tracking-[0.06em] text-navy">Review my estimate with an adviser <ArrowRight size={16} aria-hidden="true" /></Link>
                </div>
              )}

              <div className="mt-9 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-6">
                <button type="button" onClick={() => goTo(Math.max(0, step - 1))} disabled={step === 0} className="inline-flex items-center gap-2 rounded-full px-4 py-3 text-sm font-semibold text-navy hover:bg-[#f4f8fb] disabled:cursor-not-allowed disabled:opacity-35"><ArrowLeft size={16} aria-hidden="true" /> Back</button>
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => { setInputs(DEFAULT_INPUTS); setMaxStep(0); goTo(0); }}
                    className="btn-press inline-flex min-h-11 items-center gap-2 rounded-full border border-cyan-deep bg-cyan-pale px-4 py-3 text-left text-sm font-semibold text-navy hover:bg-cyan/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-deep"
                  >
                    <RotateCcw size={16} className="shrink-0 text-cyan-deep" aria-hidden="true" />
                    Reset &amp; return to step 1
                  </button>
                  {step < STEPS.length - 1 && <button type="button" onClick={() => goTo(step + 1)} className="btn-press inline-flex items-center gap-2 rounded-full bg-navy px-6 py-3 font-mono text-xs font-bold uppercase tracking-[0.05em] text-white">{step === 4 ? "See estimate" : "Next step"}<ArrowRight size={16} aria-hidden="true" /></button>}
                </div>
              </div>
            </div>

            <aside className="rounded-[26px] bg-navy p-6 text-white lg:sticky lg:top-24 sm:p-8" aria-label="Live investment estimate">
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-yellow">Live scenario</p>
              <p className="font-display mt-4 text-[31px] font-medium leading-[1.08]">Your numbers, as they stand.</p>
              <dl className="mt-6">
                <Metric
                  label="Total investment"
                  value={formatRm(projectCostsRevealed ? result.investment : result.equipmentCost)}
                  note={projectCostsRevealed ? "Equipment, project allowances and any selected ePayment costs." : "Equipment subtotal. Site allowances are added in the next step."}
                  locked={!investmentRevealed}
                />
                <Metric label="Monthly revenue" value={revenueRevealed ? formatRm(result.revenue) : formatRm(0)} locked={!revenueRevealed} />
                <Metric label="Monthly operating profit" value={profitRevealed ? formatRm(result.monthlyProfit) : formatRm(0)} locked={!profitRevealed} />
                <Metric label="Annual yield" value={!yieldRevealed ? "0.0%" : result.annualYield === null ? "—" : `${result.annualYield.toFixed(1)}%`} locked={!yieldRevealed} />
              </dl>
              <p className="mt-5 text-xs leading-relaxed text-white/55">Indicative operating estimate only. Review the site and all assumptions before committing capital.</p>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}
