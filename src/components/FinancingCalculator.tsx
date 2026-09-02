import React, { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { CLINIC_INFO } from '../data/clinicData';
import { CreditCard, Check, MessageCircle } from 'lucide-react';

interface FinancingProps {
  onOpenBooking: () => void;
}

export const FinancingCalculator: React.FC<FinancingProps> = ({ onOpenBooking }) => {
  const { t, language } = useLanguage();
  // Number of veneers selected
  const [veneersCount, setVeneersCount] = useState<number>(10);
  const pricePerVeneer = 9500; // Reference starting investment in MXN
  
  const totalInvestment = veneersCount * pricePerVeneer;
  const monthlyPayment12 = Math.round(totalInvestment / 12);
  const monthlyPayment6 = Math.round(totalInvestment / 6);

  const handleWhatsAppFinancing = () => {
    const text = language === 'en'
      ? encodeURIComponent(`Hello Luxio Dental, I calculated financing in your 12 interest-free installments tool for a treatment of ${veneersCount} Dental Veneers ($${monthlyPayment12.toLocaleString('en-US')} MXN/mo). I would like more information and to schedule an evaluation.`)
      : encodeURIComponent(`Hola Luxio Dental, coticé en su calculadora de 12 MSI para un tratamiento de ${veneersCount} Carillas Dentales ($${monthlyPayment12.toLocaleString('es-MX')} MXN/mes). Deseo más información y agendar.`);
    window.open(`https://wa.me/${CLINIC_INFO.whatsappClean}?text=${text}`, '_blank');
  };

  return (
    <section id="calculadora-msi" className="py-20 bg-gradient-to-b from-[#FAF8F5] via-[#F5EFEB] to-[#FAF8F5] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-[#E5D3B3] mb-3 shadow-xs">
            <CreditCard className="w-3.5 h-3.5 text-[#B89355]" />
            <span className="text-[11px] uppercase tracking-[0.2em] font-semibold text-[#8C6D37]">
              {t.financing.badge}
            </span>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif-luxury font-normal text-[#1C1917] tracking-tight">
            {t.financing.title}
          </h2>

          <p className="mt-3 text-base text-[#57534E] font-light">
            {t.financing.description}
          </p>
        </div>

        {/* Main Luxury Calculator Card */}
        <div className="max-w-4xl mx-auto bg-white rounded-2xl border-2 border-[#E5D3B3] shadow-lg p-6 sm:p-10 relative overflow-hidden">
          
          {/* Subtle gold badge in top corner */}
          <div className="absolute top-0 right-0 bg-[#8C6D37] text-white text-[10px] uppercase font-bold tracking-widest px-4 py-1 rounded-bl-lg">
            {t.financing.zeroInterest}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            {/* Left Interactive Configuration */}
            <div className="lg:col-span-7 space-y-6">
              
              <div>
                <label className="block text-xs uppercase tracking-wider font-semibold text-[#8C6D37] mb-2">
                  {t.financing.step1Title}
                </label>
                
                {/* Veneer count quick selectors */}
                <div className="grid grid-cols-4 gap-2 mb-4">
                  {[4, 6, 8, 10].map((cnt) => (
                    <button
                      key={cnt}
                      onClick={() => setVeneersCount(cnt)}
                      className={`py-2 text-xs font-semibold rounded-lg border transition-all ${
                        veneersCount === cnt
                          ? 'bg-[#1C1917] text-white border-[#1C1917]'
                          : 'bg-[#FAF8F5] text-[#57534E] border-[#EAE3D9] hover:border-[#C8A96E]'
                      }`}
                    >
                      {cnt} {t.financing.piecesText}
                    </button>
                  ))}
                </div>

                <div className="grid grid-cols-3 gap-2">
                  {[10, 12, 16].map((cnt) => (
                    <button
                      key={cnt}
                      onClick={() => setVeneersCount(cnt)}
                      className={`py-2 text-xs font-semibold rounded-lg border transition-all ${
                        veneersCount === cnt
                          ? 'bg-[#1C1917] text-white border-[#1C1917]'
                          : 'bg-[#FAF8F5] text-[#57534E] border-[#EAE3D9] hover:border-[#C8A96E]'
                      }`}
                    >
                      {cnt} {t.financing.piecesText} {cnt === 10 ? t.financing.recommended : ''}
                    </button>
                  ))}
                </div>

                {/* Range slider */}
                <div className="mt-5">
                  <div className="flex justify-between text-xs text-[#78716C] mb-1">
                    <span>{t.financing.minPieces}</span>
                    <span className="font-semibold text-[#1C1917]">{veneersCount} {t.financing.selectedPieces}</span>
                    <span>{t.financing.maxPieces}</span>
                  </div>
                  <input 
                    type="range" 
                    min="2" 
                    max="20" 
                    step="1"
                    value={veneersCount}
                    onChange={(e) => setVeneersCount(Number(e.target.value))}
                    className="w-full h-2 bg-[#EFE8E0] rounded-lg appearance-none cursor-pointer accent-[#8C6D37]"
                  />
                </div>
              </div>

              {/* What is included in this estimate */}
              <div className="bg-[#FAF8F5] rounded-xl p-4 border border-[#EAE3D9] space-y-2">
                <span className="text-[11px] uppercase tracking-wider font-bold text-[#8C6D37] block">
                  {t.financing.includedTitle}
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-[#57534E]">
                  <span className="flex items-center gap-1.5">
                    <Check className="w-3.5 h-3.5 text-[#B89355]" />
                    {t.financing.included1}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <Check className="w-3.5 h-3.5 text-[#B89355]" />
                    {t.financing.included2}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <Check className="w-3.5 h-3.5 text-[#B89355]" />
                    {t.financing.included3}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <Check className="w-3.5 h-3.5 text-[#B89355]" />
                    {t.financing.included4}
                  </span>
                </div>
              </div>

            </div>

            {/* Right Result Card (Mirroring user's 12 MSI aesthetic) */}
            <div className="lg:col-span-5 bg-[#F5EFEB] rounded-xl p-6 border border-[#E5D3B3] text-center flex flex-col justify-between">
              
              <div>
                <span className="text-xs uppercase tracking-[0.25em] font-semibold text-[#8C6D37]">
                  {t.financing.monthlyEstTitle}
                </span>

                <div className="my-3">
                  <span className="text-xs text-[#78716C]">{t.financing.monthly12Fixed}</span>
                  <div className="text-3xl sm:text-4xl font-serif-luxury font-bold text-[#1C1917] mt-0.5">
                    ${monthlyPayment12.toLocaleString(language === 'en' ? 'en-US' : 'es-MX')} <span className="text-sm font-sans font-normal text-[#78716C]">{t.financing.perMonth}</span>
                  </div>
                </div>

                <div className="py-2 px-3 bg-white/80 rounded-md border border-[#E5D3B3] text-xs text-[#57534E] mb-4">
                  <div className="flex justify-between py-1 border-b border-[#F0EAE1]">
                    <span>{t.financing.totalInvestmentApprox}</span>
                    <span className="font-semibold text-[#1C1917]">${totalInvestment.toLocaleString(language === 'en' ? 'en-US' : 'es-MX')} MXN</span>
                  </div>
                  <div className="flex justify-between py-1 text-[#8C6D37] font-medium">
                    <span>{t.financing.plan6Months}</span>
                    <span>${monthlyPayment6.toLocaleString(language === 'en' ? 'en-US' : 'es-MX')} {t.financing.perMonth}</span>
                  </div>
                </div>

                {/* Cards Accepted logos text */}
                <div className="text-[10px] text-[#78716C] leading-relaxed mb-4">
                  {t.financing.acceptedCards}
                </div>
              </div>

              {/* Direct Booking & Lock Promo button */}
              <div className="space-y-2">
                <button
                  onClick={handleWhatsAppFinancing}
                  className="w-full py-3.5 bg-[#1C1917] hover:bg-[#8C6D37] text-white text-xs uppercase tracking-widest font-semibold rounded-md transition-all flex items-center justify-center gap-2 shadow-sm"
                >
                  <MessageCircle className="w-4 h-4 text-[#25D366]" />
                  <span>{t.financing.applyWhatsappBtn}</span>
                </button>

                <button
                  onClick={onOpenBooking}
                  className="w-full py-2.5 text-xs font-semibold text-[#8C6D37] hover:underline"
                >
                  {t.financing.orInPersonBtn}
                </button>
              </div>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
};

