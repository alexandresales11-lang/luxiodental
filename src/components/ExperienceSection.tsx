import React from 'react';
import { LUXURY_PILLARS, CLINIC_INFO } from '../data/clinicData';
import { useLanguage } from '../context/LanguageContext';
import { Sparkles, Scan, ShieldCheck, Crown, Layers, Award, CheckCircle } from 'lucide-react';

interface ExperienceProps {
  onOpenBooking: () => void;
}

export const ExperienceSection: React.FC<ExperienceProps> = ({ onOpenBooking }) => {
  const { t } = useLanguage();

  const pillarsData = [
    {
      number: "01",
      title: t.experience.pillar1Title,
      description: t.experience.pillar1Desc,
    },
    {
      number: "02",
      title: t.experience.pillar2Title,
      description: t.experience.pillar2Desc,
    },
    {
      number: "03",
      title: t.experience.pillar3Title,
      description: t.experience.pillar3Desc,
    },
    {
      number: "04",
      title: t.experience.pillar4Title,
      description: t.experience.pillar4Desc,
    }
  ];

  return (
    <section id="experiencia" className="py-20 bg-[#FAF8F5] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#F5EFEB] border border-[#E5D3B3] mb-3">
            <Crown className="w-3.5 h-3.5 text-[#B89355]" />
            <span className="text-[11px] uppercase tracking-[0.2em] font-semibold text-[#8C6D37]">
              {t.experience.badge}
            </span>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif-luxury font-normal text-[#1C1917] tracking-tight">
            {t.experience.title}
          </h2>

          <p className="mt-3 text-base text-[#57534E] font-light">
            {t.experience.subtitle}
          </p>
        </div>

        {/* 4 Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {pillarsData.map((pillar, index) => (
            <div 
              key={index}
              className="bg-white rounded-xl p-6 sm:p-7 border border-[#E7DFD5] shadow-xs hover:border-[#C8A96E] hover:shadow-md transition-all duration-300 flex flex-col justify-between group"
            >
              <div>
                <div className="flex items-center justify-between mb-6">
                  <span className="text-2xl font-serif-luxury font-bold text-[#C8A96E]">
                    {pillar.number}
                  </span>
                  <div className="w-10 h-10 rounded-full bg-[#FAF5EE] border border-[#E5D3B3] flex items-center justify-center text-[#8C6D37] group-hover:bg-[#8C6D37] group-hover:text-white transition-colors">
                    {index === 0 && <Scan className="w-5 h-5" />}
                    {index === 1 && <Sparkles className="w-5 h-5" />}
                    {index === 2 && <ShieldCheck className="w-5 h-5" />}
                    {index === 3 && <Crown className="w-5 h-5" />}
                  </div>
                </div>

                <h3 className="text-lg font-serif-luxury font-semibold text-[#1C1917] mb-2.5">
                  {pillar.title}
                </h3>

                <p className="text-xs sm:text-sm text-[#57534E] leading-relaxed">
                  {pillar.description}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-[#F2ECE4] flex items-center gap-1.5 text-[11px] font-semibold text-[#8C6D37]">
                <CheckCircle className="w-3.5 h-3.5 text-[#B89355]" />
                <span>{t.experience.guaranteeTag}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Detailed Clinic Specs Comparison */}
        <div id="carillas" className="mt-16 bg-white rounded-2xl border border-[#E5D3B3] p-6 sm:p-10 shadow-xs">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            <div className="lg:col-span-5">
              <span className="text-xs uppercase tracking-[0.2em] font-semibold text-[#8C6D37]">
                {t.experience.specSpecialtyBadge}
              </span>
              <h3 className="text-2xl sm:text-3xl font-serif-luxury font-normal text-[#1C1917] mt-1 mb-4">
                {t.experience.specTitle}
              </h3>
              <p className="text-xs sm:text-sm text-[#57534E] leading-relaxed mb-6">
                {t.experience.specDesc}
              </p>

              <button
                onClick={onOpenBooking}
                className="px-6 py-3 bg-[#1C1917] hover:bg-[#8C6D37] text-white text-xs uppercase tracking-widest font-semibold rounded-md transition-all shadow-xs"
              >
                {t.experience.specCta}
              </button>
            </div>

            <div className="lg:col-span-7">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                
                {/* Traditional Resin */}
                <div className="bg-[#FAF8F5] rounded-xl p-5 border border-[#EAE3D9] opacity-80">
                  <span className="text-[11px] uppercase font-bold text-[#78716C] tracking-wider block mb-2">
                    {t.experience.resinsTitle}
                  </span>
                  <ul className="space-y-2 text-xs text-[#57534E]">
                    <li className="flex items-center gap-2 text-red-700">✕ {t.experience.resins1}</li>
                    <li className="flex items-center gap-2 text-red-700">✕ {t.experience.resins2}</li>
                    <li className="flex items-center gap-2 text-red-700">✕ {t.experience.resins3}</li>
                    <li className="flex items-center gap-2 text-red-700">✕ {t.experience.resins4}</li>
                  </ul>
                </div>

                {/* Luxio Porcelain */}
                <div className="bg-[#F5EFEB] rounded-xl p-5 border-2 border-[#C8A96E] relative shadow-xs">
                  <span className="absolute -top-2.5 right-4 bg-[#8C6D37] text-white text-[9px] uppercase font-bold tracking-widest px-2 py-0.5 rounded-full">
                    {t.experience.porcelainBadge}
                  </span>
                  <span className="text-[11px] uppercase font-bold text-[#8C6D37] tracking-wider block mb-2">
                    {t.experience.porcelainTitle}
                  </span>
                  <ul className="space-y-2 text-xs text-[#1C1917] font-medium">
                    <li className="flex items-center gap-2 text-[#8C6D37]">✓ {t.experience.porcelain1}</li>
                    <li className="flex items-center gap-2 text-[#8C6D37]">✓ {t.experience.porcelain2}</li>
                    <li className="flex items-center gap-2 text-[#8C6D37]">✓ {t.experience.porcelain3}</li>
                    <li className="flex items-center gap-2 text-[#8C6D37]">✓ {t.experience.porcelain4}</li>
                  </ul>
                </div>

              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
};
