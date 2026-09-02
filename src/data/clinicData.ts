export interface BeforeAfterCase {
  id: string;
  title: string;
  category: string;
  tag: string;
  description: string;
  beforeImg: string;
  afterImg: string;
  details: {
    pieces: string;
    material: string;
    shade: string;
    sessions: string;
  };
}

export interface SocialChat {
  id: string;
  platform: 'instagram' | 'whatsapp';
  senderName: string;
  senderHandle?: string;
  senderAvatar: string;
  date: string;
  time: string;
  messages: {
    text: string;
    isSender: boolean;
    time: string;
    mediaUrl?: string;
  }[];
  highlight: string;
}

export interface AudioTestimonial {
  id: string;
  patientName: string;
  age: string;
  city: string;
  occupation: string;
  avatar: string;
  treatment: string;
  duration: string;
  durationSec: number;
  snippet: string;
  audioSimulatedText: string;
}

export interface StudentCase {
  id: string;
  studentName: string;
  clinicCity: string;
  certification: string;
  avatar: string;
  caseDescription: string;
  patientResultImg: string;
  quote: string;
}

export interface ReviewItem {
  id: string;
  name: string;
  rating: number;
  date: string;
  service: string;
  comment: string;
  verified: boolean;
  avatar: string;
}

export const CLINIC_INFO = {
  name: "Luxio Dental",
  tagline: "Aesthetic Experience",
  specialty: "Expertos en Alta Estética Dental & Carillas de Porcelana",
  subSpecialty: "Personalizada con la última tecnología y el mejor material del Mundo",
  address: "Presidente Masaryk 134, Polanco, CDMX, Mexico City, Mexico 11560",
  whatsappNumber: "+52 1 56 1070 4022",
  whatsappClean: "5215610704022",
  instagram: "luxiodental",
  instagramUrl: "https://instagram.com/luxiodental",
  logoUrl: "https://i.imgur.com/hDJigPD.png",
  colorRefUrl: "https://i.imgur.com/jfNBxkD.png",
  msiPromo: "12 MSI Disponibles con tarjetas participantes",
};

export const BEFORE_AFTER_CASES: BeforeAfterCase[] = [
  {
    id: "case-1",
    title: "Diseño de Sonrisa Completo E-Max",
    category: "Carillas de Porcelana",
    tag: "Caso Estrella",
    description: "Corrección de apiñamiento leve, bordes desgastados y tonalidad amarillenta mediante 10 carillas de cerámica ultrafina de alta translucidez.",
    beforeImg: "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&w=800&q=80",
    afterImg: "https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&w=800&q=80",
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
    beforeImg: "https://images.unsplash.com/photo-1598256989800-fe5f95da9787?auto=format&fit=crop&w=800&q=80",
    afterImg: "https://images.unsplash.com/photo-1581594693702-fbdc51b2763b?auto=format&fit=crop&w=800&q=80",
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
    beforeImg: "https://images.unsplash.com/photo-1571772996211-2f02c9727629?auto=format&fit=crop&w=800&q=80",
    afterImg: "https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?auto=format&fit=crop&w=800&q=80",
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
    beforeImg: "https://images.unsplash.com/photo-1563245372-f21724e3856d?auto=format&fit=crop&w=800&q=80",
    afterImg: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=800&q=80",
    details: {
      pieces: "10 Carillas",
      material: "Cerámica Feldespática 0.3mm",
      shade: "BL1 Extra White Gloss",
      sessions: "2 Citas",
    },
  }
];

