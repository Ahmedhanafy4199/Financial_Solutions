import React from 'react';
import { MessageSquareText, ClipboardCheck, Cog, LineChart } from 'lucide-react';

export const ProcessSection: React.FC = () => {
  const steps = [
    {
      number: '01',
      icon: <MessageSquareText className="w-6 h-6 text-brand-primary" />,
      title: 'جلسة استشارية أولية',
      description: 'نستمع لطبيعة نشاطك وحجم أعمالك، ونحدد التحديات المحاسبية أو الضريبية والاحتياجات القانونية بدقة.'
    },
    {
      number: '02',
      icon: <ClipboardCheck className="w-6 h-6 text-accent-red" />,
      title: 'وضع الخطة والتسعير العادل',
      description: 'نقدم لك خطة عمل واضحة المعالم، وباقة خدمات مخصصة تناسب ميزانيتك دون أي تكاليف خفية.'
    },
    {
      number: '03',
      icon: <Cog className="w-6 h-6 text-brand-blue" />,
      title: 'التنفيذ والمتابعة المباشرة',
      description: 'يبدأ فريقنا المتخصص فوراً في مسك الحسابات، مراجعة السجلات، تجهيز التأسيس، أو إيداع الإقرارات الضريبية.'
    },
    {
      number: '04',
      icon: <LineChart className="w-6 h-6 text-emerald-600" />,
      title: 'تقارير دورية واجتماع مراجعة',
      description: 'نزودك بتقارير أداء مالية دورية واضحة، ونعقد اجتماعات استشارية دورية لضمان الاستقرار والتوسع المستمر.'
    }
  ];

  return (
    <section className="py-20 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-sky text-brand-primary text-xs font-bold mb-3">
            <span>منهجية العمل</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-brand-dark mb-4">
            كيف نعمل معك خطوة بخطوة؟
          </h2>
          <p className="text-slate-600 text-base sm:text-lg">
            خطوات منظمة وشفافة تضمن سلاسة العمل، وحماية أصولك، وتوفير وقتك لتركز في إدارة وتطوير شركتك.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 relative">
          {steps.map((step, idx) => (
            <div
              key={idx}
              className="relative p-6 rounded-3xl bg-slate-50 border border-slate-200/80 hover:border-brand-primary/40 hover:bg-white hover:shadow-card transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-5">
                  <div className="w-12 h-12 rounded-2xl bg-white shadow-sm flex items-center justify-center border border-slate-100">
                    {step.icon}
                  </div>
                  <span className="text-2xl font-black text-slate-300">
                    {step.number}
                  </span>
                </div>
                <h3 className="text-lg font-bold text-brand-dark mb-2.5">
                  {step.title}
                </h3>
                <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
                  {step.description}
                </p>
              </div>

              {/* Progress Indicator */}
              <div className="mt-6 pt-4 border-t border-slate-200/60 flex items-center gap-1.5 text-xs font-bold text-brand-primary">
                <span>المرحلة {idx + 1}</span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
