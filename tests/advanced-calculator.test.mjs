import assert from "node:assert/strict";
import { test } from "node:test";
import { calculateEstimate, DEFAULT_INPUTS } from "../src/lib/advanced-calculator.ts";

test("the highlighted prices apply in both single-brand and Hybrid estimates", () => {
  const inputs = {
    ...DEFAULT_INPUTS,
    quantities: { "sc-28-swd": 2, "el-15-c": 1, "el-25-c": 1 },
  };

  assert.equal(calculateEstimate(inputs).machineRrp, 63_000);
  const electrolux = { ...inputs, brand: "electrolux" };
  assert.equal(calculateEstimate(electrolux).machineRrp, 118_000);
  assert.equal(calculateEstimate({ ...electrolux, quantities: { "el-15-c": 1 } }).machineRrp, 54_500);
  assert.equal(calculateEstimate({ ...electrolux, quantities: { "el-25-c": 1 } }).machineRrp, 63_500);

  const hybrid = calculateEstimate({ ...inputs, brand: "hybrid" });
  assert.equal(hybrid.machineRrp, 181_000);
  assert.equal(hybrid.washerCount, 4);
  assert.equal(hybrid.dryerCount, 4);
  assert.equal(hybrid.activationPoints, 6);
});

test("renovation and optional ePayment installation add one regional fee each", () => {
  const inputs = { ...DEFAULT_INPUTS, brand: "hybrid", quantities: { "sc-28-swd": 1, "el-15-c": 1 } };
  const renovation = { ...inputs, renovation: "east-malaysia" };
  assert.equal(calculateEstimate(renovation).projectAllowances, 118_000);

  const payment = { ...renovation, ePayment: true };
  assert.equal(calculateEstimate(payment).paymentCost, 3_000);
  assert.equal(calculateEstimate({ ...payment, paymentInstallation: "klang-valley" }).paymentCost, 4_500);
  assert.equal(calculateEstimate({ ...payment, paymentInstallation: "other" }).paymentCost, 5_000);
  const eastMalaysia = calculateEstimate({ ...payment, paymentInstallation: "east-malaysia" });
  assert.equal(eastMalaysia.paymentCost, 5_500);
  assert.equal(eastMalaysia.investment, 209_500);
  assert.equal(calculateEstimate({ ...renovation, paymentInstallation: "east-malaysia" }).paymentCost, 0);
});

test("detergent pumps add RM 600 each only when included", () => {
  const inputs = { ...DEFAULT_INPUTS, brand: "hybrid", quantities: { "sc-16-w": 2, "el-15-c": 1, "el-17-sd": 2 } };
  const withoutPumps = calculateEstimate(inputs);
  assert.equal(withoutPumps.suggestedDetergentPumps, 9);
  assert.equal(withoutPumps.detergentPumps, 0);
  assert.equal(withoutPumps.detergentPumpCost, 0);
  assert.equal(withoutPumps.equipmentCost, withoutPumps.machineRrp);

  const withPumps = { ...inputs, includeDetergentPumps: true };
  const suggestedPumps = calculateEstimate(withPumps);
  assert.equal(suggestedPumps.detergentPumps, 9);
  assert.equal(suggestedPumps.detergentPumpCost, 5_400);
  const customPumps = calculateEstimate({ ...withPumps, detergentPumpQuantity: 5 });
  assert.equal(customPumps.detergentPumps, 5);
  assert.equal(customPumps.detergentPumpCost, 3_000);
  assert.equal(customPumps.equipmentCost, withoutPumps.equipmentCost + 3_000);
  assert.equal(customPumps.investment, withoutPumps.investment + 3_000);
  assert.equal(calculateEstimate({ ...withPumps, detergentPumpQuantity: 0 }).detergentPumpCost, 0);
  assert.equal(calculateEstimate({ ...inputs, detergentPumpQuantity: 5 }).investment, withoutPumps.investment);
});

test("washer-capable models use their retail sheet prices before optional pumps", () => {
  const basePrices = {
    "sc-16-w": 17_000, "sc-28-w": 24_000,
    "sc-12-swd": 23_500, "sc-16-swd": 25_500, "sc-28-swd": 31_500,
    "sc-15-c": 32_500, "sc-22-c": 36_500, "sc-28-c": 38_500,
    "el-14-w": 25_500, "el-28-w": 36_500, "el-15-c": 54_500, "el-25-c": 63_500,
  };

  for (const [id, basePrice] of Object.entries(basePrices)) {
    const inputs = { ...DEFAULT_INPUTS, brand: "hybrid", quantities: { [id]: 1 } };
    assert.equal(calculateEstimate(inputs).equipmentCost, basePrice, id);
    assert.equal(calculateEstimate({ ...inputs, includeDetergentPumps: true }).equipmentCost, basePrice + 1_800, id);
  }
});