export const INSTAGRAM_CHATS: SocialChat[] = [
  {
    id: "ig-1",
    platform: "instagram",
    senderName: "Valeria Mendoza",
    senderHandle: "@valeriamendoza_art",
    senderAvatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80",
    date: "Ayer",
    time: "20:42",
    highlight: "¡No puedo dejar de sonreír en mis reuniones!",
    messages: [
      {
        text: "¡Hola equipo de Luxio Dental! Les escribo porque hoy fue mi primer evento después de que me colocaron las carillas el viernes...",
        isSender: true,
        time: "20:40",
      },
      {
        text: "Todo el mundo me dijo que qué me había hecho en la cara, que me veo radiante pero NADIE notó que eran carillas porque se ven 100% naturales!! 🥹✨",
        isSender: true,
        time: "20:41",
      },
      {
        text: "¡Nos alegra muchísimo leerte Vale! 🤍 Ese es exactamente el sello Luxio: elegancia y naturalidad absoluta.",
        isSender: false,
        time: "20:45",
      },
      {
        text: "La atención en Masaryk fue increíble. El doctor es un artista. ¡Gracias de corazón!",
        isSender: true,
        time: "20:47",
      }
    ]
  },
  {
    id: "ig-2",
    platform: "instagram",
    senderName: "Arq. Rodrigo L.",
    senderHandle: "@rodrigo_arquitectura",
    senderAvatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80",
    date: "Hace 3 días",
    time: "14:15",
    highlight: "Excelente atención y sin una gota de dolor",
    messages: [
      {
        text: "Buenas tardes doctores. Quería felicitarlos por el trabajo impecable en mi diseño de sonrisa.",
        isSender: true,
        time: "14:12",
      },
      {
        text: "Le tenía pánico al dolor dental por malas experiencias previas y de verdad no sentí absolutamente nada.",
        isSender: true,
        time: "14:13",
      },
      {
        text: "Estimado Rodrigo, nuestro protocolo Zero-Pain y tecnología 3D hacen toda la diferencia. Un honor tenerte en Luxio Dental Polanco.",
        isSender: false,
        time: "14:18",
      }
    ]
  },
  {
    id: "ig-3",
    platform: "instagram",
    senderName: "Camila De la Garza",
    senderHandle: "@camiladelagarza",
    senderAvatar: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=150&q=80",
    date: "Esta semana",
    time: "18:30",
    highlight: "La mejor inversión que he hecho en mí",
    messages: [
      {
        text: "Holaaa! Ya subí mi primera foto al feed mostrando mi sonrisa Luxio 🤍",
        isSender: true,
        time: "18:28",
      },
      {
        text: "Me cambió la confianza por completo para presentarme ante clientes. Los súper recomiendo con todas mis amigas.",
        isSender: true,
        time: "18:29",
      },
      {
        text: "¡Te ves espectacular Cami! Gracias por confiar en el arte de Luxio. ✨",
        isSender: false,
        time: "18:32",
      }
    ]
  }
];

export const WHATSAPP_CHATS: SocialChat[] = [
  {
    id: "wa-1",
    platform: "whatsapp",
    senderName: "Dra. Mariana S. (Paciente VIP)",
    senderAvatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=150&q=80",
    date: "Hoy",
    time: "11:20 AM",
    highlight: "Carillas terminadas en tiempo récord para mi boda",
    messages: [
      {
        text: "Hola Ceci, buenos días. Quería agradecerles a ti y al Dr. por haber cumplido con las fechas para mi boda civil este sábado.",
        isSender: true,
        time: "11:18 AM",
      },
      {
        text: "Quedaron perfectas, el color BL1 con ese brillo satinado es justo lo que soñaba. ¡Cero sensación gruesa ni artificial!",
        isSender: true,
        time: "11:19 AM",
      },
      {
        text: "¡Hola Mariana! Qué felicidad nos da leer esto. Fue un placer diseñar tu sonrisa para un momento tan especial. ¡Que disfrutes al máximo tu boda! 🥂💐",
        isSender: false,
        time: "11:22 AM",
      }
    ]
  },
  {
    id: "wa-2",
    platform: "whatsapp",
    senderName: "Lic. Fernando G.",
    senderAvatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&q=80",
    date: "Ayer",
    time: "17:45 PM",
    highlight: "Aproveché las 12 MSI y valió cada centavo",
    messages: [
      {
        text: "Buenas tardes equipo Luxio Dental. Pasaba a confirmar que mi proceso con los 12 MSI pasó impecable con mi tarjeta.",
        isSender: true,
        time: "17:42 PM",
      },
      {
        text: "Además de la facilidad de pago, el nivel de la clínica en Masaryk es otro nivel comparado con cualquier otro lugar en México.",
        isSender: true,
        time: "17:43 PM",
      },
      {
        text: "Muchísimas gracias Fernando por tu preferencia. Nos vemos en tu revisión de mantenimiento preventivo semestral.",
        isSender: false,
        time: "17:47 PM",
      }
    ]
  }
];

