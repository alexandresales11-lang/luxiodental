import React, { useState, useEffect } from 'react';
import { CLINIC_INFO } from '../data/clinicData';
import { useLanguage } from '../context/LanguageContext';
import { LanguageToggle } from './LanguageToggle';
import { Calendar, MessageCircle, Instagram, MapPin, Menu, X, Sparkles, Phone } from 'lucide-react';

interface HeaderProps {
  onOpenBooking: () => void;
  onOpenSmileTest: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onOpenBooking, onOpenSmileTest }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { t, language } = useLanguage();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleWhatsAppDirect = () => {
    const text = encodeURIComponent(
      language === 'en'
        ? "Hello Luxio Dental! I would like to request info and book a consultation for Porcelain Veneers at your clinic in Presidente Masaryk, Polanco."
        : "¡Hola Luxio Dental! Me gustaría solicitar información y agendar una valoración para Carillas Dentales en su clínica de Presidente Masaryk, Polanco."
    );
    window.open(`https://wa.me/${CLINIC_INFO.whatsappClean}?text=${text}`, '_blank');
  };

  return (
    <header 
      id="main-header" 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled 
          ? 'bg-[#FAF8F5]/95 backdrop-blur-md shadow-sm border-b border-[#EAE3D9] py-2.5' 
          : 'bg-[#FAF8F5]/90 backdrop-blur-sm border-b border-[#EFE8E0] py-3.5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-2">
          
          {/* Logo & Brand */}
          <a href="#" className="flex items-center gap-2.5 group shrink-0">
            <img 
              src={CLINIC_INFO.logoUrl} 
              alt="Luxio Dental Logo" 
              className="h-9 sm:h-11 w-auto object-contain transition-transform duration-300 group-hover:scale-105"
            />
            <div className="hidden sm:block">
              <span className="block text-[10px] sm:text-[11px] uppercase tracking-[0.35em] text-[#C29B38] font-medium transition-colors group-hover:text-[#8C6D37]">
                Aesthetic Experience
              </span>
            </div>
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hidden xl:flex items-center gap-6 text-[12px] tracking-wider uppercase font-medium text-[#44403C]">
            <a href="#carillas" className="hover:text-[#8C6D37] transition-colors py-1">
              {t.nav.veneers}
            </a>
            <a href="#resultados" className="hover:text-[#8C6D37] transition-colors py-1">
              {t.nav.beforeAfter}
            </a>
            <a href="#testimonios" className="hover:text-[#8C6D37] transition-colors py-1">
              {t.nav.socialProof}
            </a>
            <a href="#calculadora-msi" className="hover:text-[#8C6D37] transition-colors py-1 text-[#8C6D37] font-semibold flex items-center gap-1">
              <Sparkles className="w-3.5 h-3.5 text-[#B89355]" />
              {t.nav.msi}
            </a>
            <a href="#experiencia" className="hover:text-[#8C6D37] transition-colors py-1">
              {t.nav.experience}
            </a>
            <a href="#ubicacion" className="hover:text-[#8C6D37] transition-colors py-1">
              {t.nav.location}
            </a>
          </nav>

          {/* Action CTAs + Language Selector */}
          <div className="hidden sm:flex items-center gap-2.5 shrink-0">
            
            {/* Language Switcher (Mexico 🇲🇽 ES | USA 🇺🇸 EN) */}
            <LanguageToggle size="sm" />

            {/* Instagram link */}
            <a 
              href={CLINIC_INFO.instagramUrl} 
              target="_blank" 
              rel="noreferrer"
              className="p-2 text-[#57534E] hover:text-[#8C6D37] transition-colors rounded-full hover:bg-[#F2ECE4]"
              title="Instagram @luxiodental"
            >
              <Instagram className="w-4 h-4" />
            </a>

            {/* Direct WhatsApp Call */}
            <button
              onClick={handleWhatsAppDirect}
              className="hidden lg:flex items-center gap-1.5 px-3 py-1.5 text-[11px] font-medium text-[#1C1917] bg-[#F5EFEB] border border-[#E5D3B3] hover:bg-[#ECE3DA] transition-all rounded-md"
            >
              <MessageCircle className="w-3.5 h-3.5 text-[#25D366]" />
              <span>{t.nav.whatsappVip}</span>
            </button>

            {/* Primary Appointment CTA */}
            <button
              id="header-booking-btn"
              onClick={onOpenBooking}
              className="flex items-center gap-1.5 px-3.5 py-1.5 text-[11px] uppercase tracking-wider font-semibold text-white bg-[#1C1917] hover:bg-[#8C6D37] transition-colors duration-300 rounded-md shadow-xs"
            >
              <Calendar className="w-3.5 h-3.5 text-[#E5D3B3]" />
              <span>{t.nav.bookAppointment}</span>
            </button>
          </div>

          {/* Mobile Actions: Language Selector + WhatsApp + Menu Trigger */}
          <div className="flex items-center gap-1.5 sm:hidden">
            <LanguageToggle size="sm" />

            <button
              onClick={handleWhatsAppDirect}
              className="p-1.5 text-[#25D366] bg-[#F5EFEB] border border-[#E5D3B3] rounded-md"
              aria-label="WhatsApp"
            >
              <MessageCircle className="w-4 h-4" />
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-1.5 text-[#1C1917] bg-[#F5EFEB] rounded-md"
              aria-label="Menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="sm:hidden bg-[#FAF8F5] border-b border-[#EAE3D9] px-6 py-5 shadow-lg animate-in fade-in duration-200">
          
          {/* Mobile Language Selector inside drawer */}
          <div className="mb-4 pb-3 border-b border-[#F0EAE1] flex items-center justify-between">
            <span className="text-xs uppercase tracking-wider font-semibold text-[#8C6D37]">
              {language === 'es' ? 'Idioma / Language' : 'Language / Idioma'}:
            </span>
            <LanguageToggle size="sm" />
          </div>

          <div className="flex flex-col gap-3.5 text-[13px] uppercase tracking-wider font-medium text-[#44403C]">
            <a 
              href="#carillas" 
              onClick={() => setMobileMenuOpen(false)}
              className="py-1 border-b border-[#F0EAE1]"
            >
              {t.nav.veneers}
            </a>
            <a 
              href="#resultados" 
              onClick={() => setMobileMenuOpen(false)}
              className="py-1 border-b border-[#F0EAE1]"
            >
              {t.nav.beforeAfter}
            </a>
            <a 
              href="#testimonios" 
              onClick={() => setMobileMenuOpen(false)}
              className="py-1 border-b border-[#F0EAE1]"
            >
              {t.nav.socialProof}
            </a>
            <a 
              href="#calculadora-msi" 
              onClick={() => setMobileMenuOpen(false)}
              className="py-1 border-b border-[#F0EAE1] text-[#8C6D37] font-semibold"
            >
              {t.nav.msi}
            </a>
            <a 
              href="#experiencia" 
              onClick={() => setMobileMenuOpen(false)}
              className="py-1 border-b border-[#F0EAE1]"
            >
              {t.nav.experience}
            </a>
            <a 
              href="#ubicacion" 
              onClick={() => setMobileMenuOpen(false)}
              className="py-1 border-b border-[#F0EAE1]"
            >
              {t.nav.location}
            </a>

            <div className="pt-2 flex flex-col gap-2.5">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenSmileTest();
                }}
                className="w-full py-2.5 text-center text-[12px] font-semibold uppercase tracking-wider text-[#8C6D37] bg-[#F5EFEB] border border-[#E5D3B3] rounded-md"
              >
                {t.nav.simulateSmile}
              </button>
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenBooking();
                }}
                className="w-full py-2.5 text-center text-[12px] font-semibold uppercase tracking-wider text-white bg-[#1C1917] hover:bg-[#8C6D37] rounded-md"
              >
                {t.nav.bookVipConsultation}
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
