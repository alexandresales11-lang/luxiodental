/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { LanguageProvider, useLanguage } from './context/LanguageContext';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { StatsBar } from './components/StatsBar';
import { ExperienceSection } from './components/ExperienceSection';
import { BeforeAfterSection } from './components/BeforeAfterSection';
import { SocialProofHub } from './components/SocialProofHub';
import { FinancingCalculator } from './components/FinancingCalculator';
import { SmileAssessmentTool } from './components/SmileAssessmentTool';
import { ClinicLocation } from './components/ClinicLocation';
import { Footer } from './components/Footer';
import { BookingModal } from './components/BookingModal';
import { CLINIC_INFO } from './data/clinicData';
import { MessageCircle, Sparkles } from 'lucide-react';

function MainApp() {
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const { t, language } = useLanguage();

  const handleOpenBooking = () => {
    setIsBookingOpen(true);
  };

  const handleCloseBooking = () => {
    setIsBookingOpen(false);
  };

  const handleOpenSmileTest = () => {
    const el = document.getElementById('evaluacion-sonrisa');
    el?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleDirectWhatsApp = () => {
    const text = encodeURIComponent(
      language === 'en'
        ? "Hello Luxio Dental Polanco! I would like to request info on Porcelain Veneers and appointment availability."
        : "¡Hola Luxio Dental Polanco! Me gustaría solicitar información sobre Carillas Dentales y disponibilidad de citas."
    );
    window.open(`https://wa.me/${CLINIC_INFO.whatsappClean}?text=${text}`, '_blank');
  };

  return (
    <div className="min-h-screen bg-[#FAF8F5] text-[#1C1917] flex flex-col font-sans selection:bg-[#EADBCE] selection:text-[#8C6D37]">
      
      {/* Top Navigation */}
      <Header 
        onOpenBooking={handleOpenBooking} 
        onOpenSmileTest={handleOpenSmileTest} 
      />

      {/* Main Content Sections */}
      <main className="flex-1">
        
        {/* 1. Hero Section */}
        <Hero 
          onOpenBooking={handleOpenBooking} 
          onOpenSmileTest={handleOpenSmileTest} 
        />

        {/* 2. Quick Credibility Ribbon */}
        <StatsBar />

        {/* 3. The Luxio Experience & Veneer Science */}
        <ExperienceSection 
          onOpenBooking={handleOpenBooking} 
        />

        {/* 4. Interactive Before & After Showcase */}
        <BeforeAfterSection 
          onOpenBooking={handleOpenBooking} 
        />

        {/* 5. Comprehensive Social Proof Hub (WhatsApp, IG Direct, Audio Testimonials, Student Results, Google Reviews) */}
        <SocialProofHub 
          onOpenBooking={handleOpenBooking} 
        />

        {/* 6. Interactive 12 MSI Financing Calculator (User Promo Artwork Integration) */}
        <FinancingCalculator 
          onOpenBooking={handleOpenBooking} 
        />

        {/* 7. Interactive Smile Assessment Tool (60s Quiz with WhatsApp Report) */}
        <SmileAssessmentTool 
          onOpenBooking={handleOpenBooking} 
        />

        {/* 8. Location in Presidente Masaryk Polanco & FAQ */}
        <ClinicLocation 
          onOpenBooking={handleOpenBooking} 
        />

      </main>

      {/* Luxury Footer */}
      <Footer 
        onOpenBooking={handleOpenBooking} 
      />

      {/* VIP Booking Modal */}
      <BookingModal 
        isOpen={isBookingOpen} 
        onClose={handleCloseBooking} 
      />

      {/* Floating WhatsApp Action Button */}
      <div className="fixed bottom-6 right-6 z-40 flex flex-col items-end gap-2">
        <button
          onClick={handleDirectWhatsApp}
          className="group flex items-center gap-2.5 bg-[#25D366] hover:bg-[#20bd5a] text-white px-4 py-3 rounded-full shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105"
          aria-label="Contactar por WhatsApp"
        >
          <MessageCircle className="w-5 h-5 fill-current" />
          <span className="text-xs font-bold tracking-wider hidden sm:inline uppercase">
            {t.footer.floatingWhatsapp}
          </span>
        </button>
      </div>

    </div>
  );
}

export default function App() {
  return (
    <LanguageProvider>
      <MainApp />
    </LanguageProvider>
  );
}