export const AUDIO_TESTIMONIALS: AudioTestimonial[] = [
  {
    id: "audio-1",
    patientName: "Sofía Montes",
    age: "31 años",
    city: "Polanco, CDMX",
    occupation: "Directora Creativa",
    avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=150&q=80",
    treatment: "10 Carillas Cerámicas E-Max",
    duration: "0:42",
    durationSec: 42,
    snippet: "Tenía miedo de que se vieran dientes postizos o muy blancos falsos, pero en Luxio crearon una armonía perfecta con la forma de mis labios...",
    audioSimulatedText: "«Hola a todos, soy Sofía. Vine a Luxio Dental en Masaryk recomendada por una amiga. Lo que más me impresionó fue que antes de tocar mis dientes, me mostraron en 3D exactamente cómo se vería mi sonrisa final. El resultado superó mis expectativas: es una sonrisa de revista pero que se ve completamente mía.»"
  },
  {
    id: "audio-2",
    patientName: "Mauricio Benítez",
    age: "42 años",
    city: "Santa Fe, CDMX",
    occupation: "Empresario",
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=150&q=80",
    treatment: "Rehabilitación Estética 12 Carillas",
    duration: "0:38",
    durationSec: 38,
    snippet: "El trato VIP desde que llegas al valet parking en Masaryk hasta la música relajante en el gabinete. Cero dolor...",
    audioSimulatedText: "«Para mí el tiempo es clave. En solo dos sesiones en Luxio tuve mi transformación terminada. No hubo dolor, ni anestesias molestas. La precisión de los materiales es asombrosa y el plan de 12 mensualidades sin intereses me pareció comodísimo.»"
  },
  {
    id: "audio-3",
    patientName: "Elena Villarreal",
    age: "28 años",
    city: "Monterrey / CDMX",
    occupation: "Creadora de Contenido",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80",
    treatment: "Lentes de Contacto sin desgaste",
    duration: "0:51",
    durationSec: 51,
    snippet: "Viajé exclusivamente a la CDMX para hacerme las carillas aquí por su reputación en carillas ultrafinas...",
    audioSimulatedText: "«Buscaba los mejores especialistas en carillas de todo México y llegué a Luxio por su Instagram. Me hicieron lentes feldespáticos sin desgastar nada de mis dientes originales. Cada vez que sonrío en cámara la iluminación refleja de forma hipernatural. ¡Son los mejores!»"
  }
];

export const STUDENT_CASES: StudentCase[] = [
  {
    id: "student-1",
    studentName: "Dr. Carlos V. Mendoza",
    clinicCity: "Clínica Dental Esthetic - Guadalajara",
    certification: "Egresado Masterclass Protocolo Carillas Luxio",
    avatar: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=150&q=80",
    caseDescription: "Caso clínico de carillas feldespáticas 0.2mm ejecutado con éxito aplicando el protocolo de cementación adhesiva de Luxio Academy.",
    patientResultImg: "https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&w=600&q=80",
    quote: "La metodología de diseño digital 3D y mínima invasión que enseña Luxio Dental transformó radicalmente la calidad de estética que entrego a mis pacientes de alto nivel."
  },
  {
    id: "student-2",
    studentName: "Dra. Patricia Arreola",
    clinicCity: "Especialista en Rehabilitación - Querétaro",
    certification: "Diplomado Internacional de Carillas Cerámicas",
    avatar: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=150&q=80",
    caseDescription: "Transformación de 8 piezas anteriores con estratificación personalizada y mimetismo óptico de alta definición.",
    patientResultImg: "https://images.unsplash.com/photo-1581594693702-fbdc51b2763b?auto=format&fit=crop&w=600&q=80",
    quote: "Aprender directamente de los estándares de Luxio en Masaryk elevó mi práctica clínica a estándares internacionales de lujo."
  }
];

