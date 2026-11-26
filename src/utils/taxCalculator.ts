export interface VatCalculationResult {
  baseAmount: number;
  vatAmount: number;
  totalAmount: number;
}

export function calculateVAT(amount: number, vatRate: number, isInclusive: boolean): VatCalculationResult {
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

export interface ProfitTaxCalculationResult {
  grossProfit: number;
  estimatedTax: number;
  netProfitAfterTax: number;
  profitMargin: number;
}

export function calculateProfitAndTax(
  revenue: number,
  expenses: number,
  corpTaxRate: number
): ProfitTaxCalculationResult {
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
