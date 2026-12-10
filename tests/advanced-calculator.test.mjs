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
