import React, { useState } from 'react';
import { FAQ_DATA } from '../data/servicesData';
import { ChevronDown, HelpCircle } from 'lucide-react';

interface TestimonialsFAQProps {
  onOpenConsultation: () => void;
}

export const TestimonialsFAQ: React.FC<TestimonialsFAQProps> = ({ onOpenConsultation }) => {
  const [openFAQIndex, setOpenFAQIndex] = useState<number | null>(0);
  const [activeFAQFilter, setActiveFAQFilter] = useState<string>('all');

  const toggleFAQ = (index: number) => {
    setOpenFAQIndex(openFAQIndex === index ? null : index);
  };

  const filteredFAQs = activeFAQFilter === 'all'
    ? FAQ_DATA
    : FAQ_DATA.filter(f => f.category === activeFAQFilter);

  return (
    <section id="faq" className="py-20 bg-slate-50 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
       

        {/* FAQ Section */}
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-sky text-brand-primary text-xs font-bold mb-3">
              <HelpCircle className="w-3.5 h-3.5 text-accent-red" />
              <span>الأسئلة الشائعة</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-black text-brand-dark mb-4">
              إجابات على أكثر الأسئلة تكراراً
            </h2>
            <p className="text-slate-600 text-base">
              كل ما تحتاج لمعرفته حول خدماتنا، الضرائب، المحاسبة وإجراءات تأسيس الشركات.
            </p>
          </div>

          {/* Filter buttons */}
          <div className="flex flex-wrap justify-center gap-2 mb-8">
            <button
              onClick={() => setActiveFAQFilter('all')}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition ${
                activeFAQFilter === 'all'
                  ? 'bg-brand-primary text-white'
                  : 'bg-white text-slate-600 border border-slate-200'
              }`}
            >
              الكل
            </button>
            <button
              onClick={() => setActiveFAQFilter('accounting')}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition ${
                activeFAQFilter === 'accounting'
                  ? 'bg-brand-primary text-white'
                  : 'bg-white text-slate-600 border border-slate-200'
              }`}
            >
              المحاسبة والتقارير
            </button>
            <button
              onClick={() => setActiveFAQFilter('tax')}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition ${
                activeFAQFilter === 'tax'
                  ? 'bg-brand-primary text-white'
                  : 'bg-white text-slate-600 border border-slate-200'
              }`}
            >
              الضرائب والفحص
            </button>
            <button
              onClick={() => setActiveFAQFilter('formation')}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition ${
                activeFAQFilter === 'formation'
                  ? 'bg-brand-primary text-white'
                  : 'bg-white text-slate-600 border border-slate-200'
              }`}
            >
              تأسيس الشركات
            </button>
          </div>

          {/* Accordion list */}
          <div className="space-y-3">
            {filteredFAQs.map((faq, idx) => {
              const isOpen = openFAQIndex === idx;
              return (
                <div
                  key={idx}
                  className="bg-white rounded-2xl border border-slate-200/90 overflow-hidden shadow-sm transition-all"
                >
                  <button
                    type="button"
                    onClick={() => toggleFAQ(idx)}
                    className="w-full p-5 text-right flex items-center justify-between gap-4 font-bold text-slate-800 hover:text-brand-primary transition-colors"
                  >
                    <span className="text-sm sm:text-base">{faq.question}</span>
                    <ChevronDown
                      className={`w-5 h-5 text-slate-400 flex-shrink-0 transition-transform duration-300 ${
                        isOpen ? 'rotate-180 text-brand-primary' : ''
                      }`}
                    />
                  </button>

                  {isOpen && (
                    <div className="px-5 pb-5 text-slate-600 text-xs sm:text-sm leading-relaxed border-t border-slate-100 pt-3 bg-slate-50/50">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Did not find answer CTA */}
          <div className="mt-10 p-6 rounded-2xl bg-white border border-slate-200 text-center flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="text-right">
              <h4 className="text-sm font-bold text-brand-dark">هل لديك استفسار محدد لم تجد إجابته هنا؟</h4>
              <p className="text-xs text-slate-500">مستشارونا جاهزون لمساعدتك والإجابة على أي تساؤل محاسبي أو قانوني.</p>
            </div>
            <button
              onClick={onOpenConsultation}
              className="px-5 py-2.5 bg-brand-primary hover:bg-brand-dark text-white text-xs font-bold rounded-xl transition flex-shrink-0"
            >
              تحدث مع مستشار الآن
            </button>
          </div>

        </div>

      </div>
    </section>
  );
};
