import React from 'react';
import { useLanguage } from '../context/LanguageContext';

interface LanguageToggleProps {
  className?: string;
  size?: 'sm' | 'md';
}

export const LanguageToggle: React.FC<LanguageToggleProps> = ({ 
  className = '', 
  size = 'md' 
}) => {
  const { language, setLanguage } = useLanguage();

  return (
    <div 
      className={`inline-flex items-center p-0.5 rounded-full bg-[#F3ECE3] border border-[#DFCFC0] shadow-2xs ${className}`}
      role="group"
      aria-label="Selector de idioma / Language selector"
    >
      {/* Mexico / Spanish Button */}
      <button
        type="button"
        onClick={() => setLanguage('es')}
        className={`flex items-center gap-1.5 rounded-full font-medium transition-all duration-300 ${
          size === 'sm' ? 'px-2 py-0.5 text-[11px]' : 'px-2.5 py-1 text-xs'
        } ${
          language === 'es'
            ? 'bg-white text-[#1C1917] font-semibold shadow-xs border border-[#DFD3C5]'
            : 'text-[#6B635B] hover:text-[#1C1917] opacity-80 hover:opacity-100'
        }`}
        title="Español (México)"
        aria-pressed={language === 'es'}
      >
        <span className="text-[13px] leading-none select-none">🇲🇽</span>
        <span className="tracking-wider uppercase font-serif-luxury font-bold">ES</span>
      </button>

      {/* USA / English Button */}
      <button
        type="button"
        onClick={() => setLanguage('en')}
        className={`flex items-center gap-1.5 rounded-full font-medium transition-all duration-300 ${
          size === 'sm' ? 'px-2 py-0.5 text-[11px]' : 'px-2.5 py-1 text-xs'
        } ${
          language === 'en'
            ? 'bg-white text-[#1C1917] font-semibold shadow-xs border border-[#DFD3C5]'
            : 'text-[#6B635B] hover:text-[#1C1917] opacity-80 hover:opacity-100'
        }`}
        title="English (United States)"
        aria-pressed={language === 'en'}
      >
        <span className="text-[13px] leading-none select-none">🇺🇸</span>
        <span className="tracking-wider uppercase font-serif-luxury font-bold">EN</span>
      </button>
    </div>
  );
};
