import React, { useState } from 'react';
import { CLINIC_INFO, FAQS } from '../data/clinicData';
import { MapPin, Navigation, Car, Clock, ShieldCheck, ChevronDown, ChevronUp, MessageCircle, Phone, Sparkles } from 'lucide-react';

interface ClinicLocationProps {
  onOpenBooking: () => void;
}

export const ClinicLocation: React.FC<ClinicLocationProps> = ({ onOpenBooking }) => {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const handleOpenMaps = () => {
    window.open("https://maps.google.com/?q=Presidente+Masaryk+134+Polanco+CDMX+Mexico", "_blank");
  };

  const handleOpenWaze = () => {
    window.open("https://waze.com/ul?q=Presidente+Masaryk+134+Polanco", "_blank");
  };

  return (
    <section id="ubicacion" className="py-20 bg-[#FAF8F5] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#F5EFEB] border border-[#E5D3B3] mb-3">
            <MapPin className="w-3.5 h-3.5 text-[#B89355]" />
            <span className="text-[11px] uppercase tracking-[0.2em] font-semibold text-[#8C6D37]">
              Ubicación Exclusiva
            </span>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif-luxury font-normal text-[#1C1917] tracking-tight">
            Presidente Masaryk 134, Polanco.
          </h2>

          <p className="mt-3 text-base text-[#57534E] font-light">
            En la avenida más prestigiosa de América Latina. Una clínica diseñada para ofrecerte máxima privacidad y confort.
          </p>
        </div>

        {/* Location & Map Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-20">
          
          {/* Clinic Amenities & Details */}
          <div className="lg:col-span-5 bg-white rounded-2xl border border-[#E7DFD5] p-6 sm:p-8 shadow-xs flex flex-col justify-between">
            
            <div>
              <span className="text-xs uppercase tracking-widest font-semibold text-[#8C6D37]">
                Dirección & Concierge
              </span>
              <h3 className="text-2xl font-serif-luxury text-[#1C1917] mt-1 mb-4">
                Luxio Dental Experience
              </h3>

              <div className="space-y-4 text-xs sm:text-sm text-[#57534E]">
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-[#8C6D37] shrink-0 mt-0.5" />
                  <div>
                    <strong className="block text-[#1C1917] font-medium">Dirección:</strong>
                    <span>Presidente Masaryk 134, Polanco V Sección, Miguel Hidalgo, 11560 Ciudad de México, CDMX</span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Car className="w-5 h-5 text-[#8C6D37] shrink-0 mt-0.5" />
                  <div>
                    <strong className="block text-[#1C1917] font-medium">Servicio de Valet Parking:</strong>
                    <span>Recepción de vehículos privada y estacionamiento seguro en las instalaciones.</span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="w-5 h-5 text-[#8C6D37] shrink-0 mt-0.5" />
                  <div>
                    <strong className="block text-[#1C1917] font-medium">Horarios de Atención VIP:</strong>
                    <span>Lunes a Viernes: 9:00 AM - 7:00 PM<br/>Sábados: 9:00 AM - 3:00 PM</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Navigation & WhatsApp buttons */}
            <div className="mt-8 pt-6 border-t border-[#F0EAE1] space-y-3">
              <div className="grid grid-cols-2 gap-3">
                <button
                  onClick={handleOpenMaps}
                  className="py-2.5 px-3 bg-[#FAF8F5] hover:bg-[#F2ECE4] border border-[#E2D8CC] text-xs font-semibold text-[#1C1917] rounded-md transition-all flex items-center justify-center gap-1.5"
                >
                  <Navigation className="w-3.5 h-3.5 text-[#8C6D37]" />
                  <span>Google Maps</span>
                </button>

                <button
                  onClick={handleOpenWaze}
                  className="py-2.5 px-3 bg-[#FAF8F5] hover:bg-[#F2ECE4] border border-[#E2D8CC] text-xs font-semibold text-[#1C1917] rounded-md transition-all flex items-center justify-center gap-1.5"
                >
                  <Car className="w-3.5 h-3.5 text-[#33CCFF]" />
                  <span>Abrir en Waze</span>
                </button>
              </div>

              <button
                onClick={onOpenBooking}
                className="w-full py-3.5 bg-[#1C1917] hover:bg-[#8C6D37] text-white text-xs uppercase tracking-widest font-semibold rounded-md transition-all shadow-xs"
              >
                Agendar Cita en Polanco
              </button>
            </div>

          </div>

          {/* Interactive Map Visual Presentation */}
          <div className="lg:col-span-7 bg-white rounded-2xl border border-[#E7DFD5] overflow-hidden shadow-xs relative min-h-[380px] flex flex-col">
            
            <iframe
              title="Ubicación Luxio Dental Polanco"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3762.661667469738!2d-99.18664182394747!3d19.43026858184852!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x85d1f8ab4f9a0c79%3A0x6b49e19d1e8c07e!2sAv.%20Pdte.%20Masaryk%20134%2C%20Polanco%2C%20Polanco%20V%20Secc%2C%20Miguel%20Hidalgo%2C%2011560%20Ciudad%20de%20M%C3%A9xico%2C%20CDMX!5e0!3m2!1ses!2smx!4v1700000000000!5m2!1ses!2smx"
              width="100%"
              height="100%"
              style={{ border: 0, minHeight: '380px' }}
              allowFullScreen={false}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="w-full h-full filter saturate-90 contrast-105"
            ></iframe>

            <div className="absolute top-4 left-4 bg-white/95 backdrop-blur-xs p-3 rounded-lg border border-[#E5D3B3] shadow-md max-w-xs">
              <span className="text-[10px] uppercase font-bold text-[#8C6D37] block tracking-wider">
                Polanco Luxury Zone
              </span>
              <p className="text-xs font-semibold text-[#1C1917]">
                Luxio Dental • Presidente Masaryk 134
              </p>
            </div>

          </div>

        </div>

        {/* FAQ ACCORDION SECTION */}
        <div className="max-w-3xl mx-auto pt-8 border-t border-[#EAE3D9]">
          
          <div className="text-center mb-8">
            <span className="text-xs uppercase tracking-[0.2em] font-semibold text-[#8C6D37]">
              Preguntas Frecuentes
            </span>
            <h3 className="text-2xl sm:text-3xl font-serif-luxury font-normal text-[#1C1917] mt-1">
              Todo lo que necesitas saber antes de tu transformación.
            </h3>
          </div>

          <div className="space-y-3">
            {FAQS.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div 
                  key={idx}
                  className="bg-white rounded-xl border border-[#E7DFD5] overflow-hidden transition-all duration-200"
                >
                  <button
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full p-4 sm:p-5 text-left flex items-center justify-between gap-4 hover:bg-[#FAF8F5] transition-colors"
                  >
                    <span className="text-xs sm:text-sm font-semibold text-[#1C1917]">
                      {faq.q}
                    </span>
                    {isOpen ? (
                      <ChevronUp className="w-4 h-4 text-[#8C6D37] shrink-0" />
                    ) : (
                      <ChevronDown className="w-4 h-4 text-[#A8A29E] shrink-0" />
                    )}
                  </button>

                  {isOpen && (
                    <div className="px-4 sm:px-5 pb-5 pt-1 text-xs sm:text-sm text-[#57534E] leading-relaxed border-t border-[#F5EFEB] bg-[#FAF9F7]">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

        </div>

      </div>
    </section>
  );
};