export const GOOGLE_REVIEWS: ReviewItem[] = [
  {
    id: "rev-1",
    name: "Alejandra Gómez R.",
    rating: 5,
    date: "Hace 2 semanas",
    service: "Carillas de Porcelana E-Max",
    comment: "La mejor clínica de Polanco por mucho. La atención es impecable, el aroma, las instalaciones son de boutique de superlujo y el resultado de mis carillas superó todo lo que imaginé.",
    verified: true,
    avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=120&q=80"
  },
  {
    id: "rev-2",
    name: "Gabriel Morales T.",
    rating: 5,
    date: "Hace 1 mes",
    service: "Diseño Digital de Sonrisa",
    comment: "Profesionales de primer nivel mundial. Utilizan escaneo intraoral 3D sin pastas incómodas y el mock-up en vivo te permite ver cómo quedarás antes del tratamiento definitivo. Recomendadísimos.",
    verified: true,
    avatar: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=120&q=80"
  },
  {
    id: "rev-3",
    name: "Lucía Fernández del Paso",
    rating: 5,
    date: "Hace 1 mes",
    service: "Lentes de Contacto Dentales",
    comment: "Mis dientes eran pequeños y tenían espacios. En dos citas salí con la sonrisa más hermosa y simétrica. Aproveché la promoción de 12 MSI y todo el proceso fue fluido y transparente.",
    verified: true,
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=120&q=80"
  }
];

export const LUXURY_PILLARS = [
  {
    number: "01",
    title: "Escaneo Digital 3D sin Molestias",
    description: "Olvídate de las pastas tradicionales. Mapeamos tu cavidad oral con escáneres ópticos HD de precisión microscópica.",
    icon: "Scan"
  },
  {
    number: "02",
    title: "Porcelana Suiza & Alemana Ultrafina",
    description: "Cerámica feldespática y disilicato de litio biocompatible de 0.2 a 0.4mm con translucidez óptica natural idéntica al esmalte.",
    icon: "Sparkles"
  },
  {
    number: "03",
    title: "Técnica No-Prep / Cero Desgaste",
    description: "Preservamos la estructura biológica de tus dientes originales con técnicas de adhesión molecular de última generación.",
    icon: "ShieldCheck"
  },
  {
    number: "04",
    title: "Experiencia VIP en Presidente Masaryk",
    description: "Gabinete privado, ambiente sensorial relajante, café de autor y atención concierge exclusiva de Polanco.",
    icon: "Crown"
  }
];

export const SMILE_TEST_QUESTIONS = [
  {
    id: "goal",
    question: "¿Qué es lo principal que te gustaría mejorar en tu sonrisa?",
    options: [
      { label: "Tonalidad / Blancura permanente", icon: "Sparkles", value: "blanqueamiento" },
      { label: "Forma, tamaño o bordes desgastados", icon: "Smile", value: "forma_tamano" },
      { label: "Espacios entre dientes (diastemas)", icon: "Maximize2", value: "diastemas" },
      { label: "Transformación completa de alta estética", icon: "Crown", value: "transformacion_completa" }
    ]
  },
  {
    id: "pieces",
    question: "¿Cuántas piezas dentales tienes en mente embellecer?",
    options: [
      { label: "Sonrisa Superior (6 a 10 carillas)", icon: "Layers", value: "superior_6_10" },
      { label: "Sonrisa Completa Arriba y Abajo (12 a 20)", icon: "Grid", value: "completa_12_20" },
      { label: "Detalles específicos (2 a 4 piezas)", icon: "Target", value: "especificas_2_4" },
      { label: "Deseo recomendación del especialista en valoración", icon: "UserCheck", value: "evaluacion_experto" }
    ]
  },
  {
    id: "timeline",
    question: "¿Para cuándo te gustaría lucir tu nueva sonrisa?",
    options: [
      { label: "Lo antes posible (Tengo un evento/boda pronto)", icon: "Zap", value: "inmediato" },
      { label: "En los próximos 15 a 30 días", icon: "Calendar", value: "este_mes" },
      { label: "Deseo agendar mi valoración inicial esta semana", icon: "Clock", value: "esta_semana" }
    ]
  }
];

