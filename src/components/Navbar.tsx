import React, { useState, useEffect } from 'react';
import { Menu, X, ChevronLeft } from 'lucide-react';

interface NavbarProps {
  onOpenConsultation: () => void;
  onOpenCalculator: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenConsultation, onOpenCalculator }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'الرئيسية', href: '#hero' },
    { name: 'خدماتنا', href: '#services' },
    { name: 'تأسيس الشركات', href: '#company-formation' },
    { name: 'لماذا نحن؟', href: '#why-us' },
    { name: 'من نحن', href: '#about' },
    { name: 'الأسئلة الشائعة', href: '#faq' },
    { name: 'تواصل معنا', href: '#contact' },
  ];

  return (
    <header className="sticky top-0 z-50 w-full transition-all duration-300">
      {/* Top Notification / Info Bar */}
      {/* <div className="bg-brand-dark text-slate-200 text-xs py-2 px-4 border-b border-brand-navy hidden md:block">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-6">
            <a href="tel:+201093865290" className="flex items-center gap-1.5 hover:text-white transition-colors">
              <Phone className="w-3.5 h-3.5 text-accent-red" />
              <span dir="ltr">+201093865290</span>
            </a>
            <a href="mailto:financialsoluation1919@gmail.com" className="flex items-center gap-1.5 hover:text-white transition-colors">
              <Mail className="w-3.5 h-3.5 text-accent-red" />
              <span>financialsoluation1919@gmail.com</span>
            </a>
            <div className="flex items-center gap-1.5 text-slate-400">
              <Clock className="w-3.5 h-3.5" />
              <span>الأحد - الخميس: 9:00 ص - 6:00 م</span>
            </div>
          </div>
          <div className="flex items-center gap-4 text-xs">
            <span className="inline-flex items-center gap-1 text-emerald-400">
              <ShieldCheck className="w-4 h-4" />
              مكتب محاسبة ومراجعة قانونية معتمد
            </span>
            <button
              onClick={onOpenCalculator}
              className="bg-brand-primary/80 hover:bg-brand-primary text-white px-2.5 py-0.5 rounded text-xs transition"
            >
              حاسبة الضريبة الذكية
            </button>
          </div>
        </div>
      </div> */}

      {/* Main Navbar */}
      <nav
        className={`w-full transition-all duration-300 ${
          isScrolled
            ? 'bg-white/95 backdrop-blur-md shadow-md py-2.5'
            : 'bg-white shadow-sm py-3.5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center">
            {/* Logo and Brand Name */}
            <a href="#hero" className="flex items-center gap-3 group">
              <div className="relative w-12 h-12 md:w-14 md:h-14 overflow-hidden rounded-xl border border-slate-200/80 shadow-sm bg-white p-1 flex items-center justify-center">
                <img
                  src="/logo.jpg"
                  alt="Financial Solutions Logo"
                  className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="flex flex-col">
                <div className="flex items-baseline gap-1">
                  <span className="font-semibold text-lg md:text-xl text-brand-blue">
                    SOLUTIONS
                  </span>
                  <span className="font-extrabold text-lg md:text-xl text-brand-dark tracking-tight">
                    FINANCIAL
                  </span>
                </div>
                <span className="text-[11px] text-slate-500 font-light">
                  مكتب الحلول المالية للمحاسبة والمراجعة والضرائب
                </span>
              </div>
            </a>

            {/* Desktop Navigation Links */}
            <div className="hidden lg:flex items-center gap-1 xl:gap-2">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="px-3 py-2 text-sm font-semibold text-slate-700 hover:text-brand-primary hover:bg-brand-sky/60 rounded-lg transition-colors"
                >
                  {link.name}
                </a>
              ))}
            </div>

            {/* CTA Button Desktop */}
            <div className="hidden sm:flex items-center gap-3">
              <button
                onClick={onOpenCalculator}
                className="hidden xl:inline-flex items-center text-xs font-semibold text-brand-primary border border-brand-primary/30 px-3 py-2 rounded-lg hover:bg-brand-sky transition"
              >
                حاسبة الضرائب
              </button>
              <button
                onClick={onOpenConsultation}
                className="relative inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-bold text-white bg-gradient-to-r from-accent-red to-accent-hover hover:shadow-lg hover:shadow-accent-red/25 rounded-xl transition-all duration-300 active:scale-95"
              >
                <span>استشارة مجانية</span>
                <ChevronLeft className="w-4 h-4" />
              </button>
            </div>

            {/* Mobile Menu Button */}
            <div className="flex items-center gap-2 lg:hidden">
              {/* <button
                type="button"
                onClick={onOpenConsultation}
                className="sm:hidden text-xs font-bold text-white bg-gradient-to-r from-accent-red to-accent-hover px-3 py-2 rounded-lg shadow-sm active:scale-95 transition"
              >
                احجز استشارة
              </button> */}
              <button
                type="button"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="p-2 rounded-lg text-slate-700 hover:text-brand-primary hover:bg-slate-100 transition"
                aria-label="القائمة الرئيسية"
              >
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Dropdown Menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-white border-t border-slate-100 px-4 pt-3 pb-6 shadow-xl animate-fadeIn">
            <div className="flex flex-col space-y-1">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="px-4 py-2.5 rounded-lg text-sm font-bold text-slate-700 hover:bg-brand-sky hover:text-brand-primary transition"
                >
                  {link.name}
                </a>
              ))}
              <div className="pt-3 border-t border-slate-100 flex flex-col gap-2">
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onOpenCalculator();
                  }}
                  className="w-full py-2.5 text-center text-sm font-bold text-brand-primary border border-brand-primary/30 rounded-xl hover:bg-brand-sky transition"
                >
                  حاسبة الضرائب والقيمة المضافة
                </button>
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onOpenConsultation();
                  }}
                  className="w-full py-3 text-center text-sm font-bold text-white bg-gradient-to-r from-accent-red to-accent-hover rounded-xl shadow-md transition"
                >
                  احجز استشارة مجانية
                </button>
              </div>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
};
