import React, { useState } from 'react';
import { COMPANY_TYPES_DATA } from '../data/servicesData';
import { Building2, Clock, Users, Coins, ShieldAlert, CheckCircle2, RefreshCw, ArrowLeft, FileText } from 'lucide-react';

interface CompanyFormationGuideProps {
  onSelectFormation: (companyType: string) => void;
}

export const CompanyFormationGuide: React.FC<CompanyFormationGuideProps> = ({ onSelectFormation }) => {
  const [selectedType, setSelectedType] = useState(COMPANY_TYPES_DATA[0].id);

  const currentType = COMPANY_TYPES_DATA.find((t) => t.id === selectedType) || COMPANY_TYPES_DATA[0];

  const amendmentsList = [
    { title: 'دخول وخروج شركاء ونقل الحصص', desc: 'صياغة ملاحق التعديل وتوثيق عقود بيع الحصص واعتمادها من الجهات المعنية.' },
    { title: 'زيادة أو تخفيض رأس المال', desc: 'إعداد قرارات الجمعيات العمومية وشهادات الإيداع البنكية وتعديل السجل التجاري.' },
    { title: 'إضافة أو تعديل الأنشطة التجارية', desc: 'توسيع نطاق أعمال الشركة وإضافة غايات تجارية جديدة والحصول على الموافقات الخاصة.' },
    { title: 'تغيير المقر القانوني وتراخيص الفروع', desc: 'توثيق عقود المقرات الجديدة واستخراج السجلات التجارية الخاصة بالفروع الإضافية.' },
    { title: 'تحويل الكيان القانوني للشركة', desc: 'تحويل المنشآت الفردية وشركات الأشخاص إلى شركات ذات مسؤولية محدودة أو مساهمة.' },
    { title: 'التصفية وشطب السجل التجاري', desc: 'تعيين مصفٍ قانوني وإنهاء الالتزامات الضريبية والعمالية وإغلاق الملفات رسمياً.' },
  ];

  return (
    <section id="company-formation" className="py-20 bg-slate-50 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-red-100 text-accent-red text-xs font-bold mb-3">
            <Building2 className="w-3.5 h-3.5" />
            <span>تأسيس وتعديل الشركات والكيانات القانونية</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-brand-dark mb-4">
            دليلك القانوني الشامل لتأسيس وتعديل شركتك
          </h2>
          <p className="text-slate-600 text-base sm:text-lg">
            نساعدك على اختيار الشكل القانوني الأمثل لحماية استثماراتك ومسؤوليتك الشخصية، وننهي كافة الإجراءات الحكومية في زمن قياسي.
          </p>
        </div>

        {/* Company Types Tabs */}
        <div className="flex flex-wrap justify-center gap-3 mb-10">
          {COMPANY_TYPES_DATA.map((t) => (
            <button
              key={t.id}
              onClick={() => setSelectedType(t.id)}
              className={`px-5 py-3 rounded-2xl text-xs sm:text-sm font-bold transition-all duration-200 flex items-center gap-2 ${
                selectedType === t.id
                  ? 'bg-brand-primary text-white shadow-lg shadow-brand-primary/25 scale-102'
                  : 'bg-white text-slate-700 hover:bg-slate-100 border border-slate-200'
              }`}
            >
              <Building2 className="w-4 h-4 text-accent-red" />
              <span>{t.name}</span>
            </button>
          ))}
        </div>

        {/* Main Details Card for Selected Type */}
        <div className="bg-white rounded-3xl p-6 sm:p-10 border border-slate-200 shadow-soft mb-16">
          <div className="flex flex-col lg:flex-row justify-between lg:items-center gap-6 pb-6 border-b border-slate-100 mb-8">
            <div>
              <span className="text-xs font-bold text-accent-red uppercase tracking-wider">الكيان القانوني</span>
              <h3 className="text-2xl sm:text-3xl font-black text-brand-dark mt-1">
                {currentType.name}
              </h3>
              <p className="text-slate-500 text-sm mt-1">
                الأنسب لـ: <span className="text-slate-800 font-semibold">{currentType.bestFor}</span>
              </p>
            </div>
            <div>
              <button
                onClick={() => onSelectFormation(currentType.name)}
                className="inline-flex items-center gap-2 bg-gradient-to-r from-accent-red to-accent-hover text-white px-6 py-3 rounded-xl font-bold shadow-md hover:shadow-lg transition text-sm"
              >
                <span>ابدأ تأسيس {currentType.name}</span>
                <ArrowLeft className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Quick Metrics Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            
            <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100">
              <div className="flex items-center gap-2 text-slate-500 text-xs font-bold mb-1">
                <Users className="w-4 h-4 text-brand-primary" />
                <span>الحد الأدنى للشركاء</span>
              </div>
              <div className="text-sm font-bold text-brand-dark">
                {currentType.minPartners}
              </div>
            </div>

            <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100">
              <div className="flex items-center gap-2 text-slate-500 text-xs font-bold mb-1">
                <Coins className="w-4 h-4 text-emerald-600" />
                <span>رأس المال المطلوب</span>
              </div>
              <div className="text-sm font-bold text-brand-dark">
                {currentType.minCapital}
              </div>
            </div>

            <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100">
              <div className="flex items-center gap-2 text-slate-500 text-xs font-bold mb-1">
                <ShieldAlert className="w-4 h-4 text-accent-red" />
                <span>المسؤولية القانونية</span>
              </div>
              <div className="text-sm font-bold text-brand-dark">
                {currentType.liability}
              </div>
            </div>

            <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100">
              <div className="flex items-center gap-2 text-slate-500 text-xs font-bold mb-1">
                <Clock className="w-4 h-4 text-sky-600" />
                <span>المدة المتوقعة للإنجاز</span>
              </div>
              <div className="text-sm font-bold text-brand-dark">
                {currentType.timeframe}
              </div>
            </div>

          </div>

          {/* Requirements Checklist */}
          <div>
            <h4 className="text-base font-bold text-slate-800 mb-4 flex items-center gap-2">
              <FileText className="w-5 h-5 text-brand-primary" />
              <span>المستندات والمتطلبات الأساسية للبدء:</span>
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {currentType.requirements.map((req, idx) => (
                <div key={idx} className="flex items-start gap-2.5 p-3 rounded-xl bg-brand-sky/40 border border-brand-sky/80 text-xs sm:text-sm text-slate-700">
                  <CheckCircle2 className="w-4 h-4 text-accent-red flex-shrink-0 mt-0.5" />
                  <span>{req}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Corporate Amendments Section (تعديل الشركات) */}
        <div className="mt-12 bg-white rounded-3xl p-6 sm:p-10 border border-slate-200 shadow-soft">
          <div className="max-w-2xl mb-8">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-sky text-brand-primary text-xs font-bold mb-2">
              <RefreshCw className="w-3.5 h-3.5 text-accent-red" />
              <span>خدمات تعديل وهيكلة الشركات القائمة</span>
            </div>
            <h3 className="text-2xl font-black text-brand-dark">
              هل لديك شركة قائمة وتحتاج إلى تعديل أو إعادة هيكلة؟
            </h3>
            <p className="text-slate-600 text-sm mt-1">
              نتولى صياغة وتوثيق كافة ملاحق التعديل وقرارات الجمعيات غير العادية واعتمادها رسمياً لدى الهيئات الحكومية.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {amendmentsList.map((item, idx) => (
              <div key={idx} className="p-5 rounded-2xl bg-slate-50 border border-slate-100 hover:border-brand-primary/30 hover:bg-brand-ice transition-all">
                <div className="w-8 h-8 rounded-lg bg-brand-primary text-white text-xs font-bold flex items-center justify-center mb-3">
                  0{idx + 1}
                </div>
                <h4 className="text-base font-bold text-brand-dark mb-2">{item.title}</h4>
                <p className="text-xs text-slate-600 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>

          <div className="mt-8 text-center">
            <button
              onClick={() => onSelectFormation('تعديل شركة قائمة')}
              className="px-6 py-3 bg-brand-primary hover:bg-brand-dark text-white rounded-xl text-sm font-bold shadow transition"
            >
              استشارة قانونية لتعديل شركتك القائمة
            </button>
          </div>
        </div>

      </div>
    </section>
  );
};
