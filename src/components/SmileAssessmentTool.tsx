import React, { useState } from 'react';
import { SMILE_TEST_QUESTIONS, CLINIC_INFO } from '../data/clinicData';
import { Sparkles, ArrowRight, RotateCcw, CheckCircle2, MessageCircle, ShieldCheck, Crown } from 'lucide-react';

interface SmileAssessmentProps {
  onOpenBooking: () => void;
}

export const SmileAssessmentTool: React.FC<SmileAssessmentProps> = ({ onOpenBooking }) => {
  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState<{ [key: string]: string }>({});
  const [isCompleted, setIsCompleted] = useState(false);

  const handleSelectOption = (questionId: string, value: string) => {
    const nextAnswers = { ...answers, [questionId]: value };
    setAnswers(nextAnswers);

    if (currentStep < SMILE_TEST_QUESTIONS.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      setIsCompleted(true);
    }
  };

  const handleReset = () => {
    setAnswers({});
    setCurrentStep(0);
    setIsCompleted(false);
  };

  const getRecommendation = () => {
    const goal = answers['goal'] || '';
    if (goal === 'blanqueamiento') {
      return {
        title: "Protocolo de Lentes Cerámicos Ultrafinos BL1",
        description: "Recomendamos carillas feldespáticas 'No-Prep' de 0.2mm con máxima translucidez para alcanzar un blanco puro y brillante sin desgastar tu esmalte original.",
        badge: "Mínima Invasión",
        timeEst: "2 Citas (48 Horas)"
      };
    } else if (goal === 'diastemas') {
      return {
        title: "Cierre Estético de Diastemas y Armonización",
        description: "Diseño digital 3D para cerrar los espacios interdentales y alinear el eje facial con proporciones áureas personalizadas.",
        badge: "Armonía Facial",
        timeEst: "2 Citas"
      };
    } else {
      return {
        title: "Diseño Digital de Sonrisa Completo E-Max VIP",
        description: "Rehabilitación estética total con carillas de disilicato de litio E-Max de alta resistencia para perfeccionar forma, color, textura y curvatura de sonrisa.",
        badge: "Transformación Total",
        timeEst: "2 a 3 Citas"
      };
    }
  };

  const handleSendToWhatsApp = () => {
    const rec = getRecommendation();
    const text = encodeURIComponent(
      `¡Hola Luxio Dental Polanco! Completé mi Evaluación de Sonrisa en su web:\n\n` +
      `• Objetivo: ${answers['goal'] || 'Alta Estética'}\n` +
      `• Piezas de interés: ${answers['pieces'] || 'Evaluación en clínica'}\n` +
      `• Plazo: ${answers['timeline'] || 'Pronto'}\n` +
      `• Diagnóstico sugerido: ${rec.title}\n\n` +
      `Me gustaría agendar mi valoración y mock-up 3D en Presidente Masaryk.`
    );
    window.open(`https://wa.me/${CLINIC_INFO.whatsappClean}?text=${text}`, '_blank');
  };

  const currentQ = SMILE_TEST_QUESTIONS[currentStep];
  const progressPercent = ((currentStep + 1) / SMILE_TEST_QUESTIONS.length) * 100;

  return (
    <section id="evaluacion-sonrisa" className="py-20 bg-white border-t border-[#EAE3D9] relative">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FAF5EE] border border-[#E5D3B3] mb-3">
            <Sparkles className="w-3.5 h-3.5 text-[#B89355]" />
            <span className="text-[11px] uppercase tracking-[0.2em] font-semibold text-[#8C6D37]">
              Evaluación Digital en 60 Segundos
            </span>
          </div>

          <h2 className="text-3xl sm:text-4xl font-serif-luxury font-normal text-[#1C1917] tracking-tight">
            Descubre el Tratamiento Ideal para Tu Rostro.
          </h2>

          <p className="mt-2 text-sm text-[#57534E] font-light">
            Responde 3 breves preguntas para recibir una recomendación estética personalizada por nuestros especialistas.
          </p>
        </div>

        {/* Quiz Container Card */}
        <div className="bg-[#FAF8F5] rounded-2xl border border-[#E7DFD5] p-6 sm:p-10 shadow-xs relative">
          
          {!isCompleted ? (
            <div>
              {/* Progress bar */}
              <div className="mb-8">
                <div className="flex justify-between items-center text-xs text-[#78716C] mb-2 font-medium">
                  <span>Paso {currentStep + 1} de {SMILE_TEST_QUESTIONS.length}</span>
                  <span>{Math.round(progressPercent)}% Completado</span>
                </div>
                <div className="w-full h-1.5 bg-[#EAE3D9] rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-[#8C6D37] transition-all duration-300 rounded-full"
                    style={{ width: `${progressPercent}%` }}
                  ></div>
                </div>
              </div>

              {/* Question */}
              <h3 className="text-xl sm:text-2xl font-serif-luxury text-[#1C1917] font-medium mb-6 text-center">
                {currentQ.question}
              </h3>

              {/* Options Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {currentQ.options.map((opt, i) => (
                  <button
                    key={i}
                    onClick={() => handleSelectOption(currentQ.id, opt.label)}
                    className="p-4 rounded-xl text-left bg-white border border-[#E2D8CC] hover:border-[#8C6D37] hover:bg-[#FAF5EE] transition-all group flex items-center justify-between shadow-2xs"
                  >
                    <span className="text-xs sm:text-sm font-medium text-[#1C1917] group-hover:text-[#8C6D37]">
                      {opt.label}
                    </span>
                    <ArrowRight className="w-4 h-4 text-[#A8A29E] group-hover:text-[#8C6D37] group-hover:translate-x-1 transition-all shrink-0 ml-2" />
                  </button>
                ))}
              </div>

              {/* Back button if past step 0 */}
              {currentStep > 0 && (
                <div className="mt-6 flex justify-start">
                  <button
                    onClick={() => setCurrentStep(currentStep - 1)}
                    className="text-xs text-[#78716C] hover:text-[#1C1917] flex items-center gap-1"
                  >
                    ← Volver a la pregunta anterior
                  </button>
                </div>
              )}
            </div>
          ) : (
            /* COMPLETED SUMMARY SCREEN */
            <div className="text-center animate-in fade-in duration-300">
              
              <div className="w-14 h-14 rounded-full bg-[#FAF5EE] border border-[#E5D3B3] text-[#8C6D37] mx-auto flex items-center justify-center mb-4">
                <Crown className="w-7 h-7 text-[#B89355]" />
              </div>

              <span className="text-[11px] uppercase tracking-widest font-bold text-[#8C6D37] bg-[#FAF5EE] px-3 py-1 rounded-full border border-[#E5D3B3]">
                {getRecommendation().badge}
              </span>

              <h3 className="text-2xl sm:text-3xl font-serif-luxury font-medium text-[#1C1917] mt-3 mb-2">
                {getRecommendation().title}
              </h3>

              <p className="text-xs sm:text-sm text-[#57534E] max-w-lg mx-auto leading-relaxed mb-6">
                {getRecommendation().description}
              </p>

              {/* Summary of selections */}
              <div className="bg-white rounded-xl p-4 border border-[#EAE3D9] max-w-md mx-auto mb-6 text-xs text-left space-y-2">
                <div className="flex justify-between py-1 border-b border-[#F5EFEB]">
                  <span className="text-[#78716C]">Tu Enfoque:</span>
                  <span className="font-semibold text-[#1C1917]">{answers['goal']}</span>
                </div>
                <div className="flex justify-between py-1 border-b border-[#F5EFEB]">
                  <span className="text-[#78716C]">Piezas estimadas:</span>
                  <span className="font-semibold text-[#1C1917]">{answers['pieces']}</span>
                </div>
                <div className="flex justify-between py-1">
                  <span className="text-[#78716C]">Tiempo sugerido:</span>
                  <span className="font-semibold text-[#8C6D37]">{getRecommendation().timeEst}</span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row items-center justify-center gap-3 max-w-md mx-auto">
                <button
                  onClick={handleSendToWhatsApp}
                  className="w-full sm:w-auto flex-1 py-3.5 px-6 bg-[#1C1917] hover:bg-[#8C6D37] text-white text-xs uppercase tracking-widest font-semibold rounded-md transition-all flex items-center justify-center gap-2 shadow-sm"
                >
                  <MessageCircle className="w-4 h-4 text-[#25D366]" />
                  <span>Enviar Diagnóstico a WhatsApp</span>
                </button>

                <button
                  onClick={handleReset}
                  className="p-3.5 text-[#78716C] hover:text-[#1C1917] border border-[#E2D8CC] rounded-md bg-white hover:bg-[#FAF8F5]"
                  title="Reiniciar Evaluación"
                >
                  <RotateCcw className="w-4 h-4" />
                </button>
              </div>

              <p className="text-[11px] text-[#78716C] mt-4">
                *Diagnóstico preliminar. La confirmación clínica se realiza mediante escáner intraoral 3D en nuestra clínica de Masaryk.
              </p>

            </div>
          )}

        </div>

      </div>
    </section>
  );
};
