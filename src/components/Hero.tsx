import React from 'react';
import { CLINIC_INFO } from '../data/clinicData';
import { useLanguage } from '../context/LanguageContext';
import { Sparkles, Shield, Star, ArrowRight, CheckCircle2, MessageCircle, MapPin } from 'lucide-react';

interface HeroProps {
  onOpenBooking: () => void;
  onOpenSmileTest: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenBooking, onOpenSmileTest }) => {
  const { t, language } = useLanguage();

  const handleWhatsAppVIP = () => {
    const msg = encodeURIComponent(
      language === 'en'
        ? "Hello Luxio Dental, I would like to request a VIP consultation for Porcelain Veneers at your Masaryk, Polanco clinic."
        : "Hola Luxio Dental, deseo solicitar una Valoración VIP para Carillas de Porcelana en su clínica de Masaryk, Polanco."
    );
    window.open(`https://wa.me/${CLINIC_INFO.whatsappClean}?text=${msg}`, '_blank');
  };

  return (
    <section id="hero-section" className="relative pt-28 pb-16 md:pt-36 md:pb-24 overflow-hidden bg-gradient-to-b from-[#FAF8F5] via-[#F6F0E9] to-[#FAF8F5]">
      
      {/* Subtle luxury geometric background rings */}
      <div className="absolute inset-0 pointer-events-none opacity-40">
        <div className="absolute top-12 left-1/2 -translate-x-1/2 w-[800px] h-[800px] rounded-full border border-[#EADBCE]/60"></div>
        <div className="absolute top-28 left-1/2 -translate-x-1/2 w-[600px] h-[600px] rounded-full border border-[#DFD2C2]/40"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Top Luxury Credibility Pill */}
        <div className="flex justify-center mb-6">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/80 border border-[#E5D3B3] shadow-xs backdrop-blur-xs">
            <span className="flex h-2 w-2 rounded-full bg-[#B89355] animate-pulse"></span>
            <span className="text-[11px] uppercase tracking-[0.2em] font-semibold text-[#8C6D37]">
              {t.hero.topBadge}
            </span>
          </div>
        </div>

        {/* Main Headline & Subtitle */}
        <div className="text-center max-w-4xl mx-auto">
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-serif-luxury font-normal text-[#1C1917] tracking-tight leading-[1.12]">
            {t.hero.headlineMain}
            <span className="italic font-light text-[#9E7D42] block sm:inline">
              {t.hero.headlineHighlight}
            </span>
          </h1>

          <p className="mt-6 text-base sm:text-lg md:text-xl text-[#57534E] font-light leading-relaxed max-w-2xl mx-auto">
            {t.hero.subheadline}
            <strong className="font-semibold text-[#1C1917]">{t.hero.subheadlineBold}</strong>
            {t.hero.subheadlineRest}
          </p>

          {/* Key Advantages Tags */}
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3 sm:gap-6 text-xs sm:text-sm text-[#44403C] font-medium">
            <span className="flex items-center gap-1.5 bg-white/60 px-3 py-1 rounded-md border border-[#EAE3D9]">
              <CheckCircle2 className="w-4 h-4 text-[#B89355]" />
              {t.hero.tagNoPrep}
            </span>
            <span className="flex items-center gap-1.5 bg-white/60 px-3 py-1 rounded-md border border-[#EAE3D9]">
              <CheckCircle2 className="w-4 h-4 text-[#B89355]" />
              {t.hero.tagCeramics}
            </span>
            <span className="flex items-center gap-1.5 bg-white/60 px-3 py-1 rounded-md border border-[#EAE3D9] text-[#8C6D37] font-semibold">
              <Sparkles className="w-4 h-4 text-[#B89355]" />
              {t.hero.tagMsi}
            </span>
          </div>

          {/* Primary High-Converting CTAs */}
          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-3.5 max-w-md sm:max-w-none mx-auto">
            <button
              id="hero-book-btn"
              onClick={onOpenBooking}
              className="w-full sm:w-auto px-8 py-4 bg-[#1C1917] text-white hover:bg-[#8C6D37] text-sm uppercase tracking-widest font-semibold transition-all duration-300 rounded-md shadow-md flex items-center justify-center gap-2 group"
            >
              <span>{t.hero.ctaBook}</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>

            <button
              id="hero-whatsapp-btn"
              onClick={handleWhatsAppVIP}
              className="w-full sm:w-auto px-7 py-4 bg-[#FFFFFF] hover:bg-[#F5EFEB] text-[#1C1917] border border-[#D8C7B5] text-sm font-semibold tracking-wider transition-all duration-300 rounded-md flex items-center justify-center gap-2"
            >
              <MessageCircle className="w-4 h-4 text-[#25D366]" />
              <span>{t.hero.ctaWhatsapp}</span>
            </button>

            <button
              id="hero-test-btn"
              onClick={onOpenSmileTest}
              className="w-full sm:w-auto px-6 py-4 bg-[#FAF5EE] hover:bg-[#F0E5D6] text-[#8C6D37] border border-[#E5D3B3] text-sm font-semibold tracking-wider transition-all duration-300 rounded-md flex items-center justify-center gap-2"
            >
              <Sparkles className="w-4 h-4 text-[#B89355]" />
              <span>{t.hero.ctaSimulate}</span>
            </button>
          </div>

          {/* Micro Social Trust Bar */}
          <div className="mt-8 flex items-center justify-center gap-6 text-xs text-[#78716C]">
            <div className="flex items-center gap-1 text-[#B89355]">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-3.5 h-3.5 fill-current" />
              ))}
              <span className="ml-1 font-semibold text-[#1C1917]">{t.hero.ratingText}</span>
              <span className="text-[#78716C]">{t.hero.verifiedReviews}</span>
            </div>
            <span className="hidden sm:inline text-[#D6CEBE]">|</span>
            <div className="hidden sm:flex items-center gap-1 text-[#57534E]">
              <MapPin className="w-3.5 h-3.5 text-[#B89355]" />
              <span>{t.hero.addressShort}</span>
            </div>
          </div>

        </div>

        {/* Visual Hero Showcase Card */}
        <div className="mt-14 max-w-5xl mx-auto">
          <div className="relative bg-white rounded-xl p-3 sm:p-4 border border-[#E7DFD5] shadow-xl">
            
            <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
              
              {/* Image Preview / Real transformation result */}
              <div className="md:col-span-8 relative overflow-hidden rounded-lg group aspect-[16/10]">
                <img 
                  src="https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&w=1200&q=80" 
                  alt="Resultado de Carillas Dentales Luxio Dental" 
                  className="w-full h-full object-cover object-center group-hover:scale-102 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
                
                {/* Image overlay badge */}
                <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between text-white">
                  <div>
                    <span className="text-[10px] uppercase tracking-widest font-semibold bg-[#8C6D37]/90 px-2.5 py-1 rounded-sm">
                      {t.hero.caseRealBadge}
                    </span>
                    <p className="text-sm font-serif-luxury sm:text-base mt-1 text-white/95">
                      {t.hero.caseRealDesc}
                    </p>
                  </div>
                  <a 
                    href="#resultados" 
                    className="text-xs uppercase tracking-wider font-semibold text-[#EADBCE] hover:text-white underline underline-offset-4"
                  >
                    {t.hero.seeBeforeAfter}
                  </a>
                </div>
              </div>

              {/* Promo Banner Card (12 MSI) */}
              <div className="md:col-span-4 bg-[#F5EFEB] rounded-lg p-6 flex flex-col justify-between h-full border border-[#E5D3B3] text-center">
                
                <div className="py-2">
                  <span className="text-xs uppercase tracking-[0.25em] text-[#8C6D37] font-semibold">
                    {t.hero.promoBadge}
                  </span>
                  <div className="my-2">
                    <span className="text-5xl lg:text-6xl font-serif-luxury text-[#B89355] font-normal leading-none">
                      12
                    </span>
                    <span className="block text-2xl lg:text-3xl font-serif-luxury tracking-widest text-[#1C1917] font-light mt-1">
                      {t.hero.msiTitle}
                    </span>
                  </div>
                  <div className="w-16 h-[1px] bg-[#C8A96E]/50 mx-auto my-3"></div>
                  <p className="text-xs text-[#57534E] leading-relaxed">
                    {t.hero.msiDesc}
                  </p>
                </div>

                <div className="pt-4 border-t border-[#E5D3B3]/60">
                  <button
                    onClick={() => {
                      const el = document.getElementById('calculadora-msi');
                      el?.scrollIntoView({ behavior: 'smooth' });
                    }}
                    className="w-full py-2.5 text-xs uppercase tracking-wider font-bold text-[#1C1917] bg-white hover:bg-[#FAF8F5] border border-[#D5C4B0] rounded-md transition-colors"
                  >
                    {t.hero.calcInvestment}
                  </button>
                </div>

              </div>

            </div>

          </div>
        </div>

      </div>
    </section>
  );
};