export const FAQS = [
  {
    q: "¿Es doloroso el tratamiento de carillas dentales en Luxio?",
    a: "No. Nuestro protocolo clínico Zero-Pain y tecnología de mínima invasión garantiza un procedimiento completamente indoloro y cómodo, sin molestias posteriores."
  },
  {
    q: "¿Se tienen que desgastar mis dientes naturales?",
    a: "En la gran mayoría de casos aplicamos carillas de porcelana ultrafina (0.2 - 0.3mm) o lentes de contacto dental con técnica 'No-Prep', preservando el 100% de tu esmalte natural."
  },
  {
    q: "¿Cómo funciona la facilidad de 12 Meses Sin Intereses (MSI)?",
    a: "Aceptamos todas las tarjetas de crédito bancarias participantes (Visa, Mastercard, American Express) para diferir tu tratamiento a 12 mensualidades fijas sin intereses."
  },
  {
    q: "¿Cuánto tiempo duran las carillas de porcelana?",
    a: "Nuestras carillas cerámicas de procedencia alemana y suiza tienen una vida útil superior a 15-20 años, manteniendo su brillo, translucidez y color inalterable con el paso del tiempo."
  },
  {
    q: "¿En cuántas citas se realiza el tratamiento completo?",
    a: "Gracias a nuestro flujo de trabajo 100% digital, habitualmente se completa en solo 2 a 3 citas: 1) Escaneo 3D y prueba estética (mock-up), 2) Colocación y cementación definitiva."
  }
];

export const FAQS_EN = [
  {
    q: "Is the veneer treatment at Luxio painful?",
    a: "No. Our Zero-Pain clinical protocol and minimally invasive technology guarantee a completely comfortable and painless procedure, with no post-op discomfort."
  },
  {
    q: "Do my natural teeth need to be shaved down?",
    a: "In the vast majority of cases, we apply ultra-thin porcelain veneers (0.2 - 0.3mm) or dental contact lenses using a 'No-Prep' technique, preserving 100% of your natural enamel."
  },
  {
    q: "How does the 12 Interest-Free Months (12 MSI) financing work?",
    a: "We accept all participating major bank cards (Visa, Mastercard, American Express) allowing you to defer your smile makeover into 12 fixed interest-free installments."
  },
  {
    q: "How long do porcelain veneers last?",
    a: "Our German and Swiss ceramic veneers have a proven lifespan of over 15–20 years, retaining their natural luster, translucency, and shade indefinitely."
  },
  {
    q: "How many appointments does the entire treatment take?",
    a: "Thanks to our 100% digital workflow, it is typically completed in just 2 to 3 appointments: 1) 3D scan and live aesthetic mock-up trial, 2) Definitive placement and bonding."
  }
];

export const SMILE_TEST_QUESTIONS_EN = [
  {
    id: "goal",
    question: "What is the main improvement you want in your smile?",
    options: [
      { label: "Permanent brightness / Bleach white shade", icon: "Sparkles", value: "blanqueamiento" },
      { label: "Shape, size or worn tooth edges", icon: "Smile", value: "forma_tamano" },
      { label: "Gaps between teeth (diastemas)", icon: "Maximize2", value: "diastemas" },
      { label: "Comprehensive high-aesthetic makeover", icon: "Crown", value: "transformacion_completa" }
    ]
  },
  {
    id: "pieces",
    question: "How many teeth are you considering enhancing?",
    options: [
      { label: "Upper Smile (6 to 10 veneers)", icon: "Layers", value: "superior_6_10" },
      { label: "Full Smile Upper & Lower (12 to 20)", icon: "Grid", value: "completa_12_20" },
      { label: "Specific problem teeth (2 to 4)", icon: "Target", value: "especificas_2_4" },
      { label: "I want specialist advice at consultation", icon: "UserCheck", value: "evaluacion_experto" }
    ]
  },
  {
    id: "timeline",
    question: "When would you like to debut your new smile?",
    options: [
      { label: "As soon as possible (Upcoming wedding/event)", icon: "Zap", value: "inmediato" },
      { label: "Within the next 15 to 30 days", icon: "Calendar", value: "este_mes" },
      { label: "I want to schedule my initial exam this week", icon: "Clock", value: "esta_semana" }
    ]
  }
];

