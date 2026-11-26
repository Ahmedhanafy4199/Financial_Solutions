import React, { useState } from 'react';
import { Calculator, X, HelpCircle } from 'lucide-react';
import { calculateVAT, calculateProfitAndTax } from '../utils/taxCalculator';

interface TaxVATCalculatorProps {
  isOpen: boolean;
  onClose: () => void;
  onBookTaxConsultation: () => void;
}

export const TaxVATCalculator: React.FC<TaxVATCalculatorProps> = ({
  isOpen,
  onClose,
  onBookTaxConsultation,
}) => {
  const [calcMode, setCalcMode] = useState<'vat' | 'profit'>('vat');

  // VAT Calculator State
  const [amount, setAmount] = useState<number>(10000);
  const [vatRate, setVatRate] = useState<number>(14); // 14% default (standard in Egypt, or 15% in Saudi Arabia)
  const [isInclusive, setIsInclusive] = useState<boolean>(false);

  // Profit & Corporate Tax State
  const [revenue, setRevenue] = useState<number>(500000);
  const [expenses, setExpenses] = useState<number>(350000);
  const [corpTaxRate, setCorpTaxRate] = useState<number>(22.5); // 22.5% standard

  if (!isOpen) return null;

  // VAT calculations
  const { baseAmount, vatAmount, totalAmount } = calculateVAT(amount, vatRate, isInclusive);

  // Profit calculations
  const { grossProfit, estimatedTax, netProfitAfterTax, profitMargin } = calculateProfitAndTax(
    revenue,
    expenses,
    corpTaxRate
  );

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fadeIn">
      <div className="bg-white rounded-3xl max-w-xl w-full max-h-[92vh] overflow-y-auto p-6 sm:p-8 relative shadow-2xl">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 left-5 p-2 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-600 transition"
          aria-label="إغلاق"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header */}
        <div className="flex items-center gap-3 mb-6">
          <div className="w-12 h-12 rounded-2xl bg-brand-sky text-brand-primary flex items-center justify-center">
            <Calculator className="w-6 h-6 text-accent-red" />
          </div>
          <div>
            <h3 className="text-xl sm:text-2xl font-black text-brand-dark">
              الحاسبة المالية والضريبية الذكية
            </h3>
            <p className="text-xs text-slate-500">أداة تفاعلية سريعة لتقدير الضرائب وهوامش الربح</p>
          </div>
        </div>

        {/* Mode Switcher */}
        <div className="flex p-1 bg-slate-100 rounded-xl mb-6">
          <button
            onClick={() => setCalcMode('vat')}
            className={`flex-1 py-2 text-xs sm:text-sm font-bold rounded-lg transition-all ${
              calcMode === 'vat'
                ? 'bg-white text-brand-primary shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            ضريبة القيمة المضافة (VAT)
          </button>
          <button
            onClick={() => setCalcMode('profit')}
            className={`flex-1 py-2 text-xs sm:text-sm font-bold rounded-lg transition-all ${
              calcMode === 'profit'
                ? 'bg-white text-brand-primary shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            الأرباح الصافية وضريبة الدخل
          </button>
        </div>

        {/* VAT Section */}
        {calcMode === 'vat' && (
          <div className="space-y-5">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5">
                المبلغ المراد حسابه:
              </label>
              <div className="relative">
                <input
                  type="number"
                  min="0"
                  value={amount || ''}
                  onChange={(e) => setAmount(Number(e.target.value))}
                  className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 font-bold focus:outline-none focus:border-brand-primary focus:bg-white text-left"
                  dir="ltr"
                />
              </div>
            </div>

            {/* VAT Rate Selection */}
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5">
                نسبة ضريبة القيمة المضافة:
              </label>
              <div className="grid grid-cols-3 gap-2">
                {[14, 15, 5].map((rate) => (
                  <button
                    key={rate}
                    type="button"
                    onClick={() => setVatRate(rate)}
                    className={`py-2 rounded-xl text-xs font-bold border transition ${
                      vatRate === rate
                        ? 'bg-brand-primary text-white border-brand-primary'
                        : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                    }`}
                  >
                    {rate}% {rate === 14 ? '(مصر)' : rate === 15 ? '(السعودية)' : ''}
                  </button>
                ))}
              </div>
            </div>

            {/* Inclusion Toggle */}
            <div className="flex items-center justify-between p-3 rounded-xl bg-slate-50 border border-slate-200">
              <span className="text-xs font-bold text-slate-700">نوع المبلغ المدخل:</span>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setIsInclusive(false)}
                  className={`px-3 py-1.5 text-xs font-bold rounded-lg ${
                    !isInclusive ? 'bg-brand-primary text-white' : 'bg-slate-200 text-slate-700'
                  }`}
                >
                  قبل الضريبة
                </button>
                <button
                  type="button"
                  onClick={() => setIsInclusive(true)}
                  className={`px-3 py-1.5 text-xs font-bold rounded-lg ${
                    isInclusive ? 'bg-brand-primary text-white' : 'bg-slate-200 text-slate-700'
                  }`}
                >
                  شامل الضريبة
                </button>
              </div>
            </div>

            {/* Results Box */}
            <div className="p-5 rounded-2xl bg-gradient-to-br from-brand-sky/60 to-white border border-brand-sky space-y-3">
              <div className="flex justify-between items-center text-xs text-slate-600">
                <span>المبلغ الأساسي (قبل الضريبة):</span>
                <span className="font-bold text-slate-900 text-sm" dir="ltr">
                  {baseAmount.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                </span>
              </div>
              <div className="flex justify-between items-center text-xs text-slate-600">
                <span>مبلغ ضريبة القيمة المضافة ({vatRate}%):</span>
                <span className="font-bold text-accent-red text-sm" dir="ltr">
                  + {vatAmount.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                </span>
              </div>
              <div className="pt-2 border-t border-brand-sky flex justify-between items-center">
                <span className="text-sm font-bold text-brand-dark">المبلغ الإجمالي النهائي:</span>
                <span className="text-lg font-black text-brand-primary" dir="ltr">
                  {totalAmount.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                </span>
              </div>
            </div>
          </div>
        )}

        {/* Profit & Corporate Tax Section */}
        {calcMode === 'profit' && (
          <div className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                إجمالي الإيرادات السنوية/الشهرية:
              </label>
              <input
                type="number"
                min="0"
                value={revenue || ''}
                onChange={(e) => setRevenue(Number(e.target.value))}
                className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl font-bold text-slate-900 text-left"
                dir="ltr"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                إجمالي المصروفات والتكاليف:
              </label>
              <input
                type="number"
                min="0"
                value={expenses || ''}
                onChange={(e) => setExpenses(Number(e.target.value))}
                className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl font-bold text-slate-900 text-left"
                dir="ltr"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                نسبة ضريبة الدخل على أرباح الشركات (%):
              </label>
              <input
                type="number"
                step="0.5"
                min="0"
                max="50"
                value={corpTaxRate}
                onChange={(e) => setCorpTaxRate(Number(e.target.value))}
                className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl font-bold text-slate-900 text-left"
                dir="ltr"
              />
            </div>

            {/* Results Box */}
            <div className="p-5 rounded-2xl bg-gradient-to-br from-brand-sky/60 to-white border border-brand-sky space-y-2.5">
              <div className="flex justify-between items-center text-xs text-slate-600">
                <span>صافي الربح قبل الضريبة:</span>
                <span className="font-bold text-slate-900" dir="ltr">
                  {grossProfit.toLocaleString('en-US')}
                </span>
              </div>
              <div className="flex justify-between items-center text-xs text-slate-600">
                <span>الضريبة التقديرية المستحقة ({corpTaxRate}%):</span>
                <span className="font-bold text-accent-red" dir="ltr">
                  - {estimatedTax.toLocaleString('en-US')}
                </span>
              </div>
              <div className="flex justify-between items-center text-xs text-slate-600">
                <span>هامش الربح التشغيلي:</span>
                <span className="font-bold text-emerald-600" dir="ltr">
                  {profitMargin.toFixed(1)}%
                </span>
              </div>
              <div className="pt-2 border-t border-brand-sky flex justify-between items-center">
                <span className="text-sm font-bold text-brand-dark">صافي الربح بعد الضريبة:</span>
                <span className="text-lg font-black text-emerald-600" dir="ltr">
                  {netProfitAfterTax.toLocaleString('en-US')}
                </span>
              </div>
            </div>
          </div>
        )}

        {/* Note */}
        <div className="mt-4 p-3 rounded-xl bg-amber-50 border border-amber-200/60 text-[11px] text-amber-900 flex items-start gap-2">
          <HelpCircle className="w-4 h-4 text-amber-600 flex-shrink-0 mt-0.5" />
          <span>
            هذه النتائج تقديرية لمساعدتك في التخطيط. يتطلب التقدير الضريبي الدقيق فحص المستندات والمصروفات المعترف بها رسمياً من قبل مصلحة الضرائب.
          </span>
        </div>

        {/* Modal Actions */}
        <div className="mt-6 flex flex-col sm:flex-row gap-3">
          <button
            onClick={() => {
              onClose();
              onBookTaxConsultation();
            }}
            className="flex-1 py-3 px-6 bg-gradient-to-r from-accent-red to-accent-hover text-white text-xs sm:text-sm font-bold rounded-xl shadow-md transition"
          >
            طلب تخطيط ضريبي معتمد لشركتك
          </button>
          <button
            onClick={onClose}
            className="py-3 px-6 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs sm:text-sm font-bold rounded-xl transition"
          >
            إغلاق
          </button>
        </div>

      </div>
    </div>
  );
};
