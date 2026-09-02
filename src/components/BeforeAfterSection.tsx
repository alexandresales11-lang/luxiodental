import React, { useState } from 'react';
import { BEFORE_AFTER_CASES, CLINIC_INFO, BeforeAfterCase } from '../data/clinicData';
import { useLanguage } from '../context/LanguageContext';
import { Sparkles, ArrowLeftRight, Check, MessageCircle, Eye } from 'lucide-react';

interface BeforeAfterProps {
  onOpenBooking: () => void;
}

export const BeforeAfterSection: React.FC<BeforeAfterProps> = ({ onOpenBooking }) => {
  const [selectedCase, setSelectedCase] = useState<BeforeAfterCase>(BEFORE_AFTER_CASES[0]);
  const [sliderPosition, setSliderPosition] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const { t, language } = useLanguage();

  const handleSliderMove = (clientX: number, rect: DOMRect) => {
    const x = clientX - rect.left;
    const percentage = Math.max(0, Math.min(100, (x / rect.width) * 100));
    setSliderPosition(percentage);
  };

  const handleTouchMove = (e: React.TouchEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    handleSliderMove(e.touches[0].clientX, rect);
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!isDragging && e.buttons !== 1) return;
    const rect = e.currentTarget.getBoundingClientRect();
    handleSliderMove(e.clientX, rect);
  };

  const handleConsultCase = (caseItem: BeforeAfterCase) => {
    const msg = encodeURIComponent(
      language === 'en'
        ? `Hello Luxio Dental, I saw "${caseItem.title}" on your website and would like a consultation to achieve a similar result.`
        : `Hola Luxio Dental, vi el "${caseItem.title}" en su página web y me gustaría una valoración para obtener un resultado similar.`
    );
    window.open(`https://wa.me/${CLINIC_INFO.whatsappClean}?text=${msg}`, '_blank');
  };

  return (
    <section id="resultados" className="py-20 bg-[#FAF8F5] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#F5EFEB] border border-[#E5D3B3] mb-3">
            <Sparkles className="w-3.5 h-3.5 text-[#B89355]" />
            <span className="text-[11px] uppercase tracking-[0.2em] font-semibold text-[#8C6D37]">
              {t.beforeAfter.badge}
            </span>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif-luxury font-normal text-[#1C1917] tracking-tight">
            {t.beforeAfter.title}
          </h2>

          <p className="mt-3 text-base text-[#57534E] font-light">
            {t.beforeAfter.subtitle}
          </p>
        </div>

        {/* Case Selector Pills */}
        <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 mb-10">
          {BEFORE_AFTER_CASES.map((item) => {
            const isActive = selectedCase.id === item.id;
            return (
              <button
                key={item.id}
                onClick={() => {
                  setSelectedCase(item);
                  setSliderPosition(50);
                }}
                className={`px-4 py-2 text-xs sm:text-sm font-medium tracking-wide rounded-full transition-all duration-200 ${
                  isActive
                    ? 'bg-[#1C1917] text-white shadow-sm'
                    : 'bg-white text-[#57534E] border border-[#EAE3D9] hover:border-[#C8A96E] hover:text-[#1C1917]'
                }`}
              >
                {item.title}
              </button>
            );
          })}
        </div>

        {/* Main Comparison Container */}
        <div className="bg-white rounded-2xl border border-[#E7DFD5] p-4 sm:p-8 shadow-sm max-w-5xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            {/* Interactive Slider Box */}
            <div className="lg:col-span-7">
              <div 
                className="relative aspect-[4/3] rounded-xl overflow-hidden select-none cursor-ew-resize bg-[#EDE7DE] border border-[#E0D7CB]"
                onMouseDown={() => setIsDragging(true)}
                onMouseUp={() => setIsDragging(false)}
                onMouseLeave={() => setIsDragging(false)}
                onMouseMove={handleMouseMove}
                onTouchMove={handleTouchMove}
              >
                {/* AFTER Image (Full background) */}
                <img 
                  src={selectedCase.afterImg} 
                  alt={`${selectedCase.title} - ${t.beforeAfter.finalResult}`}
                  className="absolute inset-0 w-full h-full object-cover pointer-events-none"
                />
                
                {/* AFTER Label */}
                <span className="absolute bottom-4 right-4 z-20 bg-[#1C1917]/85 backdrop-blur-xs text-white text-[11px] font-semibold tracking-wider uppercase px-3 py-1 rounded-sm shadow-xs">
                  {t.beforeAfter.finalResult}
                </span>

                {/* BEFORE Image (Clipped overlay) */}
                <div 
                  className="absolute inset-0 overflow-hidden pointer-events-none"
                  style={{ width: `${sliderPosition}%` }}
                >
                  <img 
                    src={selectedCase.beforeImg} 
                    alt={`${selectedCase.title} - ${t.beforeAfter.initialState}`}
                    className="absolute inset-0 w-full h-full object-cover"
                    style={{ width: '100%', maxWidth: 'none', height: '100%' }}
                  />
                  {/* BEFORE Label */}
                  <span className="absolute bottom-4 left-4 z-20 bg-white/90 backdrop-blur-xs text-[#1C1917] text-[11px] font-semibold tracking-wider uppercase px-3 py-1 rounded-sm shadow-xs">
                    {t.beforeAfter.initialState}
                  </span>
                </div>

                {/* Vertical Divider Line & Handle */}
                <div 
                  className="absolute top-0 bottom-0 z-30 w-0.5 bg-white shadow-md pointer-events-none"
                  style={{ left: `${sliderPosition}%` }}
                >
                  <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-9 h-9 rounded-full bg-white text-[#1C1917] border border-[#C8A96E] shadow-lg flex items-center justify-center">
                    <ArrowLeftRight className="w-4 h-4 text-[#8C6D37]" />
                  </div>
                </div>

              </div>

              {/* Slider instruction */}
              <p className="text-center text-xs text-[#78716C] mt-3 flex items-center justify-center gap-1.5">
                <ArrowLeftRight className="w-3.5 h-3.5 text-[#B89355]" />
                <span>{t.beforeAfter.dragHint}</span>
              </p>
            </div>

            {/* Case Details Breakdown */}
            <div className="lg:col-span-5 flex flex-col justify-between">
              
              <div>
                <div className="inline-flex items-center gap-1 text-[11px] uppercase tracking-widest font-bold text-[#8C6D37] bg-[#FAF5EE] px-2.5 py-0.5 rounded-sm mb-2">
                  {selectedCase.tag}
                </div>

                <h3 className="text-2xl sm:text-3xl font-serif-luxury font-medium text-[#1C1917]">
                  {selectedCase.title}
                </h3>

                <p className="text-sm text-[#57534E] mt-3 leading-relaxed">
                  {selectedCase.description}
                </p>

                {/* Technical specs grid */}
                <div className="mt-6 space-y-2.5 pt-4 border-t border-[#EAE3D9]">
                  <div className="flex justify-between items-center text-xs sm:text-sm py-1 border-b border-[#F2ECE4]">
                    <span className="text-[#78716C]">{t.beforeAfter.piecesLabel}:</span>
                    <span className="font-medium text-[#1C1917]">{selectedCase.details.pieces}</span>
                  </div>
                  <div className="flex justify-between items-center text-xs sm:text-sm py-1 border-b border-[#F2ECE4]">
                    <span className="text-[#78716C]">{t.beforeAfter.materialLabel}:</span>
                    <span className="font-medium text-[#1C1917]">{selectedCase.details.material}</span>
                  </div>
                  <div className="flex justify-between items-center text-xs sm:text-sm py-1 border-b border-[#F2ECE4]">
                    <span className="text-[#78716C]">{t.beforeAfter.shadeLabel}:</span>
                    <span className="font-medium text-[#8C6D37] font-semibold">{selectedCase.details.shade}</span>
                  </div>
                  <div className="flex justify-between items-center text-xs sm:text-sm py-1">
                    <span className="text-[#78716C]">{t.beforeAfter.sessionsLabel}:</span>
                    <span className="font-medium text-[#1C1917]">{selectedCase.details.sessions}</span>
                  </div>
                </div>
              </div>

              {/* Action Buttons for this case */}
              <div className="mt-8 space-y-2.5">
                <button
                  onClick={() => handleConsultCase(selectedCase)}
                  className="w-full py-3.5 bg-[#1C1917] hover:bg-[#8C6D37] text-white text-xs uppercase tracking-widest font-semibold rounded-md transition-all flex items-center justify-center gap-2 shadow-xs"
                >
                  <MessageCircle className="w-4 h-4 text-[#25D366]" />
                  <span>{t.beforeAfter.quoteWhatsapp}</span>
                </button>

                <button
                  onClick={onOpenBooking}
                  className="w-full py-3 bg-[#FAF8F5] hover:bg-[#F2ECE4] text-[#44403C] border border-[#E2D8CC] text-xs uppercase tracking-widest font-semibold rounded-md transition-all text-center"
                >
                  {t.beforeAfter.bookInPerson}
                </button>
              </div>

            </div>

          </div>
        </div>

      </div>
    </section>
  );
};