export const INSTAGRAM_CHATS_EN: SocialChat[] = [
  {
    id: "ig-1",
    platform: "instagram",
    senderName: "Valeria Mendoza",
    senderHandle: "@valeriamendoza_art",
    senderAvatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80",
    date: "Yesterday",
    time: "8:42 PM",
    highlight: "I can't stop smiling in all my meetings!",
    messages: [
      {
        text: "Hi Luxio Dental team! Writing to you because today was my first major event after getting my veneers placed on Friday...",
        isSender: true,
        time: "8:40 PM",
      },
      {
        text: "Everyone told me I looked glowing and radiant, but NO ONE could tell they were veneers because they look 100% natural!! 🥹✨",
        isSender: true,
        time: "8:41 PM",
      },
      {
        text: "We are so thrilled to hear this Vale! 🤍 That is the authentic Luxio hallmark: pure elegance and natural perfection.",
        isSender: false,
        time: "8:45 PM",
      },
      {
        text: "The care in Masaryk was out of this world. The doctor is a true artist. Heartfelt thanks!",
        isSender: true,
        time: "8:47 PM",
      }
    ]
  },
  {
    id: "ig-2",
    platform: "instagram",
    senderName: "Arch. Rodrigo L.",
    senderHandle: "@rodrigo_architect",
    senderAvatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80",
    date: "3 days ago",
    time: "2:15 PM",
    highlight: "Exquisite attention and zero pain",
    messages: [
      {
        text: "Good afternoon doctors. Wanted to congratulate you on the impeccable work on my smile makeover.",
        isSender: true,
        time: "2:12 PM",
      },
      {
        text: "I used to be terrified of dental pain from past clinic experiences, and here I literally felt nothing at all.",
        isSender: true,
        time: "2:13 PM",
      },
      {
        text: "Dear Rodrigo, our Zero-Pain protocol and 3D precision make all the difference. An honor to care for you at Luxio Polanco.",
        isSender: false,
        time: "2:18 PM",
      }
    ]
  },
  {
    id: "ig-3",
    platform: "instagram",
    senderName: "Camila De la Garza",
    senderHandle: "@camiladelagarza",
    senderAvatar: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=150&q=80",
    date: "This week",
    time: "6:30 PM",
    highlight: "The single best investment I have ever made in myself",
    messages: [
      {
        text: "Hii! I just posted my first Instagram photo showing off my Luxio smile 🤍",
        isSender: true,
        time: "6:28 PM",
      },
      {
        text: "It completely boosted my confidence when pitching to high-profile clients. Recommending you to all my friends.",
        isSender: true,
        time: "6:29 PM",
      },
      {
        text: "You look stunning Cami! Thank you for trusting Luxio's craft. ✨",
        isSender: false,
        time: "6:32 PM",
      }
    ]
  }
];

export const WHATSAPP_CHATS_EN: SocialChat[] = [
  {
    id: "wa-1",
    platform: "whatsapp",
    senderName: "Dr. Mariana S. (VIP Patient)",
    senderAvatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=150&q=80",
    date: "Today",
    time: "11:20 AM",
    highlight: "Veneers finished in record time for my wedding",
    messages: [
      {
        text: "Good morning Ceci. Wanted to thank you and the Doctor for meeting the deadline for my wedding this Saturday.",
        isSender: true,
        time: "11:18 AM",
      },
      {
        text: "They turned out perfect, the BL1 shade with that satin luster is exactly what I dreamed of. Zero bulky or fake feeling!",
        isSender: true,
        time: "11:19 AM",
      },
      {
        text: "Hello Mariana! What an absolute joy to read this. It was our pleasure designing your smile for such a milestone day. Enjoy every second! 🥂💐",
        isSender: false,
        time: "11:22 AM",
      }
    ]
  },
  {
    id: "wa-2",
    platform: "whatsapp",
    senderName: "Fernando G. (Executive)",
    senderAvatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&q=80",
    date: "Yesterday",
    time: "5:45 PM",
    highlight: "Used the 12 MSI financing and it was worth every penny",
    messages: [
      {
        text: "Good afternoon Luxio team. Just checking in to confirm that my 12 interest-free installments went through smoothly on my credit card.",
        isSender: true,
        time: "5:42 PM",
      },
      {
        text: "On top of the payment ease, the facility standards in Masaryk are unmatched compared to anything else in Mexico.",
        isSender: true,
        time: "5:43 PM",
      },
      {
        text: "Thank you so much Fernando for your trust. Looking forward to seeing you at your 6-month preventive checkup.",
        isSender: false,
        time: "5:47 PM",
      }
    ]
  }
];

