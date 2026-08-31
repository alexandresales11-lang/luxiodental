import React from 'react';
import { Star, ShieldCheck, Award, MapPin } from 'lucide-react';

export const StatsBar: React.FC = () => {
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
            <div className="text-xl sm:text-2xl font-serif-luxury font-bold text-[#1C1917]">5.0 Estrellas</div>
            <div className="text-xs uppercase tracking-wider text-[#78716C] mt-0.5">+380 Reseñas Google</div>
          </div>

          <div className="pt-3 md:pt-0 px-3">
            <div className="flex items-center justify-center text-[#B89355] mb-1">
              <Award className="w-4 h-4" />
            </div>
            <div className="text-xl sm:text-2xl font-serif-luxury font-bold text-[#1C1917]">+1,500 Sonrisas</div>
            <div className="text-xs uppercase tracking-wider text-[#78716C] mt-0.5">Transformadas con Éxito</div>
          </div>

          <div className="pt-3 md:pt-0 px-3">
            <div className="flex items-center justify-center text-[#B89355] mb-1">
              <ShieldCheck className="w-4 h-4" />
            </div>
            <div className="text-xl sm:text-2xl font-serif-luxury font-bold text-[#1C1917]">100% Cerámica</div>
            <div className="text-xs uppercase tracking-wider text-[#78716C] mt-0.5">E-Max & Feldespática Suiza</div>
          </div>

          <div className="pt-3 md:pt-0 px-3">
            <div className="flex items-center justify-center text-[#B89355] mb-1">
              <MapPin className="w-4 h-4" />
            </div>
            <div className="text-xl sm:text-2xl font-serif-luxury font-bold text-[#1C1917]">Polanco CDMX</div>
            <div className="text-xs uppercase tracking-wider text-[#78716C] mt-0.5">Presidente Masaryk 134</div>
          </div>

        </div>
      </div>
    </div>
  );
};
