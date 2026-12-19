import React from 'react';
import { ArrowLeft, TrendingUp } from 'lucide-react';

interface HeroProps {
  onOpenConsultation: () => void;
  onOpenCalculator: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenConsultation, onOpenCalculator }) => {
  // const stats = [
  //   { value: '+450', label: 'شركة ومؤسسة نخدمها', color: 'text-brand-primary' },
  //   { value: '+250', label: 'شركة تم تأسيسها وهيكلتها', color: 'text-accent-red' },
  //   { value: '99.8%', label: 'نسبة قبول الفحوصات الضريبية', color: 'text-brand-dark' },
  //   { value: '100%', label: 'سرية وأمان المعاملات المالية', color: 'text-emerald-600' },
  // ];

  return (
    <section id="hero" className="relative overflow-hidden pt-12 pb-20 md:pt-20 md:pb-28 gradient-hero pattern-grid min-h-[calc(100vh-80px)] flex flex-col justify-center">
      {/* Decorative Blur Orbs */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[42rem] h-[42rem] bg-brand-light/10 rounded-full blur-3xl pointer-events-none -z-10" />
      <div className="absolute top-12 right-12 w-80 h-80 bg-brand-primary/5 rounded-full blur-3xl pointer-events-none -z-10" />
      <div className="absolute bottom-12 left-12 w-80 h-80 bg-accent-red/5 rounded-full blur-3xl pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        
        {/* Hero Main Content (Centered & Filling Width Organically) */}
        <div className="max-w-5xl mx-auto text-center space-y-7 sm:space-y-8">
          
          {/* Tag Badge */}
          <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-brand-sky/90 border border-brand-primary/20 text-brand-primary text-xs sm:text-sm font-bold shadow-sm backdrop-blur-sm">
            <span className="w-2.5 h-2.5 rounded-full bg-accent-red animate-pulse" />
            <span>المحاسبة بين أيدٍ أمينة — Accounting with the right hands</span>
          </div>

          {/* Main Title */}
          <h1 className="text-3xl sm:text-5xl md:text-6xl lg:text-[3.75rem] font-black text-brand-dark leading-[1.25] tracking-tight">
            نحمي أموالك، وندير حساباتك،{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-primary via-brand-blue to-accent-red block sm:inline mt-2 sm:mt-0">
              ونقود شركتك نحو نمو مالي آمن
            </span>
          </h1>

          {/* Description */}
          <p className="text-base sm:text-xl text-slate-600 font-medium leading-relaxed max-w-3xl mx-auto">
            مكتب <strong className="text-brand-dark font-bold">Financial Solutions</strong> يقدم منظومة مهنية متكاملة في الخدمات المالية والمحاسبية، مراجعة الحسابات القانونية، حلول الضرائب والفاتورة الإلكترونية، وتأسيس وتعديل كافة أشكال الشركات والاستشارات الإدارية.
          </p>

          {/* Action Buttons */}
          <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
            <button
              onClick={onOpenConsultation}
              className="inline-flex items-center justify-center gap-2.5 px-8 py-4 text-base font-bold text-white bg-gradient-to-r from-accent-red to-accent-darkRed hover:from-accent-hover hover:to-accent-red shadow-lg shadow-accent-red/25 hover:shadow-xl rounded-2xl transition-all duration-300 active:scale-95 group"
            >
              <span>احجز استشارة مجانية الآن</span>
              <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
            </button>

            <a
              href="#services"
              className="inline-flex items-center justify-center gap-2 px-7 py-4 text-base font-bold text-brand-dark bg-white border border-slate-200 hover:border-brand-primary/40 hover:bg-slate-50 shadow-sm rounded-2xl transition-all"
            >
              <span>استكشف الخدمات</span>
            </a>

            <button
              onClick={onOpenCalculator}
              className="inline-flex items-center justify-center gap-2.5 px-6 py-4 text-base font-bold text-brand-primary bg-brand-sky hover:bg-brand-sky/80 border border-brand-primary/10 rounded-2xl transition-all"
            >
              <TrendingUp className="w-5 h-5 text-accent-red" />
              <span>حاسبة الضرائب التفاعلية</span>
            </button>
          </div>

          

        </div>

        {/* Bottom Key Numbers Grid */}
        {/* <div className="mt-14 sm:mt-18 pt-10 border-t border-slate-200/60 max-w-6xl mx-auto">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6 text-center">
            {stats.map((st, idx) => (
              <div
                key={idx}
                className="bg-white/80 backdrop-blur-sm p-6 rounded-2xl border border-slate-100 shadow-soft hover:shadow-card hover:-translate-y-1 transition-all duration-300"
              >
                <div className={`text-3xl md:text-4xl font-black ${st.color} mb-1`}>
                  {st.value}
                </div>
                <div className="text-xs md:text-sm font-bold text-slate-600">
                  {st.label}
                </div>
              </div>
            ))}
          </div>
        </div> */}

      </div>
    </section>
  );
};
