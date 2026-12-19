
import React, { useState, useEffect } from 'react';
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  Send,
  MessageSquare,
  ShieldCheck,
  CheckCircle,
  ExternalLink,
  Navigation,
} from 'lucide-react';
import { SocialLinks } from './SocialLinks';
import { OFFICE_LOCATION } from '../data/servicesData';

interface ContactSectionProps {
  initialService?: string;
}

export const ContactSection: React.FC<ContactSectionProps> = ({
  initialService,
}) => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    company: '',
    service: initialService || 'الخدمات المالية والمحاسبية',
    notes: '',
  });

  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const WHATSAPP_NUMBER = '201093865290';

  useEffect(() => {
    if (initialService) {
      setFormData((prev) => ({
        ...prev,
        service: initialService,
      }));
    }
  }, [initialService]);

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >
  ) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!formData.name.trim() || !formData.phone.trim()) {
      return;
    }

    setLoading(true);

    const message = `
*طلب استشارة جديد*
*Financial Solutions*

━━━━━━━━━━━━━━

*بيانات العميل:*

الاسم: ${formData.name}
رقم الهاتف: ${formData.phone}
البريد الإلكتروني: ${formData.email || 'غير محدد'}
الشركة / المشروع: ${formData.company || 'غير محدد'}

━━━━━━━━━━━━━━

*الخدمة المطلوبة:*
${formData.service}

*تفاصيل إضافية:*
${formData.notes || 'لا توجد تفاصيل إضافية'}

━━━━━━━━━━━━━━
تم إرسال الطلب من الموقع الإلكتروني.
    `.trim();

    const whatsappURL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
      message
    )}`;

    const whatsappWindow = window.open(
      whatsappURL,
      '_blank'
    );

    setLoading(false);

    if (whatsappWindow) {
      setSubmitted(true);
    } else {
      // Fallback if the browser blocks the popup
      window.location.href = whatsappURL;
    }
  };

  const resetForm = () => {
    setSubmitted(false);

    setFormData({
      name: '',
      phone: '',
      email: '',
      company: '',
      service: initialService || 'الخدمات المالية والمحاسبية',
      notes: '',
    });
  };

  return (
    <section
      id="contact"
      className="py-20 md:py-28 bg-white relative scroll-mt-20"
      dir="rtl"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-red-100 text-accent-red text-xs font-bold mb-3">
            <MessageSquare className="w-3.5 h-3.5" />
            <span>طلب استشارة أو التواصل المباشر</span>
          </div>

          <h2 className="text-3xl sm:text-4xl font-black text-brand-dark mb-4">
            ابدأ رحلة النجاح المالي مع مستشارينا اليوم
          </h2>

          <p className="text-slate-600 text-base sm:text-lg">
            املأ النموذج أدناه لتحديد موعد جلسة استشارية مجانية،
            أو تواصل معنا مباشرة عبر الهاتف أو الواتساب.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">

          {/* Contact Information */}
          <div className="lg:col-span-5 order-2 lg:order-1">
            <div className="p-6 sm:p-8 rounded-3xl bg-slate-50 border border-slate-200/80 shadow-soft">

              <h3 className="text-xl font-bold text-brand-dark mb-6">
                بيانات التواصل المباشر
              </h3>

              <div className="space-y-6">

                {/* Phone */}
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-brand-sky flex items-center justify-center shrink-0">
                    <Phone className="w-5 h-5 text-accent-red" />
                  </div>

                  <div>
                    <h4 className="text-xs font-bold text-slate-500 mb-1">
                      الهاتف المباشر / خدمة العملاء
                    </h4>

                    <a
                      href="tel:+201093865290"
                      dir="ltr"
                      className="block text-base font-bold text-brand-dark hover:text-brand-primary"
                    >
                      +201093865290
                    </a>

                    <a
                      href="tel:+201555125199"
                      dir="ltr"
                      className="block text-base font-bold text-brand-dark hover:text-brand-primary mt-1"
                    >
                      +201555125199
                    </a>

                    <p className="text-[11px] text-slate-400 mt-1">
                      متاح طوال ساعات العمل الرسمية
                    </p>
                  </div>
                </div>

                {/* WhatsApp */}
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
                    <MessageSquare className="w-5 h-5" />
                  </div>

                  <div>
                    <h4 className="text-xs font-bold text-slate-500 mb-1">
                      محادثة واتساب فورية
                    </h4>

                    <a
                      href={`https://wa.me/${WHATSAPP_NUMBER}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm font-bold text-emerald-700 hover:underline"
                    >
                      تواصل معنا على واتساب مباشرة
                    </a>

                    <p className="text-[11px] text-slate-400 mt-1">
                      رد سريع خلال دقائق
                    </p>
                  </div>
                </div>

                {/* Email */}
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-brand-sky flex items-center justify-center shrink-0">
                    <Mail className="w-5 h-5 text-accent-red" />
                  </div>

                  <div>
                    <h4 className="text-xs font-bold text-slate-500 mb-1">
                      البريد الإلكتروني المعتمد
                    </h4>

                    <a
                      href="mailto:financialsoluation1919@gmail.com"
                      dir="ltr"
                      className="block text-sm font-bold text-brand-dark hover:text-brand-primary"
                    >
                      financialsoluation1919@gmail.com
                    </a>

                    <p className="text-[11px] text-slate-400 mt-1">
                      نرد على كافة المراسلات خلال 24 ساعة
                    </p>
                  </div>
                </div>

                {/* Working Hours */}
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-brand-sky flex items-center justify-center shrink-0">
                    <Clock className="w-5 h-5 text-brand-primary" />
                  </div>

                  <div>
                    <h4 className="text-xs font-bold text-slate-500 mb-1">
                      مواعيد وساعات العمل
                    </h4>

                    <p className="text-sm font-bold text-slate-700">
                      الأحد - الخميس: 9:00 ص - 6:00 م
                    </p>

                    <p className="text-[11px] text-slate-400 mt-1">
                      الجمعة والسبت: عطلة أسبوعية
                    </p>
                  </div>
                </div>

                {/* Location */}
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-brand-sky flex items-center justify-center shrink-0">
                    <MapPin className="w-5 h-5 text-accent-red" />
                  </div>

                  <div className="min-w-0 flex-1">
                    <h4 className="text-xs font-bold text-slate-500 mb-1">
                      مقر المكتب الرئيسي
                    </h4>

                    <p className="text-sm font-bold text-slate-700 leading-relaxed">
                      {OFFICE_LOCATION.address}
                    </p>

                    <div className="flex flex-wrap items-center gap-2 mt-2.5">
                      <a
                        href={OFFICE_LOCATION.googleMapsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white border border-slate-200 text-xs font-bold text-brand-primary hover:bg-brand-sky hover:border-brand-primary/30 transition-colors whitespace-nowrap"
                      >
                        <ExternalLink className="w-3.5 h-3.5 shrink-0" />
                        <span>خرائط جوجل</span>
                      </a>
                      <a
                        href={OFFICE_LOCATION.directionsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-red-50 border border-red-100 text-xs font-bold text-accent-red hover:bg-accent-red hover:text-white transition-colors whitespace-nowrap"
                      >
                        <Navigation className="w-3.5 h-3.5 shrink-0" />
                        <span>الاتجاهات</span>
                      </a>
                    </div>
                  </div>
                </div>

              </div>

              <div className="mt-8 pt-6 border-t border-slate-200/80">
                <h4 className="text-xs font-bold text-slate-500 mb-3">
                  تابعنا على منصات التواصل الاجتماعي
                </h4>
                <SocialLinks variant="light" showLabels />
              </div>

              <div className="mt-6 pt-6 border-t border-slate-200/80 flex items-center gap-2.5 text-xs text-slate-600 font-semibold">
                <ShieldCheck className="w-5 h-5 text-emerald-600 shrink-0" />
                <span>
                  جميع البيانات والمستندات المرسلة مشمولة بسرية مهنية تامة.
                </span>
              </div>
            </div>
          </div>

          {/* Consultation Form */}
          <div
            id="consultation-form"
            className="lg:col-span-7 order-1 lg:order-2 scroll-mt-24"
          >
            <div className="bg-white rounded-3xl p-6 sm:p-10 border border-slate-200 shadow-card">

              {submitted ? (
                <div className="text-center py-12 space-y-5">

                  <div className="w-20 h-20 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto">
                    <CheckCircle className="w-10 h-10" />
                  </div>

                  <h3 className="text-2xl font-black text-brand-dark">
                    تم تجهيز طلب الاستشارة بنجاح!
                  </h3>

                  <p className="text-slate-600 max-w-md mx-auto text-sm leading-relaxed">
                    تم فتح واتساب برسالة تحتوي على بياناتك.
                    يرجى الضغط على زر الإرسال داخل واتساب
                    لإرسال طلبك إلى فريق Financial Solutions.
                  </p>

                  <div className="flex flex-col sm:flex-row justify-center gap-3 pt-3">

                    <button
                      type="button"
                      onClick={resetForm}
                      className="px-6 py-3 bg-brand-primary text-white text-sm font-bold rounded-xl hover:bg-brand-dark transition"
                    >
                      إرسال طلب آخر
                    </button>

                    <a
                      href={`https://wa.me/${WHATSAPP_NUMBER}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-6 py-3 border border-slate-200 text-brand-dark text-sm font-bold rounded-xl hover:bg-slate-50 transition inline-flex items-center justify-center gap-2"
                    >
                      فتح واتساب
                      <ExternalLink className="w-4 h-4" />
                    </a>

                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">

                  <div className="border-b border-slate-100 pb-4 mb-4">
                    <h3 className="text-xl font-bold text-brand-dark">
                      حجز موعد استشارة مالية أو ضريبية مجانية
                    </h3>

                    <p className="text-xs text-slate-500 mt-2">
                      يرجى ملء النموذج بدقة ليتسنى لمستشارنا تحضير المعلومات الأنسب لنشاطك.
                    </p>
                  </div>

                  {/* Name & Phone */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-2">
                        الاسم بالكامل *
                      </label>

                      <input
                        type="text"
                        name="name"
                        required
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="مثال: أحمد محمد"
                        className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-brand-primary focus:bg-white transition"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-2">
                        رقم الهاتف / الواتساب *
                      </label>

                      <input
                        type="tel"
                        name="phone"
                        required
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder="مثال: 01000000000"
                        dir="ltr"
                        className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm text-right focus:outline-none focus:border-brand-primary focus:bg-white transition"
                      />
                    </div>

                  </div>

                  {/* Email & Company */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-2">
                        البريد الإلكتروني
                      </label>

                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="name@company.com"
                        dir="ltr"
                        className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm text-right focus:outline-none focus:border-brand-primary focus:bg-white transition"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-2">
                        اسم الشركة أو المشروع (إن وجد)
                      </label>

                      <input
                        type="text"
                        name="company"
                        value={formData.company}
                        onChange={handleChange}
                        placeholder="اسم المؤسسة أو نشاط الشركة"
                        className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-brand-primary focus:bg-white transition"
                      />
                    </div>

                  </div>

                  {/* Service */}
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-2">
                      الخدمة المطلوبة *
                    </label>

                    <select
                      name="service"
                      required
                      value={formData.service}
                      onChange={handleChange}
                      className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm font-semibold text-slate-800 focus:outline-none focus:border-brand-primary focus:bg-white transition"
                    >
                      <option value="الخدمات المالية والمحاسبية">
                        الخدمات المالية والمحاسبية (مسك دفاتر، قوائم مالية)
                      </option>

                      <option value="مراجعة وتدقيق الحسابات">
                        مراجعة وتدقيق الحسابات القانونية
                      </option>

                      <option value="الضرائب والإقرارات الضريبية">
                        الضرائب، الإقرارات، والفحص الضريبي
                      </option>

                      <option value="تأسيس وتعديل الشركات">
                        تأسيس وتعديل الشركات واستخراج التراخيص
                      </option>

                      <option value="الاستشارات المالية والإدارية">
                        الاستشارات المالية ودراسات الجدوى
                      </option>

                      <option value="باقة خدمات شاملة ومخصصة">
                        باقة خدمات محاسبية وضريبية متكاملة
                      </option>
                    </select>
                  </div>

                  {/* Notes */}
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-2">
                      تفاصيل إضافية أو استفسارك المحدد
                    </label>

                    <textarea
                      name="notes"
                      rows={4}
                      value={formData.notes}
                      onChange={handleChange}
                      placeholder="صف بإيجاز ما تحتاجه..."
                      className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-brand-primary focus:bg-white transition resize-none"
                    />
                  </div>

                  {/* Submit */}
                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full py-4 px-6 bg-gradient-to-r from-accent-red to-accent-hover hover:from-accent-darkRed hover:to-accent-red text-white font-bold rounded-xl shadow-lg shadow-accent-red/25 hover:shadow-xl transition-all duration-300 flex items-center justify-center gap-2 active:scale-[0.98] disabled:opacity-70"
                  >
                    {loading ? (
                      <span className="inline-block w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    ) : (
                      <>
                        <Send className="w-5 h-5" />
                        <span>تأكيد طلب الاستشارة المجانية</span>
                      </>
                    )}
                  </button>

                </form>
              )}

            </div>
          </div>

        </div>

        {/* Office Location Map */}
        <div
          id="office-location"
          className="mt-8 sm:mt-12 rounded-2xl sm:rounded-3xl bg-slate-50 border border-slate-200/80 shadow-soft overflow-hidden scroll-mt-24"
        >
          <div className="p-4 sm:p-6 flex flex-col md:flex-row md:items-center md:justify-between gap-4 border-b border-slate-200/80 bg-white">
            <div className="flex items-start gap-3 sm:gap-3.5 min-w-0">
              <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl sm:rounded-2xl bg-brand-sky flex items-center justify-center shrink-0">
                <MapPin className="w-5 h-5 text-accent-red" />
              </div>
              <div className="min-w-0 flex-1">
                <h3 className="text-base sm:text-lg font-bold text-brand-dark leading-snug">
                  موقع المكتب على الخريطة
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 mt-1 leading-relaxed">
                  {OFFICE_LOCATION.address}
                </p>
                {/* <p
                  dir="ltr"
                  className="text-[11px] font-semibold text-slate-400 mt-1 text-right"
                >
                  {OFFICE_LOCATION.latitude}, {OFFICE_LOCATION.longitude}
                </p> */}
              </div>
            </div>

            <div className="grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-2 sm:gap-2.5 w-full md:w-auto shrink-0">
              <a
                href={OFFICE_LOCATION.directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-2.5 rounded-xl bg-brand-primary hover:bg-brand-dark text-white text-xs sm:text-sm font-bold shadow-sm transition-colors whitespace-nowrap"
              >
                <Navigation className="w-4 h-4 shrink-0" />
                <span className="sm:hidden">الاتجاهات</span>
                <span className="hidden sm:inline">الحصول على الاتجاهات</span>
              </a>
              <a
                href={OFFICE_LOCATION.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-2.5 rounded-xl bg-white border border-slate-200 hover:bg-slate-50 text-brand-dark text-xs sm:text-sm font-bold transition-colors whitespace-nowrap"
              >
                <span className="sm:hidden">خرائط جوجل</span>
                <span className="hidden sm:inline">فتح في خرائط جوجل</span>
                <ExternalLink className="w-4 h-4 shrink-0" />
              </a>
            </div>
          </div>

          <div className="relative w-full h-[260px] sm:h-[340px] lg:h-[400px] bg-slate-100">
            <iframe
              title="موقع مكتب Financial Solutions على الخريطة"
              src={OFFICE_LOCATION.embedUrl}
              className="block w-full h-full border-0"
              loading="lazy"
              allowFullScreen
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </div>
    </section>
  );
};
