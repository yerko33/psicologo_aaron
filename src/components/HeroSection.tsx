import { motion } from 'motion/react';
import { MessageCircle } from 'lucide-react';
import { useState } from 'react';
import { WHATSAPP_DISPLAY, buildWhatsAppUrl } from '../data/practiceData';

interface HeroSectionProps {
  onOpenBooking: () => void;
}

export function HeroSection({ onOpenBooking }: HeroSectionProps) {
  const [portraitError, setPortraitError] = useState(false);

  const whatsappHeroUrl = buildWhatsAppUrl(
    'Hola Ps. Aaron Ruiz, me gustaría consultar por disponibilidad de hora y modalidad de atención.'
  );

  return (
    <section
      id="inicio"
      className="relative flex min-h-[100vh] flex-col justify-between overflow-hidden bg-[#1e2618] text-white"
    >
      {/* Parallax Background Image with Melaty dark scrim */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-cover bg-center lg:bg-fixed"
        style={{
          backgroundImage: `linear-gradient(0deg, rgba(16, 20, 13, 0.88) 8%, rgba(16, 20, 13, 0.36) 100%), url('/src/assets/images/clinic_osorno_space_1795921207958.jpg')`,
        }}
      />

      <div className="relative z-10 mx-auto flex w-full max-w-[1440px] flex-1 flex-col justify-between px-5 pt-24 pb-10 sm:px-8 lg:px-16 lg:pt-28 lg:pb-12">
        {/* Top Frosted Glass Social Proof Card (Melaty .social-proof-card) */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="mt-2 flex w-full max-w-[430px] items-stretch gap-4 rounded-[2px] border border-[#8c8c8ca8] bg-black/25 p-2 backdrop-blur-[20px] shadow-[0_2px_12px_rgba(0,0,0,0.2)]"
        >
          <div className="w-1/2 overflow-hidden bg-[#314524]">
            {!portraitError ? (
              <img
                src="/src/assets/images/psychologist_portrait_1795921206519.jpg"
                alt="Ps. Aaron Ruiz Romero"
                referrerPolicy="no-referrer"
                onError={() => setPortraitError(true)}
                className="aspect-[3/2] h-full w-full object-cover object-top"
              />
            ) : (
              <div className="flex aspect-[3/2] h-full w-full items-center justify-center bg-[#314524] text-xs font-medium text-white">
                Ps. Aaron Ruiz
              </div>
            )}
          </div>

          <div className="flex w-1/2 flex-col justify-between py-1 pr-2">
            {/* Overlapping circular avatars just like Melaty */}
            <div className="flex items-center -space-x-2">
              {['CM', 'MR', 'JV'].map((initials, idx) => (
                <span
                  key={initials}
                  className={`inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#d1d1d1] text-[11px] font-semibold text-white ${
                    idx === 0
                      ? 'bg-[#5f6442]'
                      : idx === 1
                      ? 'bg-[#314524]'
                      : 'bg-[#767c55]'
                  }`}
                >
                  {initials}
                </span>
              ))}
            </div>

            <div className="mt-2">
              <p className="font-display text-lg font-semibold leading-tight text-white tabular-nums">
                4,9 / 5,0
              </p>
              <p className="mt-0.5 text-xs leading-snug text-white/85">
                Osorno presencial y 100% online
              </p>
            </div>
          </div>
        </motion.div>

        {/* Bottom Hero Title Wrapper + 150px Circular CTA */}
        <div className="mt-12 flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-end">
          <div className="max-w-4xl">
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.08 }}
              className="mb-4 text-sm font-medium text-[#f5f5ea]/90"
            >
              Ps. Aaron Ruiz Romero · Centro Médico Vertiente, Osorno y Online
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
              style={{ textWrap: 'balance' }}
              className="font-display text-[clamp(2.25rem,4.9vw,4.75rem)] font-medium leading-[1.06] tracking-tight text-white"
            >
              Psicología Clínica, Deportiva y Evaluación Cognitiva en Osorno y Online
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.22 }}
              className="mt-5 max-w-2xl text-base leading-relaxed text-white/85 sm:text-lg"
            >
              Enfoque práctico basado en{' '}
              <strong className="font-semibold text-white">
                Terapia Cognitivo Conductual y Terapia Breve
              </strong>
              , con{' '}
              <strong className="font-semibold text-white">
                feedback estructurado al cierre de cada sesión
              </strong>{' '}
              para que salgas con herramientas claras desde el primer día.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="mt-7 flex flex-wrap items-center gap-4"
            >
              <a
                href={whatsappHeroUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/40 bg-black/25 px-5 py-3 text-sm font-medium text-white backdrop-blur-md transition-colors hover:bg-white hover:text-[#3a3a3a] whitespace-nowrap"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>Consultar por WhatsApp ({WHATSAPP_DISPLAY})</span>
              </a>

              <button
                type="button"
                onClick={onOpenBooking}
                className="inline-flex items-center justify-center rounded-full bg-white px-6 py-3 text-sm font-semibold text-[#3a3a3a] transition-colors hover:bg-[#f5f5ea] lg:hidden cursor-pointer"
              >
                Agendar sesión
              </button>
            </motion.div>
          </div>

          {/* Melaty Signature 150x150 Circular Button */}
          <motion.button
            type="button"
            onClick={onOpenBooking}
            initial={{ opacity: 0, scale: 0.88 }}
            animate={{ opacity: 1, scale: 1 }}
            whileHover={{ scale: 1.06 }}
            whileTap={{ scale: 0.96 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="hidden lg:flex h-[150px] w-[150px] shrink-0 items-center justify-center rounded-full bg-white p-4 text-center text-[#3a3a3a] shadow-lg transition-colors hover:bg-[#f5f5ea] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-4 focus-visible:ring-offset-[#1e2618]"
          >
            <span className="font-display text-base font-medium leading-snug">
              Agendar sesión
            </span>
          </motion.button>
        </div>
      </div>
    </section>
  );
}
