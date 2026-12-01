import { AnimatePresence, motion } from 'motion/react';
import { Calendar, MessageCircle, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { WHATSAPP_DISPLAY, buildWhatsAppUrl } from '../data/practiceData';

interface NavbarProps {
  onOpenBooking: () => void;
  onSelectSpotlightTab: (tab: 'deportiva' | 'wisc-v') => void;
}

const NAV_LINKS = [
  { href: '#inicio', label: 'Inicio' },
  { href: '#especialidades', label: 'Especialidades' },
  { href: '#deportiva', label: 'Psicología Deportiva', tab: 'deportiva' as const },
  { href: '#wisc-v', label: 'Evaluación WISC-V', tab: 'wisc-v' as const },
  { href: '#testimonios', label: 'Testimonios' },
  { href: '#ubicacion', label: 'Ubicación' },
];

export function Navbar({ onOpenBooking, onSelectSpotlightTab }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 48);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!drawerOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setDrawerOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [drawerOpen]);

  const whatsappUrl = buildWhatsAppUrl(
    'Hola Ps. Aaron Ruiz, me gustaría consultar por disponibilidad de atención.'
  );

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-40 transition-colors duration-300 ${
          scrolled
            ? 'border-b border-[#d1d1d1] bg-[#fffff3]/95 text-[#3a3a3a] backdrop-blur-md'
            : 'border-b border-white/15 bg-black/20 text-white backdrop-blur-sm'
        }`}
      >
        <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-8 px-5 py-4 sm:px-8 lg:px-12">
          {/* Zone 1: Brand Wordmark */}
          <a
            href="#inicio"
            className="font-display text-lg font-semibold tracking-tight whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-current rounded"
          >
            Ps. Aaron Ruiz
          </a>

          {/* Zone 2: Single-line navigation links */}
          <nav
            aria-label="Navegación principal"
            className="hidden lg:flex items-center gap-6 text-sm font-medium"
          >
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => {
                  if (item.tab) onSelectSpotlightTab(item.tab);
                }}
                className={`whitespace-nowrap shrink-0 py-1 transition-opacity duration-150 hover:opacity-75 hover:underline hover:underline-offset-4 ${
                  scrolled ? 'text-[#3a3a3a]' : 'text-white/95'
                }`}
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Zone 3: Primary action + Melaty 3-bar full-screen menu trigger */}
          <div className="flex items-center gap-4 shrink-0">
            <button
              type="button"
              onClick={onOpenBooking}
              className={`inline-flex items-center justify-center rounded-full px-5 py-2 text-sm font-medium transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 ${
                scrolled
                  ? 'bg-[#5f6442] text-white hover:bg-[#314524] focus-visible:ring-[#5f6442]'
                  : 'bg-white text-[#3a3a3a] hover:bg-[#f5f5ea] focus-visible:ring-white'
              }`}
            >
              Reservar hora
            </button>

            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-label="Abrir menú completo"
              aria-expanded={drawerOpen}
              className="flex flex-col items-end justify-center gap-[5px] p-2 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-current rounded"
            >
              <span
                className={`block h-[2.5px] w-8 rounded-full transition-colors ${
                  scrolled ? 'bg-[#3a3a3a]' : 'bg-white'
                }`}
              />
              <span
                className={`block h-[2.5px] w-6 rounded-full transition-colors ${
                  scrolled ? 'bg-[#3a3a3a]' : 'bg-white'
                }`}
              />
              <span
                className={`block h-[2.5px] w-8 rounded-full transition-colors ${
                  scrolled ? 'bg-[#3a3a3a]' : 'bg-white'
                }`}
              />
            </button>
          </div>
        </div>
      </header>

      {/* Melaty signature full-screen #314524 navigation overlay */}
      <AnimatePresence>
        {drawerOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-50 flex flex-col bg-[#314524] text-white lg:flex-row"
            role="dialog"
            aria-modal="true"
            aria-label="Menú de navegación"
          >
            <button
              type="button"
              onClick={() => setDrawerOpen(false)}
              aria-label="Cerrar menú"
              className="absolute right-6 top-6 z-10 inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/25 text-white transition-colors hover:bg-white/10 cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>

            {/* Left 60%: Large uppercase Melaty navigation list */}
            <div className="flex flex-1 flex-col justify-between px-6 py-12 sm:px-12 lg:w-[60%] lg:px-16 lg:py-14">
              <p className="font-display text-sm font-medium tracking-wide text-[#afb397]">
                Ps. Aaron Ruiz Romero · psicologoaaronruiz.com
              </p>

              <nav className="my-8 flex flex-col gap-4 sm:gap-5">
                {NAV_LINKS.map((item, idx) => (
                  <motion.a
                    key={item.href}
                    href={item.href}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.04 * idx, duration: 0.28 }}
                    onClick={() => {
                      if (item.tab) onSelectSpotlightTab(item.tab);
                      setDrawerOpen(false);
                    }}
                    className="group flex items-baseline gap-4 font-display text-2xl font-medium uppercase tracking-tight text-white transition-transform duration-200 hover:translate-x-3 hover:text-[#f5f5ea] sm:text-4xl"
                  >
                    <span className="text-xs font-normal text-[#afb397] tabular-nums">
                      0{idx + 1}
                    </span>
                    <span>{item.label}</span>
                  </motion.a>
                ))}
              </nav>

              <div className="flex flex-wrap items-center gap-4 border-t border-white/15 pt-6">
                <button
                  type="button"
                  onClick={() => {
                    setDrawerOpen(false);
                    onOpenBooking();
                  }}
                  className="inline-flex items-center gap-2 rounded-full bg-[#fffff3] px-6 py-3 text-sm font-semibold text-[#314524] transition-colors hover:bg-[#f5f5ea] cursor-pointer"
                >
                  <Calendar className="h-4 w-4" aria-hidden="true" />
                  <span>Agendar sesión</span>
                </button>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-white/30 px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-white/10"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>WhatsApp {WHATSAPP_DISPLAY}</span>
                </a>
              </div>
            </div>

            {/* Right 40%: Editorial consultation room photo */}
            <div className="hidden lg:block lg:w-[40%] relative overflow-hidden border-l border-white/15">
              <img
                src="/src/assets/images/clinic_osorno_space_1795921207958.jpg"
                alt="Consulta Centro Médico Vertiente en Osorno"
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover opacity-85"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#314524] via-transparent to-[#314524]/40" />
              <div className="absolute bottom-10 left-10 right-10">
                <p className="font-marcellus text-2xl text-white">
                  Centro Médico Vertiente, Osorno y atención 100% online.
                </p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
