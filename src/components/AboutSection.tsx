import React from 'react';
import { Target, Compass, HeartHandshake, CheckCircle2, TrendingUp, Users } from 'lucide-react';

export const AboutSection: React.FC = () => {
  return (
    <section id="about" className="py-20 bg-slate-50 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Right Column: Visual and Image / Logo */}
          <div className="lg:col-span-5">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              
              <div className="rounded-3xl bg-white p-8 border border-slate-200 shadow-card">
                <div className="w-24 h-24 mx-auto mb-6 p-2 rounded-2xl bg-slate-50 border border-slate-200 shadow-sm flex items-center justify-center">
                  <img src="/logo.jpg" alt="Financial Solutions" className="w-full h-full object-contain" />
                </div>

                <div className="text-center mb-6">
                  <h3 className="text-2xl font-black text-brand-dark">Financial Solutions</h3>
                  <p className="text-xs font-bold text-accent-red mt-1">Accounting with the right hands</p>
                  <p className="text-slate-500 text-xs mt-2">شريكك الاستشاري في عالم المال والأعمال</p>
                </div>

                <div className="space-y-3 pt-4 border-t border-slate-100">
                  {/* <div className="flex items-center gap-3 p-3 rounded-xl bg-brand-sky/50 text-xs font-bold text-brand-dark">
                    <TrendingUp className="w-4 h-4 text-accent-red flex-shrink-0" />
                    <span>مساعدة أكثر من 450 شركة على النمو السليم</span>
                  </div> */}
                  <div className="flex items-center gap-3 p-3 rounded-xl bg-brand-sky/50 text-xs font-bold text-brand-dark">
                    <Users className="w-4 h-4 text-brand-primary flex-shrink-0" />
                    <span>فريق متكامل من المحاسبين والمستشارين القانونيين</span>
                  </div>
                </div>
              </div>

            </div>
          </div>

          {/* Left Column: Story & Vision */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-sky text-brand-primary text-xs font-bold">
              <span>من نحن</span>
            </div>

            <h2 className="text-3xl sm:text-4xl font-black text-brand-dark leading-tight">
              نبني جسور الثقة المالية لتمكين الشركات من الريادة والنمو
            </h2>

            <p className="text-slate-600 text-base leading-relaxed">
              تأسس مكتب <strong className="text-brand-dark font-bold">Financial Solutions</strong> ليكون المرجع والوجهة الأولى للشركات والمستثمرين ورواد الأعمال الباحثين عن خدمات مالية ومحاسبية وضريبية وقانونية تتسم بأعلى درجات الدقة والنزاهة المهنية.
            </p>

            <p className="text-slate-600 text-base leading-relaxed">
              انطلاقاً من شعارنا <strong className="text-accent-red font-bold">"Accounting with the right hands"</strong>، نؤمن بأن الحسابات السليمة ليست مجرد أرقام تُسجل في دفاتر، بل هي البوصلة الحقيقية التي توجه قراراتك الاستثمارية، وتحمي كيانك القانوني من أي مخاطر أو مفاجآت ضريبية.
            </p>

            {/* Core Values Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4">
              <div className="p-4 rounded-2xl bg-white border border-slate-200 shadow-sm">
                <Target className="w-6 h-6 text-accent-red mb-2" />
                <h4 className="text-sm font-bold text-brand-dark mb-1">رسالتنا</h4>
                <p className="text-xs text-slate-500 leading-relaxed">
                  تقديم خدمات مالية وضريبية مبتكرة تمنح العميل راحة البال والقدرة على التركيز في تطوير نشاطه.
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-white border border-slate-200 shadow-sm">
                <Compass className="w-6 h-6 text-brand-primary mb-2" />
                <h4 className="text-sm font-bold text-brand-dark mb-1">رؤيتنا</h4>
                <p className="text-xs text-slate-500 leading-relaxed">
                  أن نكون بيت الخبرة والملاذ الاستشاري الأكثر موثوقية وتميزاً للشركات في المنطقة.
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-white border border-slate-200 shadow-sm">
                <HeartHandshake className="w-6 h-6 text-emerald-600 mb-2" />
                <h4 className="text-sm font-bold text-brand-dark mb-1">قيمنا</h4>
                <p className="text-xs text-slate-500 leading-relaxed">
                  الأمانة المطلقة، السرية التامة، الشفافية، والالتزام بأعلى معايير الجودة الدولية.
                </p>
              </div>
            </div>

            {/* Quick check points */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-2">
              {/* <div className="flex items-center gap-2 text-xs font-bold text-slate-700">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                <span>عضوية النقابات المهنية وهيئات المحاسبة المعتمدة</span>
              </div> */}
              <div className="flex items-center gap-2 text-xs font-bold text-slate-700">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                <span>مواكبة أحدث القوانين الضريبية والأنظمة الإلكترونية</span>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
