import { AnimatePresence, motion } from 'motion/react';
import {
  Calendar,
  Car,
  Laptop,
  MapPin,
  MessageCircle,
  Minus,
  Navigation,
  Plus,
} from 'lucide-react';
import { useState } from 'react';
import {
  FAQS,
  WHATSAPP_DISPLAY,
  buildWhatsAppUrl,
} from '../data/practiceData';

interface LocationContactSectionProps {
  onOpenBooking: () => void;
}

export function LocationContactSection({
  onOpenBooking,
}: LocationContactSectionProps) {
  const [mapZoom, setMapZoom] = useState<1 | 2>(1);
  const [mapLayer, setMapLayer] = useState<'ubicacion' | 'accesos'>('ubicacion');
  const [pinSelected, setPinSelected] = useState(true);
  const [openFaqId, setOpenFaqId] = useState<string>(FAQS[0].id);

  const whatsappDirectUrl = buildWhatsAppUrl(
    'Hola Ps. Aaron Ruiz, quiero consultar por horarios disponibles para atención presencial en Osorno u online.'
  );

  return (
    <section
      id="ubicacion"
      className="border-t border-[#d1d1d1] bg-[#fffff3] py-20 lg:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-16">
        {/* Melaty 2-Column Asymmetric Layout: Left = Location & Contact, Right = FAQ Accordion */}
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-16">
          {/* Left Column: Presencial Osorno + Online + Interactive Map Placeholder */}
          <div className="lg:col-span-6">
            <p className="text-sm font-medium text-[#5f6442]">
              Ubicación y Modalidades
            </p>
            <h2
              style={{ textWrap: 'balance' }}
              className="mt-2 font-display text-[clamp(2rem,3.4vw,3rem)] font-medium leading-[1.12] tracking-tight text-[#3a3a3a]"
            >
              Osorno Presencial y 100% Online para todo Chile
            </h2>

            {/* Modality Cards */}
            <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="border border-[#d1d1d1] bg-[#f5f5ea]/65 p-5">
                <div className="flex items-center gap-2 text-xs font-medium text-[#5f6442]">
                  <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Presencial · Región de Los Lagos</span>
                </div>
                <h3 className="mt-2 font-display text-lg font-semibold text-[#3a3a3a]">
                  Centro Médico Vertiente, Osorno
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#4a4a45]">
                  Box clínico tranquilo para adultos, adolescentes, evaluación WISC-V y orientación a padres.
                </p>
              </div>

              <div className="border border-[#d1d1d1] bg-[#f5f5ea]/65 p-5">
                <div className="flex items-center gap-2 text-xs font-medium text-[#5f6442]">
                  <Laptop className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>100% Online · Todo Chile</span>
                </div>
                <h3 className="mt-2 font-display text-lg font-semibold text-[#3a3a3a]">
                  Videollamada privada
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#4a4a45]">
                  Psicoterapia, psicología deportiva y coaching de parejas con boleta reembolsable en Isapre.
                </p>
              </div>
            </div>

            {/* Interactive Map Placeholder for Centro Médico Vertiente, Osorno */}
            <div className="mt-6 overflow-hidden border border-[#d1d1d1] bg-white">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#d1d1d1] bg-[#f5f5ea] px-4 py-3">
                <div>
                  <p className="font-display text-sm font-semibold text-[#3a3a3a]">
                    Mapa interactivo · Centro Médico Vertiente
                  </p>
                  <p className="text-xs text-[#5a5a52]">
                    Osorno, Región de Los Lagos
                  </p>
                </div>

                <div className="inline-flex items-center gap-1 rounded-full border border-[#d1d1d1] bg-[#fffff3] p-1">
                  <button
                    type="button"
                    onClick={() => setMapLayer('ubicacion')}
                    className={`rounded-full px-3 py-1 text-xs font-medium transition-colors cursor-pointer ${
                      mapLayer === 'ubicacion'
                        ? 'bg-[#5f6442] text-white'
                        : 'text-[#3a3a3a] hover:bg-[#f5f5ea]'
                    }`}
                  >
                    Mapa
                  </button>
                  <button
                    type="button"
                    onClick={() => setMapLayer('accesos')}
                    className={`rounded-full px-3 py-1 text-xs font-medium transition-colors cursor-pointer ${
                      mapLayer === 'accesos'
                        ? 'bg-[#5f6442] text-white'
                        : 'text-[#3a3a3a] hover:bg-[#f5f5ea]'
                    }`}
                  >
                    Accesos
                  </button>
                </div>
              </div>

              <div className="relative h-[280px] overflow-hidden bg-[#f5f5ea]">
                <div
                  className="h-full w-full transition-transform duration-200 ease-out"
                  style={{ transform: `scale(${mapZoom === 2 ? 1.18 : 1})` }}
                >
                  <svg
                    viewBox="0 0 600 320"
                    className="h-full w-full"
                    role="img"
                    aria-label="Mapa referencial de Centro Médico Vertiente en Osorno"
                  >
                    <rect width="600" height="320" fill="#f5f5ea" />
                    <path
                      d="M 0 54 Q 160 80 320 44 T 600 58"
                      fill="none"
                      stroke="#afb397"
                      strokeOpacity="0.55"
                      strokeWidth="18"
                    />
                    <g fill="#fffff3" stroke="#5f6442" strokeOpacity="0.22" strokeWidth="1.5">
                      <rect x="35" y="88" width="115" height="62" rx="3" />
                      <rect x="172" y="88" width="122" height="62" rx="3" />
                      <rect x="316" y="88" width="122" height="62" rx="3" />
                      <rect x="460" y="88" width="102" height="62" rx="3" />

                      <rect x="35" y="170" width="115" height="66" rx="3" />
                      <rect x="172" y="170" width="122" height="66" rx="3" fill="#e8ebda" />
                      <rect x="316" y="170" width="122" height="66" rx="3" />
                      <rect x="460" y="170" width="102" height="66" rx="3" />
                    </g>

                    <g stroke="#5f6442" strokeOpacity="0.3" strokeWidth="2">
                      <line x1="20" y1="160" x2="580" y2="160" />
                      <line x1="20" y1="248" x2="580" y2="248" />
                      <line x1="160" y1="75" x2="160" y2="300" />
                      <line x1="305" y1="75" x2="305" y2="300" />
                      <line x1="448" y1="75" x2="448" y2="300" />
                    </g>

                    {mapLayer === 'accesos' && (
                      <g>
                        <path
                          d="M 160 295 L 160 160 L 233 160 L 233 195"
                          fill="none"
                          stroke="#314524"
                          strokeWidth="3.5"
                          strokeDasharray="6 4"
                        />
                        <circle cx="335" cy="195" r="13" fill="#5f6442" fillOpacity="0.18" />
                        <text
                          x="335"
                          y="199"
                          textAnchor="middle"
                          fontSize="11"
                          fontWeight="700"
                          fill="#314524"
                        >
                          E
                        </text>
                      </g>
                    )}

                    <text x="48" y="153" fontSize="11" fill="#5f6442" fontWeight="600">
                      Centro Osorno
                    </text>
                    <text x="45" y="38" fontSize="11" fill="#314524" fontWeight="600">
                      Río Damas
                    </text>
                  </svg>
                </div>

                <button
                  type="button"
                  onClick={() => setPinSelected((prev) => !prev)}
                  aria-label="Ver detalles de Centro Médico Vertiente"
                  className="absolute left-[39%] top-[56%] -translate-x-1/2 -translate-y-1/2 flex flex-col items-center cursor-pointer"
                >
                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#314524] text-white shadow-md">
                    <MapPin className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <span className="mt-1 rounded-full bg-[#5f6442] px-3 py-0.5 text-[11px] font-medium text-white shadow-sm whitespace-nowrap">
                    Centro Médico Vertiente
                  </span>
                </button>

                <div className="absolute right-3 top-3 flex flex-col gap-1 border border-[#d1d1d1] bg-[#fffff3] p-1">
                  <button
                    type="button"
                    onClick={() => setMapZoom(2)}
                    aria-label="Acercar mapa"
                    className="flex h-7 w-7 items-center justify-center text-[#3a3a3a] hover:bg-[#f5f5ea] cursor-pointer"
                  >
                    <Plus className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setMapZoom(1)}
                    aria-label="Alejar mapa"
                    className="flex h-7 w-7 items-center justify-center text-[#3a3a3a] hover:bg-[#f5f5ea] cursor-pointer"
                  >
                    <Minus className="h-3.5 w-3.5" />
                  </button>
                </div>

                {pinSelected && (
                  <div className="absolute inset-x-3 bottom-3 border border-[#d1d1d1] bg-[#fffff3]/95 px-4 py-2.5 backdrop-blur-xs">
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#3a3a3a]">
                      <span className="font-semibold">
                        Centro Médico Vertiente, Osorno
                      </span>
                      <div className="flex items-center gap-3 text-[#5f6442]">
                        <span className="inline-flex items-center gap-1">
                          <Car className="h-3.5 w-3.5" aria-hidden="true" />
                          Estacionamiento cercano
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <Navigation className="h-3.5 w-3.5" aria-hidden="true" />
                          Acceso directo
                        </span>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Direct WhatsApp + Online Agenda Buttons */}
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a
                href={whatsappDirectUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full border border-[#5f6442] bg-[#fffff3] px-5 py-2.5 text-sm font-medium text-[#314524] transition-colors hover:bg-[#f5f5ea] whitespace-nowrap"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>WhatsApp {WHATSAPP_DISPLAY}</span>
              </a>

              <button
                type="button"
                onClick={onOpenBooking}
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full bg-[#5f6442] px-6 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#314524] whitespace-nowrap cursor-pointer"
              >
                <Calendar className="h-4 w-4" aria-hidden="true" />
                <span>Ir a Agenda Online</span>
              </button>
            </div>
          </div>

          {/* Right Column: Melaty Signature FAQ Accordion */}
          <div className="lg:col-span-6">
            <p className="text-sm font-medium text-[#5f6442]">
              Preguntas Frecuentes
            </p>
            <h3 className="mt-2 font-display text-2xl font-medium tracking-tight text-[#3a3a3a] sm:text-3xl">
              Dudas habituales antes de agendar
            </h3>
            <p className="mt-3 text-base text-[#5a5a52]">
              Respuestas directas sobre las sesiones, la evaluación WISC-V, reembolsos en Isapre y atención online.
            </p>

            <div className="mt-8 border-b border-[#d1d1d1]">
              {FAQS.map((faq) => {
                const isOpen = openFaqId === faq.id;
                return (
                  <div key={faq.id} className="border-t border-[#d1d1d1]">
                    <button
                      type="button"
                      onClick={() =>
                        setOpenFaqId((prev) => (prev === faq.id ? '' : faq.id))
                      }
                      aria-expanded={isOpen}
                      className="flex w-full items-center justify-between gap-4 py-6 text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5f6442]"
                    >
                      <span className="font-display text-base font-semibold text-[#3a3a3a] sm:text-lg">
                        {faq.question}
                      </span>
                      <motion.span
                        animate={{ rotate: isOpen ? 45 : 0 }}
                        transition={{ duration: 0.2 }}
                        className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#d1d1d1] text-[#5f6442]"
                      >
                        <Plus className="h-4 w-4" aria-hidden="true" />
                      </motion.span>
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                          className="overflow-hidden"
                        >
                          <p className="pb-6 pr-8 text-sm leading-relaxed text-[#4a4a45] sm:text-base">
                            {faq.answer}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
