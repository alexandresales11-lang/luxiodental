import React, { useState } from 'react';
import { 
  INSTAGRAM_CHATS, 
  INSTAGRAM_CHATS_EN,
  WHATSAPP_CHATS, 
  WHATSAPP_CHATS_EN,
  AUDIO_TESTIMONIALS, 
  AUDIO_TESTIMONIALS_EN,
  STUDENT_CASES, 
  STUDENT_CASES_EN,
  GOOGLE_REVIEWS, 
  GOOGLE_REVIEWS_EN,
  CLINIC_INFO,
  AudioTestimonial 
} from '../data/clinicData';
import { useLanguage } from '../context/LanguageContext';
import { 
  MessageSquare, 
  Instagram, 
  Phone, 
  Volume2, 
  Play, 
  Pause, 
  GraduationCap, 
  Star, 
  ShieldCheck, 
  CheckCircle2, 
  Sparkles,
  MessageCircle,
  Clock,
  Heart,
  Share2,
  Bookmark
} from 'lucide-react';

interface SocialProofProps {
  onOpenBooking: () => void;
}

export const SocialProofHub: React.FC<SocialProofProps> = ({ onOpenBooking }) => {
  const [activeTab, setActiveTab] = useState<'whatsapp' | 'instagram' | 'audio' | 'alumnos' | 'reviews'>('whatsapp');
  const { t, language } = useLanguage();
  
  // Audio player state
  const [playingAudioId, setPlayingAudioId] = useState<string | null>(null);
  const [audioProgress, setAudioProgress] = useState<{ [id: string]: number }>({});
  const [timerInterval, setTimerInterval] = useState<any>(null);

  const whatsappList = language === 'en' ? WHATSAPP_CHATS_EN : WHATSAPP_CHATS;
  const instagramList = language === 'en' ? INSTAGRAM_CHATS_EN : INSTAGRAM_CHATS;
  const audioList = language === 'en' ? AUDIO_TESTIMONIALS_EN : AUDIO_TESTIMONIALS;
  const studentList = language === 'en' ? STUDENT_CASES_EN : STUDENT_CASES;
  const reviewsList = language === 'en' ? GOOGLE_REVIEWS_EN : GOOGLE_REVIEWS;

  const toggleAudio = (audio: AudioTestimonial) => {
    if (playingAudioId === audio.id) {
      clearInterval(timerInterval);
      setPlayingAudioId(null);
    } else {
      clearInterval(timerInterval);
      setPlayingAudioId(audio.id);
      
      const startProg = audioProgress[audio.id] || 0;
      let current = startProg >= 100 ? 0 : startProg;

      const interval = setInterval(() => {
        current += 2.5;
        if (current >= 100) {
          clearInterval(interval);
          setPlayingAudioId(null);
          setAudioProgress(prev => ({ ...prev, [audio.id]: 0 }));
        } else {
          setAudioProgress(prev => ({ ...prev, [audio.id]: current }));
        }
      }, 100);
      setTimerInterval(interval);
    }
  };

  return (
    <section id="testimonios" className="py-20 bg-[#F6F1EA]/70 border-t border-[#EAE3D9] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-[#E5D3B3] mb-3 shadow-xs">
            <ShieldCheck className="w-3.5 h-3.5 text-[#B89355]" />
            <span className="text-[11px] uppercase tracking-[0.2em] font-semibold text-[#8C6D37]">
              {t.socialProof.badge}
            </span>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif-luxury font-normal text-[#1C1917] tracking-tight">
            {t.socialProof.title}
          </h2>

          <p className="mt-3 text-base text-[#57534E] font-light">
            {t.socialProof.subtitle}
          </p>
        </div>

        {/* Categories Navigation Bar */}
        <div className="flex items-center justify-start sm:justify-center overflow-x-auto pb-4 gap-2 sm:gap-3 mb-10 no-scrollbar">
          
          <button
            onClick={() => setActiveTab('whatsapp')}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-lg text-xs sm:text-sm font-semibold tracking-wide transition-all whitespace-nowrap ${
              activeTab === 'whatsapp'
                ? 'bg-[#1C1917] text-white shadow-sm'
                : 'bg-white text-[#57534E] border border-[#E2D8CC] hover:bg-[#FAF8F5]'
            }`}
          >
            <MessageCircle className="w-4 h-4 text-[#25D366]" />
            <span>{t.socialProof.tabWhatsapp} ({whatsappList.length})</span>
          </button>

          <button
            onClick={() => setActiveTab('instagram')}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-lg text-xs sm:text-sm font-semibold tracking-wide transition-all whitespace-nowrap ${
              activeTab === 'instagram'
                ? 'bg-[#1C1917] text-white shadow-sm'
                : 'bg-white text-[#57534E] border border-[#E2D8CC] hover:bg-[#FAF8F5]'
            }`}
          >
            <Instagram className="w-4 h-4 text-[#E1306C]" />
            <span>{t.socialProof.tabInstagram} ({instagramList.length})</span>
          </button>

          <button
            onClick={() => setActiveTab('audio')}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-lg text-xs sm:text-sm font-semibold tracking-wide transition-all whitespace-nowrap ${
              activeTab === 'audio'
                ? 'bg-[#1C1917] text-white shadow-sm'
                : 'bg-white text-[#57534E] border border-[#E2D8CC] hover:bg-[#FAF8F5]'
            }`}
          >
            <Volume2 className="w-4 h-4 text-[#8C6D37]" />
            <span>{t.socialProof.tabAudio} ({audioList.length})</span>
          </button>

          <button
            onClick={() => setActiveTab('alumnos')}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-lg text-xs sm:text-sm font-semibold tracking-wide transition-all whitespace-nowrap ${
              activeTab === 'alumnos'
                ? 'bg-[#1C1917] text-white shadow-sm'
                : 'bg-white text-[#57534E] border border-[#E2D8CC] hover:bg-[#FAF8F5]'
            }`}
          >
            <GraduationCap className="w-4 h-4 text-[#B89355]" />
            <span>{t.socialProof.tabStudents} ({studentList.length})</span>
          </button>

          <button
            onClick={() => setActiveTab('reviews')}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-lg text-xs sm:text-sm font-semibold tracking-wide transition-all whitespace-nowrap ${
              activeTab === 'reviews'
                ? 'bg-[#1C1917] text-white shadow-sm'
                : 'bg-white text-[#57534E] border border-[#E2D8CC] hover:bg-[#FAF8F5]'
            }`}
          >
            <Star className="w-4 h-4 text-[#B89355] fill-current" />
            <span>{t.socialProof.tabReviews}</span>
          </button>

        </div>

        {/* TAB 1: WHATSAPP DIRECT CONVERSATIONS */}
        {activeTab === 'whatsapp' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {whatsappList.map((chat) => (
              <div key={chat.id} className="bg-white rounded-xl border border-[#E7DFD5] shadow-sm overflow-hidden flex flex-col justify-between">
                
                {/* WhatsApp Chat Header */}
                <div className="bg-[#075E54] text-white px-4 py-3 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <img 
                      src={chat.senderAvatar} 
                      alt={chat.senderName} 
                      className="w-10 h-10 rounded-full object-cover border border-white/40"
                    />
                    <div>
                      <h4 className="text-sm font-semibold leading-tight">{chat.senderName}</h4>
                      <span className="text-[11px] text-white/80">{t.socialProof.onlineStatus}</span>
                    </div>
                  </div>
                  <span className="text-[10px] bg-white/20 px-2 py-0.5 rounded text-white font-medium">
                    {t.socialProof.verifiedPatient}
                  </span>
                </div>

                {/* WhatsApp Message Bubbles */}
                <div className="p-4 space-y-3 bg-[#EFEAE2] min-h-[220px] flex flex-col justify-end text-xs">
                  {chat.messages.map((msg, idx) => (
                    <div 
                      key={idx} 
                      className={`flex ${msg.isSender ? 'justify-start' : 'justify-end'}`}
                    >
                      <div 
                        className={`max-w-[85%] rounded-lg p-3 shadow-xs relative ${
                          msg.isSender 
                            ? 'bg-white text-[#1C1917] rounded-tl-none' 
                            : 'bg-[#DCF8C6] text-[#1C1917] rounded-tr-none'
                        }`}
                      >
                        <p className="leading-relaxed">{msg.text}</p>
                        <span className="block text-[9px] text-[#8696A0] text-right mt-1">
                          {msg.time} {msg.isSender ? '✓✓' : ''}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Footer highlight */}
                <div className="bg-[#FAF8F5] p-3 border-t border-[#EAE3D9] flex items-center justify-between text-xs">
                  <span className="text-[#8C6D37] font-semibold flex items-center gap-1">
                    <Sparkles className="w-3.5 h-3.5" />
                    {chat.highlight}
                  </span>
                  <span className="text-[#78716C] text-[11px]">{chat.date}</span>
                </div>

              </div>
            ))}
          </div>
        )}

        {/* TAB 2: INSTAGRAM DIRECT CONVERSATIONS */}
        {activeTab === 'instagram' && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {instagramList.map((chat) => (
              <div key={chat.id} className="bg-white rounded-xl border border-[#E7DFD5] shadow-sm overflow-hidden flex flex-col justify-between">
                
                {/* Instagram Direct Header */}
                <div className="border-b border-[#F0EAE1] p-3.5 flex items-center justify-between bg-white">
                  <div className="flex items-center gap-2.5">
                    <div className="relative">
                      <img 
                        src={chat.senderAvatar} 
                        alt={chat.senderName} 
                        className="w-9 h-9 rounded-full object-cover ring-2 ring-[#E1306C]/40"
                      />
                      <span className="absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full bg-green-500 border border-white"></span>
                    </div>
                    <div>
                      <h4 className="text-xs font-bold text-[#1C1917]">{chat.senderName}</h4>
                      <p className="text-[10px] text-[#78716C]">{chat.senderHandle}</p>
                    </div>
                  </div>
                  <Instagram className="w-4 h-4 text-[#8C6D37]" />
                </div>

                {/* IG Messages Area */}
                <div className="p-4 space-y-3 bg-[#FAF9F7] flex-1 text-xs">
                  {chat.messages.map((m, i) => (
                    <div key={i} className={`flex ${m.isSender ? 'justify-start' : 'justify-end'}`}>
                      <div 
                        className={`max-w-[85%] rounded-2xl px-3.5 py-2 text-xs ${
                          m.isSender 
                            ? 'bg-[#EFEFEF] text-[#1C1917] rounded-bl-xs' 
                            : 'bg-[#8C6D37] text-white rounded-br-xs shadow-xs'
                        }`}
                      >
                        <p className="leading-relaxed">{m.text}</p>
                        <span className={`block text-[9px] text-right mt-1 ${m.isSender ? 'text-[#8E8E8E]' : 'text-white/80'}`}>
                          {m.time}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>

                {/* IG Action bar */}
                <div className="p-3 border-t border-[#F0EAE1] bg-white flex items-center justify-between text-xs text-[#78716C]">
                  <span className="text-[#8C6D37] font-medium text-[11px] truncate max-w-[200px]">
                    "{chat.highlight}"
                  </span>
                  <div className="flex items-center gap-2 text-[#A8A29E]">
                    <Heart className="w-3.5 h-3.5 hover:text-red-500 cursor-pointer" />
                    <Bookmark className="w-3.5 h-3.5 hover:text-[#8C6D37] cursor-pointer" />
                  </div>
                </div>

              </div>
            ))}
          </div>
        )}

        {/* TAB 3: AUDIO TESTIMONIALS (Interactive Voice Player) */}
        {activeTab === 'audio' && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {audioList.map((audio) => {
              const isPlaying = playingAudioId === audio.id;
              const progress = audioProgress[audio.id] || 0;

              return (
                <div key={audio.id} className="bg-white rounded-xl border border-[#E7DFD5] p-5 shadow-sm flex flex-col justify-between">
                  
                  <div>
                    {/* Patient profile */}
                    <div className="flex items-center gap-3 mb-4">
                      <img 
                        src={audio.avatar} 
                        alt={audio.patientName} 
                        className="w-12 h-12 rounded-full object-cover border-2 border-[#E5D3B3]"
                      />
                      <div>
                        <h4 className="text-sm font-bold text-[#1C1917]">{audio.patientName}</h4>
                        <p className="text-[11px] text-[#78716C]">{audio.age} • {audio.city}</p>
                        <span className="inline-block text-[10px] text-[#8C6D37] font-semibold bg-[#FAF5EE] px-2 py-0.5 rounded mt-0.5">
                          {audio.treatment}
                        </span>
                      </div>
                    </div>

                    {/* Interactive Voice Player UI */}
                    <div className="bg-[#F5EFEB] rounded-xl p-3.5 border border-[#E5D3B3] mb-4">
                      <div className="flex items-center gap-3">
                        {/* Play/Pause Button */}
                        <button
                          onClick={() => toggleAudio(audio)}
                          className={`w-10 h-10 rounded-full flex items-center justify-center transition-all ${
                            isPlaying 
                              ? 'bg-[#8C6D37] text-white shadow-md' 
                              : 'bg-[#1C1917] text-white hover:bg-[#8C6D37]'
                          }`}
                        >
                          {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 ml-0.5" />}
                        </button>

                        {/* Animated waveform / progress bar */}
                        <div className="flex-1">
                          <div className="flex items-center gap-1 h-7">
                            {[1, 2, 3, 4, 5, 2, 4, 1, 5, 3, 2, 4, 3, 5, 1, 3, 4].map((bar, i) => {
                              const barProgressThreshold = (i / 17) * 100;
                              const isPast = progress >= barProgressThreshold;
                              return (
                                <div
                                  key={i}
                                  className={`w-1 rounded-full transition-all duration-150 ${
                                    isPast ? 'bg-[#8C6D37]' : 'bg-[#D5C4B0]'
                                  } ${isPlaying ? `animate-wave-${(i % 5) + 1}` : ''}`}
                                  style={{ height: `${Math.max(6, bar * 5)}px` }}
                                ></div>
                              );
                            })}
                          </div>
                          <div className="flex justify-between items-center text-[10px] text-[#78716C] mt-1">
                            <span>{isPlaying ? t.socialProof.playingAudio : t.socialProof.authenticVoiceNote}</span>
                            <span className="font-semibold">{audio.duration}</span>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Audio Transcript / Quote snippet */}
                    <p className="text-xs text-[#57534E] italic leading-relaxed bg-[#FAF9F7] p-3 rounded-lg border border-[#F0EAE1]">
                      {audio.audioSimulatedText}
                    </p>
                  </div>

                  <div className="mt-4 pt-3 border-t border-[#F0EAE1] flex items-center justify-between text-[11px] text-[#78716C]">
                    <span className="flex items-center gap-1 text-[#25D366] font-medium">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      {t.socialProof.verifiedRecording}
                    </span>
                    <button 
                      onClick={onOpenBooking}
                      className="text-[#8C6D37] font-semibold hover:underline"
                    >
                      {t.socialProof.wantResult} →
                    </button>
                  </div>

                </div>
              );
            })}
          </div>
        )}

        {/* TAB 4: RESULTADOS DE ALUMNOS / LUXIO ACADEMY */}
        {activeTab === 'alumnos' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {studentList.map((student) => (
              <div key={student.id} className="bg-white rounded-xl border border-[#E7DFD5] p-6 shadow-sm flex flex-col justify-between">
                
                <div>
                  {/* Doctor badge & profile */}
                  <div className="flex items-start justify-between gap-4 mb-4">
                    <div className="flex items-center gap-3">
                      <img 
                        src={student.avatar} 
                        alt={student.studentName} 
                        className="w-12 h-12 rounded-full object-cover border-2 border-[#C8A96E]"
                      />
                      <div>
                        <h4 className="text-sm font-bold text-[#1C1917]">{student.studentName}</h4>
                        <p className="text-xs text-[#78716C]">{student.clinicCity}</p>
                      </div>
                    </div>
                    <span className="inline-flex items-center gap-1 text-[10px] uppercase font-bold text-[#8C6D37] bg-[#FAF5EE] px-2.5 py-1 rounded-sm border border-[#E5D3B3]">
                      <GraduationCap className="w-3.5 h-3.5" />
                      {t.socialProof.certifiedLuxio}
                    </span>
                  </div>

                  {/* Certification title */}
                  <p className="text-xs font-semibold text-[#8C6D37] mb-3">
                    {student.certification}
                  </p>

                  {/* Clinical result image completed by the student following Luxio protocols */}
                  <div className="relative rounded-lg overflow-hidden mb-4 aspect-[16/9] border border-[#E5D3B3]">
                    <img 
                      src={student.patientResultImg} 
                      alt={`Caso clínico por ${student.studentName}`} 
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute bottom-2 left-2 bg-black/75 text-white text-[10px] px-2 py-0.5 rounded font-medium">
                      {t.socialProof.realPatientCase}
                    </div>
                  </div>

                  <p className="text-xs text-[#57534E] leading-relaxed mb-3">
                    {student.caseDescription}
                  </p>

                  <blockquote className="text-xs italic text-[#78716C] border-l-2 border-[#C8A96E] pl-3 py-1 bg-[#FAF8F5]">
                    "{student.quote}"
                  </blockquote>
                </div>

                <div className="mt-4 pt-3 border-t border-[#F0EAE1] text-[11px] text-[#78716C] flex items-center justify-between">
                  <span>{t.socialProof.replicatedExcellence}</span>
                  <span className="font-semibold text-[#1C1917]">{t.socialProof.standardPolanco}</span>
                </div>

              </div>
            ))}
          </div>
        )}

        {/* TAB 5: GOOGLE VERIFIED REVIEWS */}
        {activeTab === 'reviews' && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {reviewsList.map((rev) => (
              <div key={rev.id} className="bg-white rounded-xl border border-[#E7DFD5] p-6 shadow-sm flex flex-col justify-between">
                
                <div>
                  {/* Google Star Rating */}
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-1 text-[#B89355]">
                      {[...Array(rev.rating)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-current" />
                      ))}
                    </div>
                    <span className="text-[10px] text-[#78716C]">{rev.date}</span>
                  </div>

                  <p className="text-xs sm:text-sm text-[#44403C] leading-relaxed mb-4">
                    "{rev.comment}"
                  </p>
                </div>

                <div className="pt-4 border-t border-[#F0EAE1] flex items-center gap-3">
                  <img 
                    src={rev.avatar} 
                    alt={rev.name} 
                    className="w-10 h-10 rounded-full object-cover border border-[#E5D3B3]"
                  />
                  <div>
                    <h4 className="text-xs font-bold text-[#1C1917] flex items-center gap-1">
                      {rev.name}
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#25D366]" />
                    </h4>
                    <p className="text-[10px] text-[#8C6D37] font-medium">{rev.service}</p>
                  </div>
                </div>

              </div>
            ))}
          </div>
        )}

        {/* Bottom Conversion Banner inside Social Proof */}
        <div className="mt-12 max-w-4xl mx-auto bg-white rounded-xl border border-[#E5D3B3] p-6 sm:p-8 text-center shadow-xs">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
            <div className="text-center sm:text-left">
              <h3 className="text-xl sm:text-2xl font-serif-luxury font-medium text-[#1C1917]">
                {t.socialProof.bottomBannerTitle}
              </h3>
              <p className="text-xs sm:text-sm text-[#57534E] mt-1">
                {t.socialProof.bottomBannerSubtitle}
              </p>
            </div>
            <button
              onClick={onOpenBooking}
              className="px-6 py-3.5 bg-[#1C1917] hover:bg-[#8C6D37] text-white text-xs uppercase tracking-widest font-semibold rounded-md transition-colors whitespace-nowrap shadow-sm"
            >
              {t.socialProof.bottomBannerCta}
            </button>
          </div>
        </div>

      </div>
    </section>
  );
};
