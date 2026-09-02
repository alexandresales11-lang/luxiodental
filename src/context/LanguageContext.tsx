import React, { createContext, useContext, useState, useEffect } from 'react';

export type Language = 'es' | 'en';

export interface Translations {
  // Navigation
  nav: {
    veneers: string;
    beforeAfter: string;
    socialProof: string;
    msi: string;
    experience: string;
    location: string;
    whatsappVip: string;
    bookAppointment: string;
    simulateSmile: string;
    bookVipConsultation: string;
    tagline: string;
  };
  // Hero
  hero: {
    topBadge: string;
    headlineMain: string;
    headlineHighlight: string;
    subheadline: string;
    subheadlineBold: string;
    subheadlineRest: string;
    tagNoPrep: string;
    tagCeramics: string;
    tagMsi: string;
    ctaBook: string;
    ctaWhatsapp: string;
    ctaSimulate: string;
    ratingText: string;
    verifiedReviews: string;
    addressShort: string;
    caseRealBadge: string;
    caseRealDesc: string;
    seeBeforeAfter: string;
    promoBadge: string;
    msiTitle: string;
    msiDesc: string;
    calcInvestment: string;
  };
  // Stats
  stats: {
    stars: string;
    googleReviews: string;
    smilesTransformed: string;
    smilesSubtitle: string;
    ceramicPurity: string;
    ceramicSubtitle: string;
    polancoLocation: string;
    polancoAddress: string;
  };
  // Experience / Pillars
  experience: {
    badge: string;
    title: string;
    description: string;
    subtitle: string;
    pillar1Title: string;
    pillar1Desc: string;
    pillar2Title: string;
    pillar2Desc: string;
    pillar3Title: string;
    pillar3Desc: string;
    pillar4Title: string;
    pillar4Desc: string;
    guaranteeTag: string;
    specSpecialtyBadge: string;
    specTitle: string;
    specDesc: string;
    specCta: string;
    resinsTitle: string;
    resins1: string;
    resins2: string;
    resins3: string;
    resins4: string;
    porcelainBadge: string;
    porcelainTitle: string;
    porcelain1: string;
    porcelain2: string;
    porcelain3: string;
    porcelain4: string;
    pillars: {
      number: string;
      title: string;
      description: string;
    }[];
    bannerTitle: string;
    bannerDesc: string;
    bannerCta: string;
  };
  // Before & After
  beforeAfter: {
    badge: string;
    title: string;
    description: string;
    subtitle: string;
    dragHint: string;
    initialState: string;
    finalResult: string;
    quoteWhatsapp: string;
    bookInPerson: string;
    slideInstruction: string;
    beforeLabel: string;
    afterLabel: string;
    consultCaseBtn: string;
    treatmentDetails: string;
    piecesLabel: string;
    materialLabel: string;
    shadeLabel: string;
    sessionsLabel: string;
    cases: {
      id: string;
      title: string;
      category: string;
      tag: string;
      description: string;
      details: {
        pieces: string;
        material: string;
        shade: string;
        sessions: string;
      };
    }[];
  };
  // Social Proof
  socialProof: {
    badge: string;
    title: string;
    description: string;
    subtitle: string;
    tabWhatsapp: string;
    tabInstagram: string;
    tabAudio: string;
    tabStudents: string;
    tabAcademy: string;
    tabGoogle: string;
    tabReviews: string;
    onlineStatus: string;
    playingAudio: string;
    authenticVoiceNote: string;
    audioPlaying: string;
    audioListen: string;
    audioTranscription: string;
    verifiedRecording: string;
    wantResult: string;
    certifiedLuxio: string;
    realPatientCase: string;
    replicatedExcellence: string;
    standardPolanco: string;
    academyBadge: string;
    academyCertLabel: string;
    googleRatingSubtitle: string;
    verifiedPatient: string;
    bottomBannerTitle: string;
    bottomBannerSubtitle: string;
    bottomBannerCta: string;
    ctaSchedule: string;
    ctaScheduleSub: string;
    ctaBtn: string;
  };
  // Financing
  financing: {
    badge: string;
    title: string;
    description: string;
    zeroInterest: string;
    step1Title: string;
    piecesText: string;
    recommended: string;
    minPieces: string;
    maxPieces: string;
    selectedPieces: string;
    includedTitle: string;
    included1: string;
    included2: string;
    included3: string;
    included4: string;
    monthlyEstTitle: string;
    monthly12Fixed: string;
    perMonth: string;
    totalInvestmentApprox: string;
    plan6Months: string;
    acceptedCards: string;
    applyWhatsappBtn: string;
    orInPersonBtn: string;
  };
  // Smile Test
  smileTest: {
    badge: string;
    title: string;
    description: string;
    stepIndicator: string;
    resultsTitle: string;
    resultsSub: string;
    idealProtocol: string;
    estimatedTime: string;
    includesNotice: string;
    sendWhatsappBtn: string;
    scheduleInPersonBtn: string;
    retakeBtn: string;
  };
  // Location & FAQ
  location: {
    badge: string;
    title: string;
    description: string;
    addressHeader: string;
    addressValue: string;
    valetHeader: string;
    valetDesc: string;
    scheduleHeader: string;
    scheduleDesc: string;
    openGoogleMaps: string;
    openWaze: string;
    faqBadge: string;
    faqTitle: string;
    stillQuestions: string;
    talkConcierge: string;
  };
  // Booking Modal
  booking: {
    conciergeBadge: string;
    title: string;
    subtitle: string;
    fullNameLabel: string;
    fullNamePlaceholder: string;
    phoneLabel: string;
    phonePlaceholder: string;
    treatmentLabel: string;
    optVeneersEmax: string;
    optNoPrep: string;
    optFullSmile: string;
    optGeneralConsult: string;
    scheduleLabel: string;
    optMorning: string;
    optAfternoon: string;
    optSaturday: string;
    msiCheckLabel: string;
    submitBtn: string;
    submittingBtn: string;
    guaranteeNotice: string;
  };
  // Footer
  footer: {
    tagline: string;
    description: string;
    specialtiesTitle: string;
    specVeneers: string;
    specNoPrep: string;
    specDigitalDesign: string;
    specFinancing: string;
    specBeforeAfter: string;
    locationContactTitle: string;
    bookBtn: string;
    medicalBadge: string;
    rights: string;
    privacy: string;
    terms: string;
    floatingWhatsapp: string;
  };
}

