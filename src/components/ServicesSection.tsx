import React, { useState } from 'react';
import { SERVICES_DATA } from '../data/servicesData';
import { ServiceItem } from '../types';
import { 
  BookOpenCheck, 
  FileCheck2, 
  Receipt, 
  Building2, 
  TrendingUp, 
  ArrowLeft, 
  CheckCircle, 
  Sparkles, 
  X,
  PhoneCall
} from 'lucide-react';

interface ServicesSectionProps {
  onSelectServiceForConsultation: (serviceTitle: string) => void;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({ onSelectServiceForConsultation }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [activeModalService, setActiveModalService] = useState<ServiceItem | null>(null);

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'BookOpenCheck':
        return <BookOpenCheck className="w-7 h-7" />;
      case 'FileCheck2':
        return <FileCheck2 className="w-7 h-7" />;
      case 'Receipt':
      case 'ReceiptPercent':
        return <Receipt className="w-7 h-7" />;
      case 'Building2':
        return <Building2 className="w-7 h-7" />;
      case 'TrendingUp':
        return <TrendingUp className="w-7 h-7" />;
      default:
        return <BookOpenCheck className="w-7 h-7" />;
    }
  };

  const categories = [
    { id: 'all', label: 'جميع الخدمات' },
    { id: 'accounting', label: 'الخدمات المالية والمحاسبية' },
    { id: 'audit', label: 'مراجعة وتدقيق الحسابات' },
    { id: 'tax', label: 'الضرائب والفحص الضريبي' },
    { id: 'formation', label: 'تأسيس وتعديل الشركات' },
    { id: 'advisory', label: 'الاستشارات المالية' },
  ];

  const filteredServices = selectedCategory === 'all'
    ? SERVICES_DATA
    : SERVICES_DATA.filter(s => s.category === selectedCategory);

  return (
    <section id="services" className="py-20 md:py-28 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-sky text-brand-primary text-xs font-bold mb-3">
            <Sparkles className="w-3.5 h-3.5 text-accent-red" />
            <span>خدماتنا المهنية المعتمدة</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-brand-dark mb-4">
            حلول متكاملة تضمن لك الأمان المالي والنمو المستمر
          </h2>
          <p className="text-slate-600 text-base sm:text-lg">
            نغطي كافة الجوانب المحاسبية، الضريبية، القانونية، والاستشارية بخبرات رفيعة ومعايير احترافية صارمة تمنحك راحة البال.
          </p>
        </div>

        {/* Categories Tab Filter */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all duration-200 ${
                selectedCategory === cat.id
                  ? 'bg-brand-primary text-white shadow-md shadow-brand-primary/20 scale-105'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200/80 hover:text-brand-dark'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Services Responsive CSS Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredServices.map((service, idx) => (
            <div
              key={service.id}
              className="group relative bg-white rounded-3xl p-7 border border-slate-200/80 hover:border-brand-primary/40 shadow-soft hover:shadow-card transition-all duration-300 flex flex-col justify-between"
            >
              {/* Top Accent line */}
              <div className="absolute top-0 right-8 left-8 h-1 bg-gradient-to-r from-transparent via-brand-primary/30 to-transparent group-hover:via-accent-red transition-all" />

              <div>
                {/* Icon & Category */}
                <div className="flex items-center justify-between mb-6">
                  <div className="w-14 h-14 rounded-2xl bg-brand-sky text-brand-primary group-hover:bg-brand-primary group-hover:text-white flex items-center justify-center transition-colors shadow-sm">
                    {getIcon(service.iconName)}
                  </div>
                  <span className="text-xs font-bold text-slate-400 bg-slate-50 px-2.5 py-1 rounded-full border border-slate-100">
                    0{idx + 1}
                  </span>
                </div>

                {/* Title */}
                <h3 className="text-xl font-bold text-brand-dark mb-3 group-hover:text-brand-primary transition-colors">
                  {service.title}
                </h3>

                {/* Short Description */}
                <p className="text-slate-600 text-sm leading-relaxed mb-6">
                  {service.shortDesc}
                </p>

                {/* Top 3 Features preview */}
                <div className="space-y-2 mb-6 pt-4 border-t border-slate-100">
                  {service.features.slice(0, 3).map((feat, i) => (
                    <div key={i} className="flex items-start gap-2 text-xs text-slate-700">
                      <CheckCircle className="w-4 h-4 text-accent-red flex-shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="pt-4 border-t border-slate-100 flex items-center justify-between gap-2">
                <button
                  onClick={() => setActiveModalService(service)}
                  className="text-xs font-bold text-brand-primary hover:text-brand-dark flex items-center gap-1.5 transition-colors"
                >
                  <span>التفاصيل والمخرجات</span>
                  <ArrowLeft className="w-3.5 h-3.5" />
                </button>
                <button
                  onClick={() => onSelectServiceForConsultation(service.title)}
                  className="px-3 py-1.5 rounded-lg bg-brand-sky hover:bg-brand-primary hover:text-white text-brand-primary text-xs font-bold transition-all"
                >
                  طلب الخدمة
                </button>
              </div>

            </div>
          ))}
        </div>

        {/* Bottom Banner inside Services */}
        <div className="mt-16 bg-gradient-to-r from-brand-dark via-brand-navy to-brand-primary rounded-3xl p-8 sm:p-10 text-white relative overflow-hidden shadow-elevated">
          <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="text-right max-w-2xl">
              <span className="text-xs font-extrabold uppercase tracking-wider text-accent-light bg-accent-red/20 px-3 py-1 rounded-md inline-block mb-2">
                حلول مصممة خصيصاً لمؤسستك
              </span>
              <h3 className="text-2xl sm:text-3xl font-black mb-2">
                هل تحتاج إلى باقة مخصصة تجمع بين المحاسبة والضرائب والتأسيس؟
              </h3>
              <p className="text-slate-300 text-sm">
                نقدم خططاً مرنة وباقات شهرية وسنوية تتوافق تماماً مع ميزانية وحجم نشاطك التجاري.
              </p>
            </div>
            <div className="flex-shrink-0">
              <button
                onClick={() => onSelectServiceForConsultation('باقة خدمات مخصصة')}
                className="inline-flex items-center gap-2 bg-gradient-to-r from-accent-red to-accent-hover text-white px-7 py-3.5 rounded-xl font-bold shadow-lg hover:shadow-xl transition-all active:scale-95 text-sm"
              >
                <PhoneCall className="w-4 h-4" />
                <span>تواصل مع مستشار مالي الآن</span>
              </button>
            </div>
          </div>
        </div>

      </div>

      {/* Service Details Modal */}
      {activeModalService && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fadeIn">
          <div className="bg-white rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto p-6 sm:p-8 relative shadow-2xl">
            {/* Close Button */}
            <button
              onClick={() => setActiveModalService(null)}
              className="absolute top-5 left-5 p-2 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-600 transition"
              aria-label="إغلاق"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Modal Header */}
            <div className="flex items-center gap-4 mb-6 pt-2">
              <div className="w-14 h-14 rounded-2xl bg-brand-sky text-brand-primary flex items-center justify-center">
                {getIcon(activeModalService.iconName)}
              </div>
              <div>
                <span className="text-xs font-bold text-accent-red">Financial Solutions</span>
                <h3 className="text-2xl font-black text-brand-dark">
                  {activeModalService.title}
                </h3>
              </div>
            </div>

            {/* Full Description */}
            <div className="mb-6">
              <h4 className="text-sm font-bold text-slate-800 mb-2">نظرة عامة على الخدمة:</h4>
              <p className="text-slate-600 text-sm leading-relaxed bg-slate-50 p-4 rounded-2xl border border-slate-100">
                {activeModalService.fullDesc}
              </p>
            </div>

            {/* Features list */}
            <div className="mb-6">
              <h4 className="text-sm font-bold text-slate-800 mb-3">ما نقدمه ضمن هذه الخدمة بالتفصيل:</h4>
              <div className="space-y-2.5">
                {activeModalService.features.map((feat, i) => (
                  <div key={i} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700">
                    <CheckCircle className="w-4 h-4 text-emerald-600 flex-shrink-0 mt-0.5" />
                    <span>{feat}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Benefits */}
            <div className="mb-8">
              <h4 className="text-sm font-bold text-slate-800 mb-3">القيمة المضافة لشركتك:</h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {activeModalService.benefits.map((b, i) => (
                  <div key={i} className="p-3 rounded-xl bg-brand-sky/60 border border-brand-sky text-xs font-semibold text-brand-dark">
                    💡 {b}
                  </div>
                ))}
              </div>
            </div>

            {/* Modal Bottom CTA */}
            <div className="flex flex-col sm:flex-row items-center gap-3 pt-4 border-t border-slate-100">
              <button
                onClick={() => {
                  const serviceName = activeModalService.title;
                  setActiveModalService(null);
                  onSelectServiceForConsultation(serviceName);
                }}
                className="w-full sm:w-auto flex-1 py-3 px-6 bg-accent-red hover:bg-accent-hover text-white font-bold rounded-xl text-center shadow-md transition"
              >
                طلب استشارة حول {activeModalService.title}
              </button>
              <button
                onClick={() => setActiveModalService(null)}
                className="w-full sm:w-auto py-3 px-6 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold rounded-xl text-center transition"
              >
                إغلاق
              </button>
            </div>

          </div>
        </div>
      )}

    </section>
  );
};
