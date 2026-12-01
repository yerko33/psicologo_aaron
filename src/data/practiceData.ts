export type ServiceId =
  | 'adultos'
  | 'infanto-juvenil'
  | 'deportiva'
  | 'wisc-v'
  | 'parejas-informes'
  | 'parejas'
  | 'informes';

export interface ServiceArea {
  id: ServiceId;
  kicker: string;
  modality: string;
  title: string;
  priceLabel: string;
  priceNote?: string;
  description: string;
  highlights: string[];
  ctaLabel: string;
  image: string;
  imageAlt: string;
  bookingServiceId: ServiceId;
}

export interface TestimonialItem {
  id: string;
  author: string;
  context: string;
  profile: 'Padres' | 'Adultos' | 'Deportistas' | 'Online';
  modalityLabel: string;
  quote: string;
  focusArea: string;
  avatarText: string;
}

export interface BookingServiceOption {
  id: ServiceId;
  label: string;
  price: string;
  duration: string;
  supportsInPerson: boolean;
  supportsOnline: boolean;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const WHATSAPP_NUMBER_RAW = '56938713252';
export const WHATSAPP_DISPLAY = '+56 9 3871 3252';
export const PRACTICE_DOMAIN = 'psicologoaaronruiz.com';
export const PRACTICE_EMAIL = 'contacto@psicologoaaronruiz.com';
export const AGENDA_BASE_URL = 'https://www.doctoralia.cl/perfil/aaron-ruiz-romero';

const DOCTORALIA_SERVICE_IDS: Record<ServiceId, { presencial: string; online?: string }> = {
  adultos: { presencial: '1766', online: '1276' },
  'infanto-juvenil': { presencial: '258', online: '1276' },
  deportiva: { presencial: '2089', online: '1276' },
  'wisc-v': { presencial: '1904' },
  'parejas-informes': { presencial: '215', online: '1276' },
  parejas: { presencial: '215', online: '1276' },
  informes: { presencial: '1178', online: '1276' },
};

export function buildAgendaUrl(
  serviceId: ServiceId,
  modality: 'presencial' | 'online'
): string {
  const mapping = DOCTORALIA_SERVICE_IDS[serviceId] ?? DOCTORALIA_SERVICE_IDS.adultos;
  const isOnline = modality === 'online' && Boolean(mapping.online);
  const addressId = isOnline ? '89020' : '88909';
  const doctoraliaServiceId = isOnline ? mapping.online! : mapping.presencial;
  const calendarHash = isOnline ? 'highlight-calendar-17670' : 'highlight-calendar-17653';

  return `${AGENDA_BASE_URL}?address-id=${addressId}&service-id=${doctoraliaServiceId}&utm_source=psicologoaaronruiz&utm_medium=website#${calendarHash}`;
}

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER_RAW}?text=${encodeURIComponent(message)}`;
}

export const HERO_CREDENTIALS = [
  {
    label: 'Formación UACh',
    detail: 'Psicólogo titulado · Universidad Austral de Chile',
  },
  {
    label: 'Docente ULagos',
    detail: 'Académico universitario · Universidad de Los Lagos',
  },
  {
    label: 'Club Español de Osorno',
    detail: 'Psicólogo Deportivo del primer equipo de básquetbol',
  },
  {
    label: 'Certificación WISC-V',
    detail: 'Evaluación cognitiva acreditada por CEDETI UC',
  },
];

export const SERVICE_AREAS: ServiceArea[] = [
  {
    id: 'adultos',
    kicker: 'Psicoterapia Clínica',
    modality: 'Presencial en Osorno · Online todo Chile',
    title: 'Psicoterapia Adultos y Adolescentes',
    priceLabel: '$24.000 – $28.000 CLP',
    priceNote: 'Sesión de 50 min · Boleta reembolsable en Isapre',
    description:
      'Abordaje cercano y estructurado para ansiedad, estrés laboral o académico, regulación emocional, autoestima y cambios vitales, trabajando desde la Terapia Cognitivo Conductual y Terapia Breve.',
    highlights: [
      'Objetivos claros acordados desde la primera sesión',
      'Feedback estructurado al cierre de cada encuentro',
      'Herramientas prácticas para aplicar entre sesiones',
    ],
    ctaLabel: 'Reservar esta atención',
    image: '/src/assets/images/clinic_osorno_space_1795921207958.jpg',
    imageAlt: 'Consulta clínica tranquila en Osorno para psicoterapia de adultos y adolescentes',
    bookingServiceId: 'adultos',
  },
  {
    id: 'infanto-juvenil',
    kicker: 'Área Infanto-Juvenil',
    modality: 'Presencial en Osorno · Online padres',
    title: 'Psicología Infanto-Juvenil y Acompañamiento a Padres',
    priceLabel: '$24.000 – $28.000 CLP',
    priceNote: 'Incluye coordinación con apoderados y colegio si se requiere',
    description:
      'Espacio respetuoso y seguro para niños, niñas y adolescentes, acompañado de orientación concreta para madres, padres y cuidadores frente a desafíos emocionales, conductuales o escolares.',
    highlights: [
      'Lenguaje cercano que facilita la confianza con adolescentes',
      'Pautas prácticas de crianza y comunicación familiar',
      'Seguimiento continuo con apoderados sin tecnicismos distantes',
    ],
    ctaLabel: 'Reservar esta atención',
    image: '/src/assets/images/psychologist_portrait_1795921206519.jpg',
    imageAlt: 'Ps. Aaron Ruiz Romero en consulta infanto-juvenil y orientación a padres',
    bookingServiceId: 'infanto-juvenil',
  },
  {
    id: 'deportiva',
    kicker: 'Rendimiento Deportivo',
    modality: 'Online todo Chile · Clubes y Deportistas',
    title: 'Psicología Deportiva',
    priceLabel: '$28.000 CLP',
    priceNote: 'Sesión individual · Planes a medida para clubes y selecciones',
    description:
      'Entrenamiento de habilidades mentales para deportistas competitivos, formativos y cuerpos técnicos: manejo de la presión, concentración en momentos críticos, confianza y retorno tras lesiones.',
    highlights: [
      'Experiencia activa en básquetbol profesional y formativo',
      'Rutinas precompetitivas y foco atencional en cancha',
      'Acompañamiento a entrenadores y equipos completos',
    ],
    ctaLabel: 'Reservar esta atención',
    image: '/src/assets/images/sports_psychology_court_1795921206214.jpg',
    imageAlt: 'Psicología deportiva aplicada en cancha con deportistas y cuerpo técnico',
    bookingServiceId: 'deportiva',
  },
  {
    id: 'wisc-v',
    kicker: 'Evaluación Psicométrica',
    modality: 'Presencial en Osorno · Certificación CEDETI UC',
    title: 'Evaluación Cognitiva WISC-V',
    priceLabel: '$90.000 CLP',
    priceNote: 'Proceso completo: entrevista, aplicación, informe y devolución',
    description:
      'Evaluación estandarizada de inteligencia para niños y adolescentes entre 6 y 16 años. Entrega un perfil claro de fortalezas y necesidades de apoyo para la familia y el establecimiento escolar.',
    highlights: [
      'Aplicación oficial acreditada por CEDETI UC',
      'Informe clínico-educacional válido para programas PIE o colegios',
      'Sesión de devolución explicada con claridad para padres',
    ],
    ctaLabel: 'Reservar esta atención',
    image: '/src/assets/images/wisc_cognitive_assessment_1795921207734.jpg',
    imageAlt: 'Evaluación cognitiva WISC-V con cubos y protocolo clínico estandarizado',
    bookingServiceId: 'wisc-v',
  },
  {
    id: 'parejas-informes',
    kicker: 'Vínculos y Documentación',
    modality: 'Presencial en Osorno · Online',
    title: 'Coaching de Parejas e Informes Psicológicos',
    priceLabel: '$45.000 CLP Parejas · $35.000 CLP Informes',
    priceNote: 'Sesiones de pareja de 60 min · Informes clínicos o escolares',
    description:
      'Espacio orientado a fortalecer acuerdos, comunicación efectiva y manejo de crisis en pareja; además de elaboración rigurosa de informes psicológicos clínicos o escolares cuando sean solicitados.',
    highlights: [
      'Coaching de Parejas ($45.000 CLP): foco en acuerdos y comunicación',
      'Informes Psicológicos ($35.000 CLP): redacción clara y fundamentada',
      'Entrega oportuna y revisión previa con el consultante',
    ],
    ctaLabel: 'Reservar esta atención',
    image: '/src/assets/images/clinic_osorno_space_1795921207958.jpg',
    imageAlt: 'Espacio terapéutico acogedor para coaching de parejas e informes psicológicos',
    bookingServiceId: 'parejas',
  },
];

export const BOOKING_SERVICES: BookingServiceOption[] = [
  {
    id: 'adultos',
    label: 'Psicoterapia Adultos y Adolescentes',
    price: '$24.000 – $28.000 CLP',
    duration: '50 min',
    supportsInPerson: true,
    supportsOnline: true,
  },
  {
    id: 'infanto-juvenil',
    label: 'Psicología Infanto-Juvenil y Padres',
    price: '$24.000 – $28.000 CLP',
    duration: '50 min',
    supportsInPerson: true,
    supportsOnline: true,
  },
  {
    id: 'deportiva',
    label: 'Psicología Deportiva (Individual / Clubes)',
    price: '$28.000 CLP',
    duration: '50 min',
    supportsInPerson: true,
    supportsOnline: true,
  },
  {
    id: 'wisc-v',
    label: 'Evaluación Cognitiva WISC-V (Proceso completo)',
    price: '$90.000 CLP',
    duration: 'Proceso 3 instancias',
    supportsInPerson: true,
    supportsOnline: false,
  },
  {
    id: 'parejas',
    label: 'Coaching de Parejas',
    price: '$45.000 CLP',
    duration: '60 min',
    supportsInPerson: true,
    supportsOnline: true,
  },
  {
    id: 'informes',
    label: 'Informe Psicológico Clínico o Escolar',
    price: '$35.000 CLP',
    duration: 'Evaluación y entrega',
    supportsInPerson: true,
    supportsOnline: true,
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 't1',
    author: 'Carolina M.',
    context: 'Madre de adolescente de 15 años · Osorno',
    profile: 'Padres',
    modalityLabel: 'Presencial Centro Médico Vertiente',
    focusArea: 'Psicoterapia Adolescente',
    avatarText: 'CM',
    quote:
      'Mi hijo no quería ir a ningún psicólogo después de una mala experiencia anterior. Aaron logró conectar con él desde la primera conversación, sin juzgarlo. Al terminar cada sesión nos entrega pautas concretas y realistas para acompañarlo en casa.',
  },
  {
    id: 't2',
    author: 'Matías R.',
    context: 'Base formativo · Liga de Básquetbol Sur',
    profile: 'Deportistas',
    modalityLabel: 'Atención Mixta · Osorno y Online',
    focusArea: 'Psicología Deportiva',
    avatarText: 'MR',
    quote:
      'En los últimos cuartos me bloqueaba cuando fallaba dos tiros seguidos. Trabajamos rutinas de respiración y foco entre jugadas que aplico directo en cancha. Se nota que Aaron conoce el ritmo real del camarín y la exigencia competitiva.',
  },
  {
    id: 't3',
    author: 'Javiera V.',
    context: 'Ingeniera comercial · Santiago',
    profile: 'Online',
    modalityLabel: 'Sesiones 100% Online',
    focusArea: 'Ansiedad y Estrés Laboral',
    avatarText: 'JV',
    quote:
      'Buscaba terapia práctica porque no me servía solo desahogarme sin saber qué hacer después. La puntualidad de Aaron y el resumen estructurado al final de cada sesión me ayudaron a ordenar mis límites laborales en pocas semanas.',
  },
  {
    id: 't4',
    author: 'Rodrigo S.',
    context: 'Padre de estudiante de 9 años · Puerto Varas',
    profile: 'Padres',
    modalityLabel: 'Evaluación WISC-V Presencial',
    focusArea: 'Evaluación Cognitiva WISC-V',
    avatarText: 'RS',
    quote:
      'El colegio nos pidió un WISC-V y teníamos temor de que nuestro hijo se sintiera presionado. Aaron hizo el proceso súper amable y respetuoso. El informe fue clarísimo y la devolución nos dio tranquilidad y un plan concreto.',
  },
  {
    id: 't5',
    author: 'Felipe A.',
    context: 'Arquitecto · Valdivia',
    profile: 'Adultos',
    modalityLabel: 'Atención Online',
    focusArea: 'Terapia Breve',
    avatarText: 'FA',
    quote:
      'Destaco su trato humano, directo y cero acartonado. Desde el primer día definimos qué queríamos trabajar y cómo medir avances. Cada cierre de sesión deja ideas claras para poner en práctica durante la semana.',
  },
  {
    id: 't6',
    author: 'Camila T.',
    context: 'Seleccionada regional de atletismo · Concepción',
    profile: 'Deportistas',
    modalityLabel: 'Sesiones 100% Online',
    focusArea: 'Manejo de Presión Competitiva',
    avatarText: 'CT',
    quote:
      'Entrenar la mente por videollamada fue mucho más efectivo de lo que imaginaba. Trabajamos mi diálogo interno antes de competir y logré sostener mi concentración en nacionales sin que los nervios me pasaran la cuenta.',
  },
];

export const WORK_STEPS = [
  {
    step: '01',
    title: 'Agendas tu hora',
    description:
      'Eliges el tipo de atención y modalidad (presencial en Centro Médico Vertiente, Osorno, u online para todo Chile) en menos de dos minutos o escribiendo por WhatsApp.',
    image: '/src/assets/images/clinic_osorno_space_1795921207958.jpg',
  },
  {
    step: '02',
    title: 'Sesión presencial u online',
    description:
      'Nos encontramos con puntualidad en un espacio cercano y de rigor clínico. Acordamos objetivos concretos desde la Terapia Cognitivo Conductual y Terapia Breve.',
    image: '/src/assets/images/psychologist_portrait_1795921206519.jpg',
  },
  {
    step: '03',
    title: 'Feedback estructurado y herramientas',
    description:
      'Cerramos cada sesión con una devolución clara de los avances, acuerdos y ejercicios prácticos para aplicar durante tu semana en lo cotidiano o deportivo.',
    image: '/src/assets/images/sports_psychology_court_1795921206214.jpg',
  },
];

export const FAQS: FaqItem[] = [
  {
    id: 'faq-1',
    question: '¿Qué puedo esperar de la primera sesión y del feedback al cierre?',
    answer:
      'La primera sesión busca escucharte sin juicios, ordenar lo que estás viviendo hoy y definir objetivos concretos de trabajo. Además, al cierre de cada sesión realizo un feedback estructurado: sintetizamos lo conversado y acuerdas herramientas o ejercicios breves para tu semana.',
  },
  {
    id: 'faq-2',
    question: '¿Las sesiones online tienen la misma efectividad que en Osorno?',
    answer:
      'Sí. Tanto la Terapia Cognitivo Conductual como la Terapia Breve y el entrenamiento en Psicología Deportiva mantienen plena efectividad por videollamada. Atiendo a pacientes y deportistas de Santiago, Concepción, Valdivia, Puerto Montt y todo Chile con total privacidad y puntualidad.',
  },
  {
    id: 'faq-3',
    question: '¿Cómo funciona la Evaluación Cognitiva WISC-V y qué incluye los $90.000 CLP?',
    answer:
      'El valor cerrado de $90.000 CLP cubre el proceso completo: entrevista inicial con madres, padres o cuidadores; 1 a 2 sesiones presenciales de aplicación en Centro Médico Vertiente (Osorno); corrección certificada CEDETI UC; informe clínico-educacional escrito y sesión de devolución explicada con claridad.',
  },
  {
    id: 'faq-4',
    question: '¿Entregan boleta para reembolsar en Isapre?',
    answer:
      'Sí. Cada sesión presencial u online emite boleta de honorarios electrónica válida para reembolso en todas las Isapres y seguros complementarios de salud según tu plan vigente.',
  },
  {
    id: 'faq-5',
    question: '¿Cómo trabajan con deportistas juveniles o clubes fuera de Osorno?',
    answer:
      'Trabajamos de forma 100% online con deportistas individuales y cuerpos técnicos de cualquier región de Chile, y de manera presencial en Osorno. Abordamos manejo de presión competitiva, foco atencional, recuperación de lesiones y dinámicas de equipo.',
  },
];

export const AVAILABLE_SLOTS = [
  { day: 'Lunes 07 Dic', times: ['10:00', '12:00', '16:30', '18:30'] },
  { day: 'Martes 08 Dic', times: ['09:30', '11:30', '15:30', '19:00'] },
  { day: 'Miércoles 09 Dic', times: ['10:30', '16:00', '17:30'] },
  { day: 'Jueves 10 Dic', times: ['09:00', '12:00', '17:00', '18:30'] },
];
