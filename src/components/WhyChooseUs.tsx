import React from 'react';
import { ShieldCheck, Award, Zap, Lock, FileSpreadsheet, Headset } from 'lucide-react';

export const WhyChooseUs: React.FC = () => {
  const points = [
    {
      icon: <Award className="w-6 h-6 text-accent-red" />,
      title: 'خبرة مهنية واعتمادات قانونية',
      description: 'فريق عمل متمرس يضم محاسبين قانونيين ومستشارين ضرائب معتمدين ومحامين متخصصين في قانون الشركات والضرائب.'
    },
    {
      icon: <Lock className="w-6 h-6 text-brand-primary" />,
      title: 'سرية وأمان بنكي للبيانات',
      description: 'نلتزم بأعلى معايير حماية البيانات المالية ونوقع اتفاقيات عدم إفصاح رسمية ملزمة قبل استلام أي مستندات.'
    },
    {
      icon: <FileSpreadsheet className="w-6 h-6 text-emerald-600" />,
      title: 'تقارير مالية تفصيلية ومفهومة',
      description: 'نحول الأرقام المعقدة إلى لوحات بيانية وتقارير شهرية واضحة تمكنك من معرفة أرباحك وتدفقاتك النقدية فوراً.'
    },
    {
      icon: <Zap className="w-6 h-6 text-amber-500" />,
      title: 'سرعة الإنجاز دون تعطيل لأعمالك',
      description: 'ننجز تأسيس الشركات وتعديلها وإيداع الإقرارات الضريبية قبل المواعيد النهائية لتفادي أي غرامات أو تعطيل للنشاط.'
    },
    {
      icon: <ShieldCheck className="w-6 h-6 text-accent-red" />,
      title: 'حماية وتخطيط ضريبي وقائي',
      description: 'نستبق المشاكل ونقدم حلولاً ضريبية وقائية قانونية تخفض عبء الضرائب وتحميك أثناء جلسات الفحص والمأموريات.'
    },
    {
      icon: <Headset className="w-6 h-6 text-brand-blue" />,
      title: 'مستشار مالي مخصص لشركتك',
      description: 'لا نتركك في حيرة؛ يتوفر لك مسؤول حساب مباشر يمكنك التواصل معه في أي وقت للإجابة على تساؤلاتك واستشاراتك.'
    }
  ];

  return (
    <section id="why-us" className="py-20 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-sky text-brand-primary text-xs font-bold mb-3">
            <span>لماذا يختارنا الشركاء؟</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-brand-dark mb-4">
            المحاسبة بين أيدٍ أمينة مع Financial Solutions
          </h2>
          <p className="text-slate-600 text-base sm:text-lg">
            نحن لسنا مجرد مسجلي قيود، بل شركاء نجاح نستثمر خبراتنا لتمكين شركتك من النمو بثقة واستقرار مالي وقانوني.
          </p>
        </div>

        {/* 6 Grid Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {points.map((pt, idx) => (
            <div
              key={idx}
              className="p-7 rounded-3xl bg-slate-50 border border-slate-200/80 hover:border-brand-primary/40 hover:bg-brand-ice/50 hover:shadow-card transition-all duration-300"
            >
              <div className="w-12 h-12 rounded-2xl bg-white shadow-sm flex items-center justify-center mb-5 border border-slate-100">
                {pt.icon}
              </div>
              <h3 className="text-lg font-bold text-brand-dark mb-2.5">
                {pt.title}
              </h3>
              <p className="text-slate-600 text-sm leading-relaxed">
                {pt.description}
              </p>
            </div>
          ))}
        </div>

        {/* Quote Strip */}
        <div className="mt-14 p-6 sm:p-8 rounded-3xl bg-brand-sky/60 border border-brand-sky text-center max-w-4xl mx-auto">
          <p className="text-base sm:text-lg font-extrabold text-brand-dark italic mb-2">
            "الهدف ليس فقط حساب الأرقام، بل بناء مستقبل مالي مستقر يحمي تعبك واستثماراتك."
          </p>
          <span className="text-xs font-bold text-accent-red">فلسفة عمل مكتب Financial Solutions</span>
        </div>

      </div>
    </section>
  );
};
