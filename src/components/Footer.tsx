import React from 'react';
import { CLINIC_INFO } from '../data/clinicData';
import { Instagram, MessageCircle, MapPin, Phone, ShieldCheck, Heart, Sparkles } from 'lucide-react';

interface FooterProps {
  onOpenBooking: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenBooking }) => {
  return (
    <footer className="bg-[#1C1917] text-[#FAF8F5] pt-16 pb-12 border-t border-[#332F2B]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-[#332F2B]">
          
          {/* Brand & Emblem */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <img 
                src={CLINIC_INFO.logoUrl} 
                alt="Luxio Dental Logo" 
                className="h-12 w-auto object-contain brightness-110"
              />
            </div>
            
            <p className="text-xs text-[#A8A29E] leading-relaxed max-w-sm">
              Expertos en Alta Estética dental personalizada con la última tecnología y el mejor material del Mundo en Presidente Masaryk, Polanco, CDMX.
            </p>

            <div className="flex items-center gap-3 pt-2">
              <a 
                href={CLINIC_INFO.instagramUrl} 
                target="_blank" 
                rel="noreferrer"
                className="w-9 h-9 rounded-full bg-[#292524] hover:bg-[#8C6D37] text-white flex items-center justify-center transition-colors"
                title="Instagram @luxiodental"
              >
                <Instagram className="w-4 h-4" />
              </a>

              <a 
                href={`https://wa.me/${CLINIC_INFO.whatsappClean}`} 
                target="_blank" 
                rel="noreferrer"
                className="w-9 h-9 rounded-full bg-[#292524] hover:bg-[#25D366] text-white flex items-center justify-center transition-colors"
                title="WhatsApp Directo"
              >
                <MessageCircle className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-3 space-y-3">
            <h4 className="text-xs uppercase tracking-[0.2em] font-semibold text-[#C8A96E]">
              Especialidades
            </h4>
            <ul className="space-y-2 text-xs text-[#D6D3D1]">
              <li><a href="#carillas" className="hover:text-[#C8A96E] transition-colors">Carillas de Porcelana E-Max</a></li>
              <li><a href="#carillas" className="hover:text-[#C8A96E] transition-colors">Lentes de Contacto No-Prep</a></li>
              <li><a href="#experiencia" className="hover:text-[#C8A96E] transition-colors">Diseño Digital de Sonrisa 3D</a></li>
              <li><a href="#calculadora-msi" className="hover:text-[#C8A96E] transition-colors">Financiamiento 12 MSI</a></li>
              <li><a href="#resultados" className="hover:text-[#C8A96E] transition-colors">Casos Antes y Después</a></li>
            </ul>
          </div>

          {/* Polanco Concierge Details */}
          <div className="md:col-span-4 space-y-3">
            <h4 className="text-xs uppercase tracking-[0.2em] font-semibold text-[#C8A96E]">
              Ubicación & Contacto
            </h4>
            <p className="text-xs text-[#D6D3D1] leading-relaxed flex items-start gap-2">
              <MapPin className="w-4 h-4 text-[#C8A96E] shrink-0 mt-0.5" />
              <span>{CLINIC_INFO.address}</span>
            </p>
            <p className="text-xs text-[#D6D3D1] flex items-center gap-2">
              <Phone className="w-4 h-4 text-[#C8A96E] shrink-0" />
              <span>WhatsApp Concierge: {CLINIC_INFO.whatsappNumber}</span>
            </p>
            <p className="text-xs text-[#D6D3D1] flex items-center gap-2">
              <Instagram className="w-4 h-4 text-[#C8A96E] shrink-0" />
              <span>Instagram: @{CLINIC_INFO.instagram}</span>
            </p>

            <button
              onClick={onOpenBooking}
              className="mt-2 w-full py-2.5 bg-[#8C6D37] hover:bg-[#A17A38] text-white text-xs uppercase tracking-widest font-semibold rounded-md transition-colors"
            >
              Agendar Cita en Masaryk
            </button>
          </div>

        </div>

        {/* Bottom bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-[11px] text-[#78716C] gap-4">
          <p>© {new Date().getFullYear()} Luxio Dental Aesthetic Experience. Todos los derechos reservados.</p>
          <div className="flex items-center gap-4 text-[#A8A29E]">
            <span>Presidente Masaryk 134, Polanco, CDMX</span>
            <span>•</span>
            <span>Aviso de Privacidad</span>
          </div>
        </div>

      </div>
    </footer>
  );
};
