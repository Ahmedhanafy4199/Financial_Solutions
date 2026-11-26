import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ServicesSection } from './components/ServicesSection';
import { CompanyFormationGuide } from './components/CompanyFormationGuide';
import { WhyChooseUs } from './components/WhyChooseUs';
import { ProcessSection } from './components/ProcessSection';
import { AboutSection } from './components/AboutSection';
import { TestimonialsFAQ } from './components/TestimonialsFAQ';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { TaxVATCalculator } from './components/TaxVATCalculator';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';

export const App: React.FC = () => {
  const [isCalculatorOpen, setIsCalculatorOpen] = useState(false);
  const [consultationService, setConsultationService] = useState<string>('الخدمات المالية والمحاسبية');

  const scrollToContact = (serviceName?: string) => {
    if (serviceName) {
      setConsultationService(serviceName);
    }
    setTimeout(() => {
      const targetElem =
        document.getElementById('consultation-form') ||
        document.getElementById('contact');
      if (targetElem) {
        targetElem.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 50);
  };

  const handleOpenCalculator = () => {
    setIsCalculatorOpen(true);
  };

  const handleCloseCalculator = () => {
    setIsCalculatorOpen(false);
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-800">
      {/* Navbar with Sticky behavior & Brand Colors */}
      <Navbar
        onOpenConsultation={() => scrollToContact()}
        onOpenCalculator={handleOpenCalculator}
      />

      {/* Main Content Area */}
      <main className="flex-grow">
        {/* Hero Section */}
        <Hero
          onOpenConsultation={() => scrollToContact()}
          onOpenCalculator={handleOpenCalculator}
        />

        {/* 5 Core Accounting, Auditing, Tax, Formation & Advisory Services */}
        <ServicesSection
          onSelectServiceForConsultation={(serviceTitle) => scrollToContact(serviceTitle)}
        />

        {/* Interactive Company Formation & Legal Amendments Guide */}
        <CompanyFormationGuide
          onSelectFormation={(companyType) => scrollToContact(`تأسيس: ${companyType}`)}
        />

        {/* Why Choose Us & Accounting With The Right Hands */}
        <WhyChooseUs />

        {/* 4-Step Process Section */}
        <ProcessSection />

        {/* About Section */}
        <AboutSection />

        {/* Testimonials & Interactive FAQs */}
        <TestimonialsFAQ
          onOpenConsultation={() => scrollToContact()}
        />

        {/* Contact Us & Booking Form */}
        <ContactSection
          initialService={consultationService}
        />
      </main>

      {/* Footer */}
      <Footer />

      {/* Interactive Value Added Tax & Corporate Profit Calculator Modal */}
      <TaxVATCalculator
        isOpen={isCalculatorOpen}
        onClose={handleCloseCalculator}
        onBookTaxConsultation={() => {
          handleCloseCalculator();
          scrollToContact('الضرائب والإقرارات الضريبية');
        }}
      />

      {/* Floating WhatsApp Action Pill */}
      <FloatingWhatsApp />
    </div>
  );
};

export default App;