export const AUDIO_TESTIMONIALS_EN: AudioTestimonial[] = [
  {
    id: "audio-1",
    patientName: "Sofia Montes",
    age: "31 yrs old",
    city: "Polanco, Mexico City",
    occupation: "Creative Director",
    avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=150&q=80",
    treatment: "10 E-Max Ceramic Veneers",
    duration: "0:42",
    durationSec: 42,
    snippet: "I was scared of having teeth that looked fake or artificially chiclet-white, but Luxio created seamless harmony with my lip curvature...",
    audioSimulatedText: "«Hello everyone, I'm Sofia. I came to Luxio Dental on Masaryk through a friend's recommendation. What impressed me the most was that before touching my teeth, they showed me in 3D exactly what my final smile would look like. The outcome exceeded all expectations: it looks magazine-worthy yet undeniably mine.»"
  },
  {
    id: "audio-2",
    patientName: "Mauricio Benitez",
    age: "42 yrs old",
    city: "Santa Fe, Mexico City",
    occupation: "Entrepreneur",
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=150&q=80",
    treatment: "12-Piece Aesthetic Rehabilitation",
    duration: "0:38",
    durationSec: 38,
    snippet: "VIP treatment from the private valet on Masaryk to ambient music during treatment. Zero discomfort...",
    audioSimulatedText: "«For me time is everything. In just two sessions at Luxio my transformation was complete. No pain, no annoying numbing after-effects. The precision of the materials is phenomenal, and the 12 interest-free payment plan made it seamless.»"
  },
  {
    id: "audio-3",
    patientName: "Elena Villarreal",
    age: "28 yrs old",
    city: "Monterrey / CDMX",
    occupation: "Content Creator",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80",
    treatment: "No-Prep Ceramic Contact Lenses",
    duration: "0:51",
    durationSec: 51,
    snippet: "I flew to Mexico City exclusively to get my veneers here due to their reputation in ultra-thin ceramics...",
    audioSimulatedText: "«I was searching for the top veneer masters in all of Mexico and found Luxio on Instagram. They crafted feldspathic contact lenses without grinding any of my original tooth enamel. Every time I smile on camera the studio light reflects hyper-naturally. They are the best!»"
  }
];

export const STUDENT_CASES_EN: StudentCase[] = [
  {
    id: "student-1",
    studentName: "Dr. Carlos V. Mendoza",
    clinicCity: "Esthetic Dental Clinic - Guadalajara",
    certification: "Luxio Veneers Masterclass Graduate",
    avatar: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=150&q=80",
    caseDescription: "Clinical case of 0.2mm feldspathic veneers executed successfully following Luxio Academy's adhesive cementation protocol.",
    patientResultImg: "https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&w=600&q=80",
    quote: "The 3D digital design and zero-wear methodology taught at Luxio Dental radically transformed the aesthetic tier I deliver to high-profile patients."
  },
  {
    id: "student-2",
    studentName: "Dr. Patricia Arreola",
    clinicCity: "Rehabilitation Specialist - Queretaro",
    certification: "International Diploma in Ceramic Veneers",
    avatar: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=150&q=80",
    caseDescription: "8-piece anterior makeover featuring customized stratification and high-definition optical mimetics.",
    patientResultImg: "https://images.unsplash.com/photo-1581594693702-fbdc51b2763b?auto=format&fit=crop&w=600&q=80",
    quote: "Learning directly from the Luxio standards on Masaryk elevated my clinical practice to international luxury benchmarks."
  }
];

export const GOOGLE_REVIEWS_EN: ReviewItem[] = [
  {
    id: "rev-1",
    name: "Alejandra Gomez R.",
    rating: 5,
    date: "2 weeks ago",
    service: "E-Max Porcelain Veneers",
    comment: "By far the best clinic in Polanco. The care is flawless, the scent, the ultra-luxury boutique suites, and the outcome of my veneers exceeded everything I envisioned.",
    verified: true,
    avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=120&q=80"
  },
  {
    id: "rev-2",
    name: "Gabriel Morales T.",
    rating: 5,
    date: "1 month ago",
    service: "Digital Smile Design",
    comment: "World-class professionals. They utilize intraoral 3D scanning with no uncomfortable pastes, and the live mock-up lets you see how you'll look before committing. Highest recommendation.",
    verified: true,
    avatar: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=120&q=80"
  },
  {
    id: "rev-3",
    name: "Lucia Fernandez del Paso",
    rating: 5,
    date: "1 month ago",
    service: "Dental Contact Lenses",
    comment: "My teeth were small and had uneven spacing. In two visits I left with the most symmetrical, gorgeous smile. I took advantage of the 12 MSI promotion—the process was completely transparent.",
    verified: true,
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=120&q=80"
  }
];

