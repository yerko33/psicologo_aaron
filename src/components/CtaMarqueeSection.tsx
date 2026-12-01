import { motion } from 'motion/react';
import { MessageCircle } from 'lucide-react';
import { WHATSAPP_DISPLAY, buildWhatsAppUrl } from '../data/practiceData';

interface CtaMarqueeSectionProps {
  onOpenBooking: () => void;
}

const MARQUEE_ITEMS = [
  'Agendar sesión',
  'Osorno Presencial',
  '100% Online todo Chile',
  `WhatsApp ${WHATSAPP_DISPLAY}`,
  'Terapia Cognitivo Conductual',
  'Psicología Deportiva y WISC-V',
];

export function CtaMarqueeSection({ onOpenBooking }: CtaMarqueeSectionProps) {
  const whatsappUrl = buildWhatsAppUrl(
    'Hola Ps. Aaron Ruiz, me gustaría agendar una primera sesión.'
  );

  return (
    <section className="relative overflow-hidden bg-[#1e2618] text-white">
      {/* Background image with Melaty linear-gradient scrim */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: `linear-gradient(rgba(16, 20, 13, 0.56), rgba(16, 20, 13, 0.68)), url('/src/assets/images/sports_psychology_court_1795921206214.jpg')`,
        }}
      />

      {/* Top Frosted Glass Marquee Strip (Melaty .cta-marque) */}
      <div className="relative z-10 overflow-hidden border-b border-white/30 bg-black/20 py-4 backdrop-blur-[15px]">
        <div className="animate-marquee-fast items-center gap-10">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map(
            (text, idx) => (
              <div
                key={`${text}-${idx}`}
                className="flex items-center gap-10 whitespace-nowrap"
              >
                <span className="font-display text-sm font-medium uppercase tracking-wider text-white/95 sm:text-base">
                  {text}
                </span>
                <span aria-hidden="true" className="text-[#afb397]">
                  ·
                </span>
              </div>
            )
          )}
        </div>
      </div>

      {/* Main Full-Bleed CTA Content */}
      <div className="relative z-10 mx-auto flex max-w-[1440px] flex-col items-start justify-between gap-10 px-5 py-24 sm:px-8 lg:flex-row lg:items-end lg:px-16 lg:py-32">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.55 }}
          className="max-w-3xl"
        >
          <h2
            style={{ textWrap: 'balance' }}
            className="font-display text-[clamp(2rem,4vw,3.5rem)] font-medium leading-[1.12] tracking-tight text-white"
          >
            Comienza con una primera sesión pensada para escucharte y darte claridad práctica.
          </h2>
          <p className="mt-4 max-w-xl text-base text-white/85">
            Atención presencial en Centro Médico Vertiente, Osorno y 100% online para adultos, adolescentes, padres y deportistas de todo Chile.
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-4">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-white/40 bg-black/25 px-5 py-3 text-sm font-medium text-white backdrop-blur-md transition-colors hover:bg-white hover:text-[#3a3a3a] whitespace-nowrap"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>Escribir por WhatsApp ({WHATSAPP_DISPLAY})</span>
            </a>

            <button
              type="button"
              onClick={onOpenBooking}
              className="inline-flex items-center justify-center rounded-full bg-white px-6 py-3 text-sm font-semibold text-[#3a3a3a] transition-colors hover:bg-[#f5f5ea] lg:hidden cursor-pointer"
            >
              Agendar sesión
            </button>
          </div>
        </motion.div>

        {/* Melaty Signature 150x150 Circular Button */}
        <motion.button
          type="button"
          onClick={onOpenBooking}
          whileHover={{ scale: 1.06 }}
          whileTap={{ scale: 0.96 }}
          transition={{ duration: 0.2 }}
          className="hidden lg:flex h-[150px] w-[150px] shrink-0 items-center justify-center rounded-full bg-white p-4 text-center text-[#3a3a3a] shadow-lg transition-colors hover:bg-[#f5f5ea] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-4 focus-visible:ring-offset-[#1e2618]"
        >
          <span className="font-display text-base font-medium leading-snug">
            Agendar sesión
          </span>
        </motion.button>
      </div>
    </section>
  );
}