export const TRANSLATIONS: Record<Language, Translations> = {
  es: {
    nav: {
      veneers: "Carillas de Lujo",
      beforeAfter: "Antes & Después",
      socialProof: "Prueba Social",
      msi: "12 MSI",
      experience: "Experiencia Luxio",
      location: "Ubicación",
      whatsappVip: "WhatsApp VIP",
      bookAppointment: "Agendar Cita",
      simulateSmile: "Simular Mi Sonrisa 3D",
      bookVipConsultation: "Agendar Valoración VIP",
      tagline: "Aesthetic Experience",
    },
    hero: {
      topBadge: "Clínica de Alta Estética Dental • Polanco CDMX",
      headlineMain: "Transformamos tu Sonrisa en una ",
      headlineHighlight: "Obra de Arte.",
      subheadline: "Especialistas en ",
      subheadlineBold: "Carillas Dentales de Porcelana Ultrafina",
      subheadlineRest: " y diseño de sonrisa digital personalizado con los mejores materiales del mundo.",
      tagNoPrep: "Técnica Sin Desgaste (No-Prep)",
      tagCeramics: "Cerámica Suiza & E-Max",
      tagMsi: "12 Meses Sin Intereses",
      ctaBook: "Agendar Valoración VIP",
      ctaWhatsapp: "WhatsApp Directo",
      ctaSimulate: "Simular mi Sonrisa 3D",
      ratingText: "5.0",
      verifiedReviews: "(+380 Opiniones Verificadas)",
      addressShort: "Presidente Masaryk 134, Polanco",
      caseRealBadge: "Caso Real • Carillas E-Max",
      caseRealDesc: "Tratamiento completo en 2 sesiones sin dolor",
      seeBeforeAfter: "Ver antes y después →",
      promoBadge: "Facilidades Exclusivas",
      msiTitle: "MSI",
      msiDesc: "Difiere tu diseño de sonrisa a 12 meses sin intereses con tarjetas participantes.",
      calcInvestment: "Calcular Mi Inversión",
    },
    stats: {
      stars: "5.0 Estrellas",
      googleReviews: "+380 Reseñas Google",
      smilesTransformed: "+1,500 Sonrisas",
      smilesSubtitle: "Transformadas con Éxito",
      ceramicPurity: "100% Cerámica",
      ceramicSubtitle: "E-Max & Feldespática Suiza",
      polancoLocation: "Polanco CDMX",
      polancoAddress: "Presidente Masaryk 134",
    },
    experience: {
      badge: "Estándar Internacional de Lujo",
      title: "Por Qué Elegir Luxio Dental Polanco.",
      description: "Combinamos el arte de la escultura dental con tecnología 3D de punta para transformar tu sonrisa sin comprometer tu salud biológica.",
      subtitle: "Combinamos el arte de la escultura dental con tecnología 3D de punta para transformar tu sonrisa sin comprometer tu salud biológica.",
      pillar1Title: "Escaneo Digital 3D sin Molestias",
      pillar1Desc: "Olvídate de las pastas tradicionales. Mapeamos tu cavidad oral con escáneres ópticos HD de precisión microscópica.",
      pillar2Title: "Porcelana Suiza & Alemana Ultrafina",
      pillar2Desc: "Cerámica feldespática y disilicato de litio biocompatible de 0.2 a 0.4mm con translucidez óptica natural idéntica al esmalte.",
      pillar3Title: "Técnica No-Prep / Cero Desgaste",
      pillar3Desc: "Preservamos la estructura biológica de tus dientes originales con técnicas de adhesión molecular de última generación.",
      pillar4Title: "Experiencia VIP en Presidente Masaryk",
      pillar4Desc: "Gabinete privado, ambiente sensorial relajante, café de autor y atención concierge exclusiva de Polanco.",
      guaranteeTag: "Garantía de Satisfacción 100%",
      specSpecialtyBadge: "Diferencia Clínica Fundamental",
      specTitle: "¿Resina Compuesta o Porcelana Pura?",
      specDesc: "Conoce por qué las carillas de porcelana suiza representan la máxima cumbre de la estética dental duradera.",
      specCta: "Consultar mi caso con un especialista",
      resinsTitle: "Resinas Compuestas Convencionales",
      resins1: "Material poroso que absorbe pigmentos (café, vino, tabaco)",
      resins2: "Durabilidad limitada (requiere pulido cada 6 a 12 meses)",
      resins3: "Riesgo de fractura o pérdida de brillo con el tiempo",
      resins4: "Aspecto artificial o monocolor sin translucidez óptica",
      porcelainBadge: "Estándar Luxio",
      porcelainTitle: "Porcelana & Cerámica Pura E-Max",
      porcelain1: "Superficie vítrea impenetrable que nunca cambia de color",
      porcelain2: "Durabilidad clínica superior comprobada de más de 15-20 años",
      porcelain3: "Resistencia a la flexión similar o superior al esmalte natural",
      porcelain4: "Translucidez óptica tridimensional idéntica al diente natural",
      pillars: [
        {
          number: "01",
          title: "Escaneo Digital 3D sin Molestias",
          description: "Olvídate de las pastas tradicionales. Mapeamos tu cavidad oral con escáneres ópticos HD de precisión microscópica.",
        },
        {
          number: "02",
          title: "Porcelana Suiza & Alemana Ultrafina",
          description: "Cerámica feldespática y disilicato de litio biocompatible de 0.2 a 0.4mm con translucidez óptica natural idéntica al esmalte.",
        },
        {
          number: "03",
          title: "Técnica No-Prep / Cero Desgaste",
          description: "Preservamos la estructura biológica de tus dientes originales con técnicas de adhesión molecular de última generación.",
        },
        {
          number: "04",
          title: "Experiencia VIP en Presidente Masaryk",
          description: "Gabinete privado, ambiente sensorial relajante, café de autor y atención concierge exclusiva de Polanco.",
        }
      ],
      bannerTitle: "¿Listo para experimentar el estándar Luxio en Polanco?",
      bannerDesc: "Agenda una consulta diagnóstica que incluye escaneo 3D y simulación estética digital sin costo de compromiso.",
      bannerCta: "Agendar Cita Exclusiva",
    },
    beforeAfter: {
      badge: "Galería de Transformaciones Reales",
      title: "Resultados que Hablan por Sí Mismos.",
      description: "Desliza el cursor para comparar el antes y después de casos tratados exclusivamente por nuestros especialistas en Polanco.",
      subtitle: "Desliza el cursor para comparar el antes y después de casos tratados exclusivamente por nuestros especialistas en Polanco.",
      dragHint: "Arrastra el deslizador central para comparar",
      initialState: "Estado Inicial",
      finalResult: "Resultado Final",
      quoteWhatsapp: "Cotizar este caso en WhatsApp",
      bookInPerson: "Agendar Valoración Presencial",
      slideInstruction: "Desliza la barra para ver el Antes y Después",
      beforeLabel: "Antes",
      afterLabel: "Después",
      consultCaseBtn: "Consultar Caso en WhatsApp",
      treatmentDetails: "Ficha Técnica del Tratamiento",
      piecesLabel: "Piezas tratadas:",
      materialLabel: "Material:",
      shadeLabel: "Tonalidad lograda:",
      sessionsLabel: "Tiempo de tratamiento:",
      cases: [
        {
          id: "case-1",
          title: "Diseño de Sonrisa Completo E-Max",
          category: "Carillas de Porcelana",
          tag: "Caso Estrella",
          description: "Corrección de apiñamiento leve, bordes desgastados y tonalidad amarillenta mediante 10 carillas de cerámica ultrafina de alta translucidez.",
          details: {
            pieces: "10 Carillas Superiores",
            material: "Disilicato de Litio E-Max",
            shade: "Blanqueamiento BL1 Natural",
            sessions: "2 Citas (48 Horas)",
          },
        },
        {
          id: "case-2",
          title: "Cierre de Diastemas y Armonización Facial",
          category: "Lentes de Contacto Cerámicos",
          tag: "Mínima Invasión",
          description: "Cierre de espacios interdentales en zona anterior sin necesidad de desgaste dental, preservando el esmalte 100% natural.",
          details: {
            pieces: "8 Lentes de Contacto",
            material: "Cerámica Feldespática Artesanal",
            shade: "BL2 Translúcido",
            sessions: "2 Citas",
          },
        },
        {
          id: "case-3",
          title: "Rejuvenecimiento de Sonrisa y Microtexturas",
          category: "Carillas de Alta Gama",
          tag: "Rejuvenecimiento",
          description: "Restauración de longitud dental perdida por bruxismo y corrección de plano oclusal con naturalidad mimética inigualable.",
          details: {
            pieces: "12 Carillas Superiores e Inferiores",
            material: "Porcelana Estratificada Suiza",
            shade: "B1 Premium Natural",
            sessions: "3 Citas",
          },
        },
        {
          id: "case-4",
          title: "Transformación Ultra-Natural sin Talla",
          category: "Lentes Cerámicos",
          tag: "Sin Desgaste",
          description: "Diseño digital 3D guiado por el rostro para conseguir una sonrisa simétrica, armónica y deslumbrante.",
          details: {
            pieces: "10 Carillas",
            material: "Cerámica Feldespática 0.3mm",
            shade: "BL1 Extra White Gloss",
            sessions: "2 Citas",
          },
        },
      ],
    },
    socialProof: {
      badge: "Comunidad y Testimonios Reales",
      title: "La Voz de Quienes Ya Sonríen con Luxio.",
      description: "Mensajes reales compartidos por pacientes VIP, notas de voz, casos de éxito de odontólogos egresados de nuestra academia y reseñas certificadas.",
      subtitle: "Mensajes reales compartidos por pacientes VIP, notas de voz, casos de éxito de odontólogos egresados de nuestra academia y reseñas certificadas.",
      tabWhatsapp: "Chats WhatsApp",
      tabInstagram: "Mensajes Instagram",
      tabAudio: "Notas de Audio",
      tabStudents: "Casos de Alumnos",
      tabAcademy: "Luxio Academy",
      tabGoogle: "Reseñas Google 5.0★",
      tabReviews: "Opiniones Google",
      onlineStatus: "en línea",
      playingAudio: "Reproduciendo audio...",
      authenticVoiceNote: "Nota de voz auténtica",
      audioPlaying: "Reproduciendo audio...",
      audioListen: "Escuchar nota de voz de paciente real",
      audioTranscription: "Transcripción del testimonio en audio:",
      verifiedRecording: "Grabación verificada",
      wantResult: "Quiero este resultado →",
      certifiedLuxio: "Certificado Luxio",
      realPatientCase: "Caso de paciente real",
      replicatedExcellence: "Excelencia clínica replicada",
      standardPolanco: "Estándar Masaryk Polanco",
      academyBadge: "Luxio Academy • Red de Excelencia",
      academyCertLabel: "Certificación Oficial:",
      googleRatingSubtitle: "Puntuación de 5.0 estrellas sobre 5 en Google Maps Polanco",
      verifiedPatient: "Paciente Verificado",
      bottomBannerTitle: "¿Listo para ser nuestro próximo caso de éxito?",
      bottomBannerSubtitle: "Agenda tu cita de valoración en Presidente Masaryk con facilidades a 12 MSI.",
      bottomBannerCta: "Agendar Valoración VIP",
      ctaSchedule: "¿Te gustaría vivir una experiencia similar?",
      ctaScheduleSub: "Nuestros especialistas evalúan tu sonrisa en Polanco con privacidad total.",
      ctaBtn: "Agendar Mi Cita VIP",
    },
    financing: {
      badge: "Facilidades de Pago Polanco",
      title: "Tu Sonrisa Soñada a 12 Meses Sin Intereses.",
      description: "Invierte en tu mejor carta de presentación con mensualidades cómodas y fijas sin costo de financiamiento.",
      zeroInterest: "0% Tasa de Interés",
      step1Title: "1. Selecciona el número aproximado de piezas dentales:",
      piecesText: "piezas",
      recommended: "(Recomendado)",
      minPieces: "2 piezas mín.",
      maxPieces: "20 piezas máx.",
      selectedPieces: "Carillas seleccionadas",
      includedTitle: "Todo Incluido en la Experiencia Luxio:",
      included1: "Escaneo Intraoral 3D HD",
      included2: "Diseño Digital DSD y Mock-up",
      included3: "Porcelana E-Max / Feldespática",
      included4: "Garantía clínica por escrito",
      monthlyEstTitle: "Tu Mensualidad Estimada",
      monthly12Fixed: "12 Pagos Fijos de",
      perMonth: "MXN/mes",
      totalInvestmentApprox: "Inversión Total aprox:",
      plan6Months: "A 6 meses:",
      acceptedCards: "Aceptamos todas las tarjetas bancarias: AMEX, BBVA, Santander, Citibanamex, Banorte, HSBC.",
      applyWhatsappBtn: "Aplicar para 12 MSI por WhatsApp",
      orInPersonBtn: "O agendar valoración presencial →",
    },
    smileTest: {
      badge: "Simulador de Sonrisa en 60 Segundos",
      title: "Descubre el Tratamiento Ideal para Ti.",
      description: "Responde 3 preguntas rápidas para que nuestros especialistas preparen tu propuesta estética personalizada.",
      stepIndicator: "Paso {current} de {total}",
      resultsTitle: "¡Tu Diagnóstico Estético Inicial está Listo!",
      resultsSub: "Con base en tus respuestas, este es el protocolo clínico más recomendado:",
      idealProtocol: "Protocolo Clínico Sugerido:",
      estimatedTime: "Tiempo Estimado:",
      includesNotice: "Incluye escaneo intraoral 3D, diseño digital de sonrisa y prueba estética mock-up.",
      sendWhatsappBtn: "Enviar Diagnóstico a WhatsApp VIP",
      scheduleInPersonBtn: "Agendar Valoración Presencial en Masaryk",
      retakeBtn: "Repetir Evaluación",
    },
    location: {
      badge: "Ubicación Exclusiva",
      title: "Presidente Masaryk 134, Polanco.",
      description: "En la avenida más prestigiosa de América Latina. Una clínica diseñada para ofrecerte máxima privacidad y confort.",
      addressHeader: "Dirección & Concierge",
      addressValue: "Presidente Masaryk 134, Polanco V Secc, Miguel Hidalgo, 11560 Ciudad de México, CDMX.",
      valetHeader: "Servicio de Valet Parking",
      valetDesc: "Estacionamiento privado con valet cortesía exclusiva para nuestros pacientes.",
      scheduleHeader: "Horarios de Atención",
      scheduleDesc: "Lunes a Viernes: 9:00 AM – 8:00 PM\nSábados: 9:00 AM – 3:00 PM\n(Atención personalizada previa cita)",
      openGoogleMaps: "Abrir en Google Maps",
      openWaze: "Abrir en Waze",
      faqBadge: "Preguntas Frecuentes",
      faqTitle: "Resolvemos tus Dudas.",
      stillQuestions: "¿Tienes una pregunta específica sobre tu caso?",
      talkConcierge: "Hablar con nuestro Concierge por WhatsApp",
    },
    booking: {
      conciergeBadge: "Atención Concierge Polanco",
      title: "Agenda tu Valoración VIP",
      subtitle: "Presidente Masaryk 134 • Escaneo 3D y Prueba Estética Incluida",
      fullNameLabel: "Nombre Completo *",
      fullNamePlaceholder: "Ej. Valeria Mendoza",
      phoneLabel: "WhatsApp / Teléfono *",
      phonePlaceholder: "Ej. +52 55 1234 5678",
      treatmentLabel: "Tratamiento de Interés",
      optVeneersEmax: "Carillas de Porcelana E-Max",
      optNoPrep: "Lentes de Contacto Sin Desgaste (No-Prep)",
      optFullSmile: "Diseño Completo de Sonrisa 3D",
      optGeneralConsult: "Valoración Diagnóstica General",
      scheduleLabel: "Horario Preferido para Cita",
      optMorning: "Por la Mañana (9:00 AM - 1:00 PM)",
      optAfternoon: "Por la Tarde (2:00 PM - 7:00 PM)",
      optSaturday: "Sábado Matutino (9:00 AM - 2:00 PM)",
      msiCheckLabel: "Deseo diferir mi tratamiento con 12 Meses Sin Intereses (MSI)",
      submitBtn: "Confirmar Cita por WhatsApp VIP",
      submittingBtn: "Abriendo WhatsApp Concierge...",
      guaranteeNotice: "Tus datos se encuentran 100% protegidos bajo secreto profesional y privacidad de grado médico.",
    },
    footer: {
      tagline: "Aesthetic Experience",
      description: "Expertos en Alta Estética dental personalizada con la última tecnología y el mejor material del Mundo en Presidente Masaryk, Polanco, CDMX.",
      specialtiesTitle: "Especialidades",
      specVeneers: "Carillas de Porcelana E-Max",
      specNoPrep: "Lentes de Contacto No-Prep",
      specDigitalDesign: "Diseño Digital de Sonrisa 3D",
      specFinancing: "Financiamiento 12 MSI",
      specBeforeAfter: "Casos Antes y Después",
      locationContactTitle: "Ubicación & Contacto",
      bookBtn: "Agendar Cita en Masaryk",
      medicalBadge: "Clínica Certificada de Alta Estética Dental • Polanco, Ciudad de México",
      rights: "Todos los derechos reservados. Luxio Dental Aesthetic Experience.",
      privacy: "Aviso de Privacidad",
      terms: "Términos del Servicio",
      floatingWhatsapp: "WhatsApp VIP Polanco",
    }
  },
  en: {
    nav: {
      veneers: "Luxury Veneers",
      beforeAfter: "Before & After",
      socialProof: "Social Proof",
      msi: "12 MSI Financing",
      experience: "Luxio Experience",
      location: "Location",
      whatsappVip: "WhatsApp VIP",
      bookAppointment: "Book Visit",
      simulateSmile: "Simulate 3D Smile",
      bookVipConsultation: "Book VIP Consultation",
      tagline: "Aesthetic Experience",
    },
    hero: {
      topBadge: "High Aesthetic Dental Clinic • Polanco Mexico City",
      headlineMain: "We Transform Your Smile into a ",
      headlineHighlight: "Work of Art.",
      subheadline: "Specialists in ",
      subheadlineBold: "Ultra-Thin Porcelain Dental Veneers",
      subheadlineRest: " and personalized digital smile design using the finest materials in the world.",
      tagNoPrep: "No-Prep Technique (Zero Grinding)",
      tagCeramics: "Swiss Ceramic & E-Max",
      tagMsi: "12 Interest-Free Months",
      ctaBook: "Book VIP Consultation",
      ctaWhatsapp: "Direct WhatsApp",
      ctaSimulate: "Simulate My 3D Smile",
      ratingText: "5.0",
      verifiedReviews: "(+380 Verified Reviews)",
      addressShort: "Presidente Masaryk 134, Polanco",
      caseRealBadge: "Real Case • E-Max Veneers",
      caseRealDesc: "Full treatment in 2 painless sessions",
      seeBeforeAfter: "See before & after →",
      promoBadge: "Exclusive Financing",
      msiTitle: "MSI",
      msiDesc: "Finance your smile design in 12 interest-free months with participating credit cards.",
      calcInvestment: "Calculate My Investment",
    },
    stats: {
      stars: "5.0 Stars",
      googleReviews: "+380 Google Reviews",
      smilesTransformed: "+1,500 Smiles",
      smilesSubtitle: "Successfully Transformed",
      ceramicPurity: "100% Ceramic",
      ceramicSubtitle: "E-Max & Swiss Feldspathic",
      polancoLocation: "Polanco CDMX",
      polancoAddress: "Presidente Masaryk 134",
    },
    experience: {
      badge: "International Luxury Standard",
      title: "Why Choose Luxio Dental Polanco.",
      description: "We merge the fine art of dental sculpture with cutting-edge 3D technology to transform your smile without compromising your biological health.",
      subtitle: "We merge the fine art of dental sculpture with cutting-edge 3D technology to transform your smile without compromising your biological health.",
      pillar1Title: "Comfortable 3D Digital Scanning",
      pillar1Desc: "Say goodbye to traditional molds and goop. We map your teeth with microscopic precision HD optical scanners.",
      pillar2Title: "Ultra-Thin Swiss & German Porcelain",
      pillar2Desc: "Biocompatible feldspathic ceramic and lithium disilicate (0.2 to 0.4mm) with natural optical translucency identical to enamel.",
      pillar3Title: "No-Prep Technique / Zero Grinding",
      pillar3Desc: "We preserve your original tooth structure with state-of-the-art molecular adhesion techniques.",
      pillar4Title: "VIP Experience on Presidente Masaryk",
      pillar4Desc: "Private clinic suites, relaxing sensory atmosphere, artisan espresso, and dedicated Polanco concierge service.",
      guaranteeTag: "100% Satisfaction Guarantee",
      specSpecialtyBadge: "Core Clinical Distinction",
      specTitle: "Composite Resin vs. Pure Porcelain?",
      specDesc: "Discover why Swiss porcelain veneers represent the pinnacle of enduring dental aesthetics.",
      specCta: "Discuss my case with a specialist",
      resinsTitle: "Conventional Composite Resins",
      resins1: "Porous material that absorbs pigments (coffee, wine, tobacco)",
      resins2: "Limited durability (requires polishing every 6 to 12 months)",
      resins3: "Prone to chipping, staining, and surface gloss degradation",
      resins4: "Monochromatic, artificial appearance lacking optical depth",
      porcelainBadge: "Luxio Standard",
      porcelainTitle: "Pure Porcelain & E-Max Ceramic",
      porcelain1: "Vitreous impenetrable glaze that never changes shade",
      porcelain2: "Clinically proven long-term durability of 15 to 20+ years",
      porcelain3: "Flexural strength equal to or greater than natural enamel",
      porcelain4: "Three-dimensional optical translucency identical to natural teeth",
      pillars: [
        {
          number: "01",
          title: "Comfortable 3D Digital Scanning",
          description: "Say goodbye to traditional molds and goop. We map your teeth with microscopic precision HD optical scanners.",
        },
        {
          number: "02",
          title: "Ultra-Thin Swiss & German Porcelain",
          description: "Biocompatible feldspathic ceramic and lithium disilicate (0.2 to 0.4mm) with natural optical translucency identical to enamel.",
        },
        {
          number: "03",
          title: "No-Prep Technique / Zero Grinding",
          description: "We preserve your original tooth structure with state-of-the-art molecular adhesion techniques.",
        },
        {
          number: "04",
          title: "VIP Experience on Presidente Masaryk",
          description: "Private clinic suites, relaxing sensory atmosphere, artisan espresso, and dedicated Polanco concierge service.",
        }
      ],
      bannerTitle: "Ready to experience the Luxio standard in Polanco?",
      bannerDesc: "Book a diagnostic consultation including 3D scanning and digital aesthetic simulation with no commitment.",
      bannerCta: "Book Exclusive Appointment",
    },
    beforeAfter: {
      badge: "Real Patient Transformation Gallery",
      title: "Results that Speak for Themselves.",
      description: "Slide the cursor to compare real before-and-after cases treated exclusively by our specialists in Polanco.",
      subtitle: "Slide the cursor to compare real before-and-after cases treated exclusively by our specialists in Polanco.",
      dragHint: "Drag the center slider to compare",
      initialState: "Initial State",
      finalResult: "Final Result",
      quoteWhatsapp: "Quote this case on WhatsApp",
      bookInPerson: "Book In-Person Consultation",
      slideInstruction: "Slide the bar to compare Before and After",
      beforeLabel: "Before",
      afterLabel: "After",
      consultCaseBtn: "Inquire About This Case on WhatsApp",
      treatmentDetails: "Treatment Technical Specifications",
      piecesLabel: "Treated teeth:",
      materialLabel: "Material:",
      shadeLabel: "Achieved shade:",
      sessionsLabel: "Treatment duration:",
      cases: [
        {
          id: "case-1",
          title: "Full E-Max Smile Design",
          category: "Porcelain Veneers",
          tag: "Signature Case",
          description: "Correction of mild crowding, worn edges, and yellowish tint using 10 ultra-thin, highly translucent ceramic veneers.",
          details: {
            pieces: "10 Upper Veneers",
            material: "E-Max Lithium Disilicate",
            shade: "Natural Bleach BL1",
            sessions: "2 Appointments (48 Hours)",
          },
        },
        {
          id: "case-2",
          title: "Diastema Closure & Facial Harmonization",
          category: "Ceramic Contact Lenses",
          tag: "Minimally Invasive",
          description: "Closing interdental spaces in the anterior zone with zero tooth reduction, preserving 100% of natural tooth enamel.",
          details: {
            pieces: "8 Contact Lenses",
            material: "Handcrafted Feldspathic Ceramic",
            shade: "BL2 Translucent",
            sessions: "2 Appointments",
          },
        },
        {
          id: "case-3",
          title: "Smile Rejuvenation & Microtextures",
          category: "High-End Veneers",
          tag: "Rejuvenation",
          description: "Restoring lost tooth length from bruxism and correcting the occlusal plane with unmatched optical mimicry.",
          details: {
            pieces: "12 Upper & Lower Veneers",
            material: "Swiss Stratified Porcelain",
            shade: "B1 Premium Natural",
            sessions: "3 Appointments",
          },
        },
        {
          id: "case-4",
          title: "Ultra-Natural Transformation Without Grinding",
          category: "Ceramic Lenses",
          tag: "No-Prep",
          description: "Face-guided 3D digital design for a perfectly symmetrical, harmonious, and dazzling smile.",
          details: {
            pieces: "10 Veneers",
            material: "0.3mm Feldspathic Ceramic",
            shade: "BL1 Extra White Gloss",
            sessions: "2 Appointments",
          },
        },
      ],
    },
    socialProof: {
      badge: "Community & Real Testimonials",
      title: "The Voice of Those Who Already Smile with Luxio.",
      description: "Real patient messages, audio voice notes, successful clinical cases from dentists trained in our academy, and certified Google reviews.",
      subtitle: "Real patient messages, audio voice notes, successful clinical cases from dentists trained in our academy, and certified Google reviews.",
      tabWhatsapp: "WhatsApp Chats",
      tabInstagram: "Instagram DMs",
      tabAudio: "Audio Voice Notes",
      tabStudents: "Student Results",
      tabAcademy: "Luxio Academy",
      tabGoogle: "Google Reviews 5.0★",
      tabReviews: "Google Reviews",
      onlineStatus: "online",
      playingAudio: "Playing audio...",
      authenticVoiceNote: "Authentic voice note",
      audioPlaying: "Playing voice note...",
      audioListen: "Listen to real patient voice note",
      audioTranscription: "Audio testimonial transcription:",
      verifiedRecording: "Verified voice recording",
      wantResult: "I want this result →",
      certifiedLuxio: "Luxio Certified",
      realPatientCase: "Real patient case",
      replicatedExcellence: "Replicated clinical excellence",
      standardPolanco: "Masaryk Polanco Standard",
      academyBadge: "Luxio Academy • Network of Excellence",
      academyCertLabel: "Official Certification:",
      googleRatingSubtitle: "5.0 out of 5 stars rating on Google Maps Polanco",
      verifiedPatient: "Verified Patient",
      bottomBannerTitle: "Ready to be our next success story?",
      bottomBannerSubtitle: "Book your evaluation appointment on Presidente Masaryk with 12 interest-free installments.",
      bottomBannerCta: "Book VIP Evaluation",
      ctaSchedule: "Would you like to experience something similar?",
      ctaScheduleSub: "Our Polanco specialists assess your smile with complete privacy and discretion.",
      ctaBtn: "Book My VIP Consultation",
    },
    financing: {
      badge: "Polanco Payment Facilities",
      title: "Your Dream Smile in 12 Interest-Free Months.",
      description: "Invest in your best business card with comfortable fixed monthly payments and zero financing fees.",
      zeroInterest: "0% Interest Rate",
      step1Title: "1. Select the approximate number of teeth:",
      piecesText: "teeth",
      recommended: "(Recommended)",
      minPieces: "Min 2 teeth",
      maxPieces: "Max 20 teeth",
      selectedPieces: "Veneers selected",
      includedTitle: "All Included in the Luxio Experience:",
      included1: "3D Intraoral HD Scan",
      included2: "Digital DSD Design & Mock-up",
      included3: "E-Max / Feldspathic Porcelain",
      included4: "Written clinical warranty",
      monthlyEstTitle: "Your Estimated Monthly Payment",
      monthly12Fixed: "12 Fixed Payments of",
      perMonth: "MXN/mo",
      totalInvestmentApprox: "Approx. Total Investment:",
      plan6Months: "At 6 months:",
      acceptedCards: "We accept all major credit cards: AMEX, BBVA, Santander, Citibanamex, Banorte, HSBC.",
      applyWhatsappBtn: "Apply for 12 MSI via WhatsApp",
      orInPersonBtn: "Or schedule in-person consultation →",
    },
    smileTest: {
      badge: "60-Second Smile Simulator",
      title: "Discover the Ideal Treatment for You.",
      description: "Answer 3 quick questions so our cosmetic specialists can prepare your tailored aesthetic treatment proposal.",
      stepIndicator: "Step {current} of {total}",
      resultsTitle: "Your Initial Aesthetic Assessment is Ready!",
      resultsSub: "Based on your responses, here is the most recommended clinical protocol:",
      idealProtocol: "Suggested Clinical Protocol:",
      estimatedTime: "Estimated Duration:",
      includesNotice: "Includes 3D intraoral scan, digital smile design, and live aesthetic mock-up trial.",
      sendWhatsappBtn: "Send Assessment to WhatsApp VIP",
      scheduleInPersonBtn: "Schedule In-Person Visit on Masaryk",
      retakeBtn: "Retake Assessment",
    },
    location: {
      badge: "Exclusive Location",
      title: "Presidente Masaryk 134, Polanco.",
      description: "On Latin America's most prestigious luxury avenue. A boutique clinic meticulously designed for privacy and supreme comfort.",
      addressHeader: "Address & Concierge",
      addressValue: "Presidente Masaryk 134, Polanco V Secc, Miguel Hidalgo, 11560 Mexico City, CDMX.",
      valetHeader: "Valet Parking Service",
      valetDesc: "Complimentary private valet parking reserved exclusively for our visiting patients.",
      scheduleHeader: "Clinic Hours",
      scheduleDesc: "Monday to Friday: 9:00 AM – 8:00 PM\nSaturdays: 9:00 AM – 3:00 PM\n(Personalized attention by prior appointment)",
      openGoogleMaps: "Open in Google Maps",
      openWaze: "Open in Waze",
      faqBadge: "Frequently Asked Questions",
      faqTitle: "Answers to Your Questions.",
      stillQuestions: "Have a specific question regarding your case?",
      talkConcierge: "Chat with our Concierge via WhatsApp",
    },
    booking: {
      conciergeBadge: "Polanco Concierge Service",
      title: "Book Your VIP Consultation",
      subtitle: "Presidente Masaryk 134 • 3D Scan and Aesthetic Mock-up Included",
      fullNameLabel: "Full Name *",
      fullNamePlaceholder: "e.g. Valerie Mendoza",
      phoneLabel: "WhatsApp / Phone Number *",
      phonePlaceholder: "e.g. +1 (555) 234-5678",
      treatmentLabel: "Treatment of Interest",
      optVeneersEmax: "E-Max Porcelain Veneers",
      optNoPrep: "Zero-Grinding Contact Lenses (No-Prep)",
      optFullSmile: "3D Full Smile Makeover",
      optGeneralConsult: "Comprehensive Diagnostic Consultation",
      scheduleLabel: "Preferred Appointment Time",
      optMorning: "Morning (9:00 AM - 1:00 PM)",
      optAfternoon: "Afternoon (2:00 PM - 7:00 PM)",
      optSaturday: "Saturday Morning (9:00 AM - 2:00 PM)",
      msiCheckLabel: "I would like to finance with 12 Interest-Free Months (12 MSI)",
      submitBtn: "Confirm Appointment via WhatsApp VIP",
      submittingBtn: "Opening WhatsApp Concierge...",
      guaranteeNotice: "Your personal data is 100% protected under strict medical privacy standards and physician-patient confidentiality.",
    },
    footer: {
      tagline: "Aesthetic Experience",
      description: "Masters in customized high aesthetic dentistry powered by cutting-edge technology and world-class materials on Presidente Masaryk, Polanco, Mexico City.",
      specialtiesTitle: "Specialties",
      specVeneers: "E-Max Porcelain Veneers",
      specNoPrep: "No-Prep Ceramic Contact Lenses",
      specDigitalDesign: "3D Digital Smile Design",
      specFinancing: "12 Interest-Free Installments",
      specBeforeAfter: "Before & After Results",
      locationContactTitle: "Location & Contact",
      bookBtn: "Book Appointment on Masaryk",
      medicalBadge: "Certified Clinic for Advanced Aesthetic Dentistry • Polanco, Mexico City",
      rights: "All rights reserved. Luxio Dental Aesthetic Experience.",
      privacy: "Privacy Policy",
      terms: "Terms of Service",
      floatingWhatsapp: "WhatsApp VIP Polanco",
    }
  }
};

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: Translations;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguageState] = useState<Language>(() => {
    try {
      const saved = localStorage.getItem('luxio_dental_lang');
      if (saved === 'es' || saved === 'en') {
        return saved;
      }
      // Check browser language
      const browserLang = navigator.language?.toLowerCase();
      if (browserLang?.startsWith('en')) {
        return 'en';
      }
    } catch {
      // ignore
    }
    return 'es';
  });

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    try {
      localStorage.setItem('luxio_dental_lang', lang);
    } catch {
      // ignore
    }
  };

  const t = TRANSLATIONS[language];

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = (): LanguageContextType => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};
