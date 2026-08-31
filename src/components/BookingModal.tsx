import React, { useState } from 'react';
import { CLINIC_INFO } from '../data/clinicData';
import { X, Calendar, MessageCircle, Clock, ShieldCheck, Sparkles, User, Phone, CheckCircle2 } from 'lucide-react';

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const BookingModal: React.FC<BookingModalProps> = ({ isOpen, onClose }) => {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [treatment, setTreatment] = useState('Carillas de Porcelana E-Max');
  const [scheduleTime, setScheduleTime] = useState('Por la Mañana (9:00 AM - 1:00 PM)');
  const [applyMsi, setApplyMsi] = useState(true);
  const [submitted, setSubmitted] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);

    const msiText = applyMsi ? "• Deseo aprovechar la promoción de 12 MSI" : "";
    const msg = encodeURIComponent(
      `¡Hola Luxio Dental Polanco! Deseo agendar una Valoración VIP:\n\n` +
      `• Nombre: ${name}\n` +
      `• WhatsApp: ${phone}\n` +
      `• Tratamiento: ${treatment}\n` +
      `• Horario preferido: ${scheduleTime}\n` +
      `${msiText}\n\n` +
      `Ubicación: Presidente Masaryk 134, Polanco.`
    );

    setTimeout(() => {
      window.open(`https://wa.me/${CLINIC_INFO.whatsappClean}?text=${msg}`, '_blank');
      onClose();
      setSubmitted(false);
    }, 800);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-in fade-in duration-200">
      
      <div 
        className="bg-white w-full max-w-lg rounded-2xl border-2 border-[#E5D3B3] shadow-2xl p-6 sm:p-8 relative overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 text-[#78716C] hover:text-[#1C1917] rounded-full hover:bg-[#FAF8F5] transition-colors"
          aria-label="Cerrar"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header */}
        <div className="text-center mb-6">
          <div className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-[#FAF5EE] border border-[#E5D3B3] mb-2 text-[10px] uppercase tracking-widest font-bold text-[#8C6D37]">
            <Sparkles className="w-3 h-3 text-[#B89355]" />
            Atención Concierge Polanco
          </div>
          <h3 className="text-2xl font-serif-luxury font-medium text-[#1C1917]">
            Agenda tu Valoración VIP
          </h3>
          <p className="text-xs text-[#57534E] mt-1">
            Presidente Masaryk 134 • Escaneo 3D y Prueba Estética Incluida
          </p>
        </div>

        {submitted ? (
          <div className="py-8 text-center space-y-3">
            <CheckCircle2 className="w-12 h-12 text-[#25D366] mx-auto animate-bounce" />
            <h4 className="text-lg font-serif-luxury font-semibold text-[#1C1917]">
              Conectando con Concierge WhatsApp...
            </h4>
            <p className="text-xs text-[#78716C]">
              En breve se abrirá tu conversación con atención prioritaria.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4 text-xs">
            
            {/* Full Name */}
            <div>
              <label className="block text-[11px] uppercase tracking-wider font-semibold text-[#44403C] mb-1">
                Nombre Completo *
              </label>
              <div className="relative">
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Ej. Valeria Gómez"
                  className="w-full pl-9 pr-3 py-2.5 bg-[#FAF8F5] border border-[#E2D8CC] rounded-lg text-xs text-[#1C1917] focus:outline-none focus:border-[#8C6D37]"
                />
                <User className="w-4 h-4 text-[#A8A29E] absolute left-3 top-3" />
              </div>
            </div>

            {/* WhatsApp / Phone */}
            <div>
              <label className="block text-[11px] uppercase tracking-wider font-semibold text-[#44403C] mb-1">
                WhatsApp / Teléfono *
              </label>
              <div className="relative">
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+52 55 1234 5678"
                  className="w-full pl-9 pr-3 py-2.5 bg-[#FAF8F5] border border-[#E2D8CC] rounded-lg text-xs text-[#1C1917] focus:outline-none focus:border-[#8C6D37]"
                />
                <Phone className="w-4 h-4 text-[#A8A29E] absolute left-3 top-3" />
              </div>
            </div>

            {/* Treatment selection */}
            <div>
              <label className="block text-[11px] uppercase tracking-wider font-semibold text-[#44403C] mb-1">
                Tratamiento de Interés
              </label>
              <select
                value={treatment}
                onChange={(e) => setTreatment(e.target.value)}
                className="w-full px-3 py-2.5 bg-[#FAF8F5] border border-[#E2D8CC] rounded-lg text-xs text-[#1C1917] focus:outline-none focus:border-[#8C6D37]"
              >
                <option value="Carillas de Porcelana E-Max">Carillas de Porcelana E-Max (Caso Completo)</option>
                <option value="Lentes de Contacto Sin Desgaste">Lentes de Contacto Dentales No-Prep (Sin Desgaste)</option>
                <option value="Cierre de Diastemas">Cierre de Diastemas y Armonización Facial</option>
                <option value="Diseño Digital 3D + Mockup">Diseño Digital 3D + Prueba en Vivo (Mock-up)</option>
              </select>
            </div>

            {/* Preferred Time */}
            <div>
              <label className="block text-[11px] uppercase tracking-wider font-semibold text-[#44403C] mb-1">
                Horario de Preferencia en Polanco
              </label>
              <select
                value={scheduleTime}
                onChange={(e) => setScheduleTime(e.target.value)}
                className="w-full px-3 py-2.5 bg-[#FAF8F5] border border-[#E2D8CC] rounded-lg text-xs text-[#1C1917] focus:outline-none focus:border-[#8C6D37]"
              >
                <option value="Por la Mañana (9:00 AM - 1:00 PM)">Por la Mañana (9:00 AM - 1:00 PM)</option>
                <option value="Por la Tarde (2:00 PM - 7:00 PM)">Por la Tarde (2:00 PM - 7:00 PM)</option>
                <option value="Sábado (9:00 AM - 3:00 PM)">Sábado (9:00 AM - 3:00 PM)</option>
              </select>
            </div>

            {/* 12 MSI checkbox */}
            <div className="flex items-center gap-2 p-2.5 bg-[#FAF5EE] rounded-lg border border-[#E5D3B3]">
              <input
                type="checkbox"
                id="msi-check"
                checked={applyMsi}
                onChange={(e) => setApplyMsi(e.target.checked)}
                className="rounded text-[#8C6D37] focus:ring-[#8C6D37] accent-[#8C6D37]"
              />
              <label htmlFor="msi-check" className="text-[11px] text-[#44403C] cursor-pointer">
                Deseo aplicar para la facilidad de <strong className="text-[#8C6D37]">12 Meses Sin Intereses</strong>.
              </label>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="w-full py-3.5 bg-[#1C1917] hover:bg-[#8C6D37] text-white text-xs uppercase tracking-widest font-semibold rounded-lg transition-all flex items-center justify-center gap-2 shadow-md"
            >
              <MessageCircle className="w-4 h-4 text-[#25D366]" />
              <span>Confirmar Cita VIP por WhatsApp</span>
            </button>

            <div className="text-[10px] text-[#78716C] text-center flex items-center justify-center gap-1">
              <ShieldCheck className="w-3.5 h-3.5 text-[#B89355]" />
              <span>Tus datos son 100% privados y confidenciales.</span>
            </div>

          </form>
        )}

      </div>

    </div>
  );
};
