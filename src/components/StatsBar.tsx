import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { Star, ShieldCheck, Award, MapPin } from 'lucide-react';

export const StatsBar: React.FC = () => {
  const { t } = useLanguage();

  return (
    <div className="bg-white border-y border-[#EAE3D9] py-6">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center divide-y md:divide-y-0 md:divide-x divide-[#EAE3D9]">
          
          <div className="pt-3 md:pt-0 px-3">
            <div className="flex items-center justify-center gap-1 text-[#B89355] mb-1">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-3.5 h-3.5 fill-current" />
              ))}
            </div>
            <div className="text-xl sm:text-2xl font-serif-luxury font-bold text-[#1C1917]">{t.stats.stars}</div>
            <div className="text-xs uppercase tracking-wider text-[#78716C] mt-0.5">{t.stats.googleReviews}</div>
          </div>

          <div className="pt-3 md:pt-0 px-3">
            <div className="flex items-center justify-center text-[#B89355] mb-1">
              <Award className="w-4 h-4" />
            </div>
            <div className="text-xl sm:text-2xl font-serif-luxury font-bold text-[#1C1917]">{t.stats.smilesTransformed}</div>
            <div className="text-xs uppercase tracking-wider text-[#78716C] mt-0.5">{t.stats.smilesSubtitle}</div>
          </div>

          <div className="pt-3 md:pt-0 px-3">
            <div className="flex items-center justify-center text-[#B89355] mb-1">
              <ShieldCheck className="w-4 h-4" />
            </div>
            <div className="text-xl sm:text-2xl font-serif-luxury font-bold text-[#1C1917]">{t.stats.ceramicPurity}</div>
            <div className="text-xs uppercase tracking-wider text-[#78716C] mt-0.5">{t.stats.ceramicSubtitle}</div>
          </div>

          <div className="pt-3 md:pt-0 px-3">
            <div className="flex items-center justify-center text-[#B89355] mb-1">
              <MapPin className="w-4 h-4" />
            </div>
            <div className="text-xl sm:text-2xl font-serif-luxury font-bold text-[#1C1917]">{t.stats.polancoLocation}</div>
            <div className="text-xs uppercase tracking-wider text-[#78716C] mt-0.5">{t.stats.polancoAddress}</div>
          </div>

        </div>
      </div>
    </div>
  );
};
