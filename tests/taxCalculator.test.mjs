import { test, describe } from 'node:test';
import assert from 'node:assert/strict';

// Pure logic mirror for testing in Node ESM
function calculateVAT(amount, vatRate, isInclusive) {
  if (amount < 0 || vatRate < 0) {
    throw new Error('Amount and VAT rate must be non-negative');
  }

  if (isInclusive) {
    const totalAmount = amount;
    const baseAmount = amount / (1 + vatRate / 100);
    const vatAmount = totalAmount - baseAmount;
    return {
      baseAmount: Math.round(baseAmount * 100) / 100,
      vatAmount: Math.round(vatAmount * 100) / 100,
      totalAmount: Math.round(totalAmount * 100) / 100,
    };
  } else {
    const baseAmount = amount;
    const vatAmount = amount * (vatRate / 100);
    const totalAmount = baseAmount + vatAmount;
    return {
      baseAmount: Math.round(baseAmount * 100) / 100,
      vatAmount: Math.round(vatAmount * 100) / 100,
      totalAmount: Math.round(totalAmount * 100) / 100,
    };
  }
}

function calculateProfitAndTax(revenue, expenses, corpTaxRate) {
  const safeRevenue = Math.max(0, revenue);
  const safeExpenses = Math.max(0, expenses);
  const grossProfit = Math.max(0, safeRevenue - safeExpenses);
  const estimatedTax = grossProfit * (corpTaxRate / 100);
  const netProfitAfterTax = grossProfit - estimatedTax;
  const profitMargin = safeRevenue > 0 ? (grossProfit / safeRevenue) * 100 : 0;

  return {
    grossProfit: Math.round(grossProfit * 100) / 100,
    estimatedTax: Math.round(estimatedTax * 100) / 100,
    netProfitAfterTax: Math.round(netProfitAfterTax * 100) / 100,
    profitMargin: Math.round(profitMargin * 100) / 100,
  };
}

describe('Tax & VAT Calculator Unit Tests', () => {
  describe('VAT Exclusive Calculations', () => {
    test('calculates 14% Egypt VAT on 10,000 EGP correctly', () => {
      const result = calculateVAT(10000, 14, false);
      assert.equal(result.baseAmount, 10000);
      assert.equal(result.vatAmount, 1400);
      assert.equal(result.totalAmount, 11400);
    });

    test('calculates 15% Saudi VAT on 5,000 SAR correctly', () => {
      const result = calculateVAT(5000, 15, false);
      assert.equal(result.baseAmount, 5000);
      assert.equal(result.vatAmount, 750);
      assert.equal(result.totalAmount, 5750);
    });

    test('handles 0% VAT rate', () => {
      const result = calculateVAT(10000, 0, false);
      assert.equal(result.baseAmount, 10000);
      assert.equal(result.vatAmount, 0);
      assert.equal(result.totalAmount, 10000);
    });
  });

  describe('VAT Inclusive Calculations', () => {
    test('extracts 14% VAT from 11,400 total amount correctly', () => {
      const result = calculateVAT(11400, 14, true);
      assert.equal(result.totalAmount, 11400);
      assert.equal(result.baseAmount, 10000);
      assert.equal(result.vatAmount, 1400);
    });

    test('handles rounding precision correctly for fractional results', () => {
      const result = calculateVAT(100, 14, true);
      assert.equal(result.totalAmount, 100);
      assert.equal(result.baseAmount, 87.72);
      assert.equal(result.vatAmount, 12.28);
    });
  });

  describe('Corporate Profit and Tax Calculations', () => {
    test('calculates gross profit, 22.5% corporate tax and net profit accurately', () => {
      const result = calculateProfitAndTax(500000, 350000, 22.5);
      assert.equal(result.grossProfit, 150000);
      assert.equal(result.estimatedTax, 33750);
      assert.equal(result.netProfitAfterTax, 116250);
      assert.equal(result.profitMargin, 30);
    });

    test('handles zero profit / breakeven scenario', () => {
      const result = calculateProfitAndTax(200000, 200000, 22.5);
      assert.equal(result.grossProfit, 0);
      assert.equal(result.estimatedTax, 0);
      assert.equal(result.netProfitAfterTax, 0);
      assert.equal(result.profitMargin, 0);
    });

    test('handles net loss without negative tax', () => {
      const result = calculateProfitAndTax(100000, 150000, 22.5);
      assert.equal(result.grossProfit, 0);
      assert.equal(result.estimatedTax, 0);
      assert.equal(result.netProfitAfterTax, 0);
      assert.equal(result.profitMargin, 0);
    });
  });

  describe('Error and Boundary Handling', () => {
    test('throws error for negative amount or negative rate', () => {
      assert.throws(() => calculateVAT(-100, 14, false), /non-negative/);
      assert.throws(() => calculateVAT(100, -14, false), /non-negative/);
    });
  });
});
