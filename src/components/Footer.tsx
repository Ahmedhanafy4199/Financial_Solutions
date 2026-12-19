import React from 'react';
import { Phone, Mail, MapPin, ChevronUp, ShieldCheck } from 'lucide-react';
import { SocialLinks } from './SocialLinks';
import { OFFICE_LOCATION } from '../data/servicesData';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-brand-dark text-slate-300 pt-16 pb-8 border-t border-brand-navy">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-slate-800">
          
          {/* Brand Col */}
          <div className="lg:col-span-4 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-white rounded-xl p-1 flex items-center justify-center">
                <img src="/logo.jpg" alt="Financial Solutions" className="w-full h-full object-contain" />
              </div>
              <div>
                <span className="text-xl font-black text-white">FINANCIAL <span className="text-brand-light">SOLUTIONS</span></span>
                <p className="text-[11px] text-accent-light font-bold">Accounting with the right hands</p>
              </div>
            </div>
            
            <p className="text-slate-400 text-xs sm:text-sm leading-relaxed">
              مكتب محاسبة معتمد واستشارات مالية وضريبية وقانونية. نضع خبراتنا بين يديك لضمان الاستقرار المالي والامتثال الكامل والنمو الآمن لأعمالك.
            </p>

            <div className="flex items-center gap-2 text-xs text-emerald-400 font-semibold pt-2">
              <ShieldCheck className="w-4 h-4" />
              <span>مكتب مسجل ومعتمد بموجب القوانين واللوائح المنظمة</span>
            </div>

            <div className="pt-2">
              <p className="text-xs font-bold text-slate-300 mb-2.5">تابعنا على منصات التواصل:</p>
              <SocialLinks variant="dark" />
            </div>
          </div>

          {/* Quick Services */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-white text-sm font-bold border-r-2 border-accent-red pr-2">
              خدماتنا الرئيسية
            </h4>
            <ul className="space-y-2 text-xs sm:text-sm text-slate-400">
              <li>
                <a href="#services" className="hover:text-white transition-colors">الخدمات المالية والمحاسبية ومسك الدفاتر</a>
              </li>
              <li>
                <a href="#services" className="hover:text-white transition-colors">مراجعة وتدقيق الحسابات المستقلة</a>
              </li>
              <li>
                <a href="#services" className="hover:text-white transition-colors">الضرائب، الإقرارات، والفحص الضريبي</a>
              </li>
              <li>
                <a href="#company-formation" className="hover:text-white transition-colors">تأسيس وتعديل كافة أشكال الشركات</a>
              </li>
              <li>
                <a href="#services" className="hover:text-white transition-colors">دراسات الجدوى والاستشارات المالية</a>
              </li>
            </ul>
          </div>

          {/* Legal Structures */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="text-white text-sm font-bold border-r-2 border-accent-red pr-2">
              تأسيس الشركات
            </h4>
            <ul className="space-y-2 text-xs sm:text-sm text-slate-400">
              <li>
                <a href="#company-formation" className="hover:text-white transition-colors">شركات ذات مسؤولية محدودة</a>
              </li>
              <li>
                <a href="#company-formation" className="hover:text-white transition-colors">شركة الشخص الواحد</a>
              </li>
              <li>
                <a href="#company-formation" className="hover:text-white transition-colors">شركات المساهمة (JSC)</a>
              </li>
              <li>
                <a href="#company-formation" className="hover:text-white transition-colors">منشآت فردية وشركات أشخاص</a>
              </li>
              <li>
                <a href="#company-formation" className="hover:text-white transition-colors">تعديل عقود الشركاء ورأس المال</a>
              </li>
            </ul>
          </div>

          {/* Direct Contact */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-white text-sm font-bold border-r-2 border-accent-red pr-2">
              اتصل بنا
            </h4>
            <div className="space-y-2.5 text-xs text-slate-400">
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-accent-red flex-shrink-0" />
                <span dir="ltr">+201093865290</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-accent-red flex-shrink-0" />
                <span dir="ltr">+201555125199</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-accent-red flex-shrink-0" />
                <span>financialsoluation1919@gmail.com</span>
              </div>
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-accent-red flex-shrink-0 mt-0.5" />
                <a
                  href={OFFICE_LOCATION.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors leading-relaxed"
                >
                  6 شارع التحرير – بجوار مترو البحوث – الدقي – الجيزة
                </a>
              </div>
            </div>
            
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <div>
            جميع الحقوق محفوظة &copy; {new Date().getFullYear()} لمكتب <span className="text-white font-bold">Financial Solutions</span>.
          </div>
          <button
            onClick={scrollToTop}
            className="flex items-center gap-1.5 text-slate-400 hover:text-white transition-colors"
          >
            <span>العودة للأعلى</span>
            <ChevronUp className="w-4 h-4" />
          </button>
        </div>

      </div>
    </footer>
  );
};
