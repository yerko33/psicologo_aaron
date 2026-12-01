import { FormEvent, useState } from 'react';
import {
  PRACTICE_DOMAIN,
  PRACTICE_EMAIL,
  WHATSAPP_DISPLAY,
  buildWhatsAppUrl,
} from '../data/practiceData';

interface FooterProps {
  onOpenBooking: () => void;
  onSelectSpotlightTab: (tab: 'deportiva' | 'wisc-v') => void;
}

export function Footer({ onOpenBooking, onSelectSpotlightTab }: FooterProps) {
  const [quickQuestion, setQuickQuestion] = useState('');
  const [sentNotice, setSentNotice] = useState(false);

  const handleQuickConsult = (e: FormEvent) => {
    e.preventDefault();
    setSentNotice(true);
  };

  const whatsappQuickHref = buildWhatsAppUrl(
    quickQuestion.trim()
      ? `Hola Ps. Aaron Ruiz, te consulto desde psicologoaaronruiz.com: ${quickQuestion.trim()}`
      : 'Hola Ps. Aaron Ruiz, te escribo desde psicologoaaronruiz.com para realizar una consulta.'
  );

  return (
    <footer className="border-t border-[#d1d1d1] bg-[#fffff3]">
      {/* Melaty Top Split Row: Left 65% Dark Photographic Inquiry Box + Right 35% Cream Nav Panel */}
      <div className="flex flex-col lg:flex-row">
        {/* Left Photographic Consultation Box (Melaty .newsletter-wrapper) */}
        <div
          className="relative flex flex-col justify-center px-6 py-16 text-white sm:px-12 lg:w-[62%] lg:px-20 lg:py-20 bg-cover bg-center"
          style={{
            backgroundImage: `linear-gradient(rgba(16, 20, 13, 0.72), rgba(16, 20, 13, 0.76)), url('/src/assets/images/clinic_osorno_space_1795921207958.jpg')`,
          }}
        >
          <div className="max-w-xl">
            <h3 className="font-display text-2xl font-medium text-white sm:text-3xl">
              ¿Tienes una duda antes de reservar tu hora?
            </h3>
            <p className="mt-2 text-sm text-white/80">
              Escríbeme tu consulta breve y contáctame directo por WhatsApp ({WHATSAPP_DISPLAY}) o agenda en línea.
            </p>

            <form
              onSubmit={handleQuickConsult}
              className="mt-6 flex flex-col gap-3 sm:flex-row"
            >
              <input
                type="text"
                value={quickQuestion}
                onChange={(e) => {
                  setQuickQuestion(e.target.value);
                  setSentNotice(false);
                }}
                placeholder="Ej. Consulta por WISC-V o horario online..."
                aria-label="Escribe una consulta breve"
                className="flex-1 bg-[#fffff3] px-4 py-3 text-sm text-[#3a3a3a] placeholder:text-[#7a7a72] focus:outline-none"
              />
              <a
                href={whatsappQuickHref}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setSentNotice(true)}
                className="inline-flex items-center justify-center bg-[#5f6442] px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-[#314524] whitespace-nowrap"
              >
                Enviar por WhatsApp
              </a>
            </form>

            {sentNotice && (
              <p className="mt-3 text-xs text-[#f5f5ea]">
                Mensaje listo para enviar por WhatsApp a Ps. Aaron Ruiz ({WHATSAPP_DISPLAY}).
              </p>
            )}
          </div>
        </div>

        {/* Right #f5f5ea Navigation Panel (Melaty .footer-nav-wrapper) */}
        <div className="flex flex-col justify-between bg-[#f5f5ea] px-6 py-12 sm:px-12 lg:w-[38%] lg:px-16 lg:py-16">
          <div>
            <p className="font-display text-sm font-semibold text-[#5f6442]">
              Secciones:
            </p>
            <ul className="mt-4 space-y-2.5 text-base font-medium text-[#3a3a3a]">
              <li>
                <a href="#inicio" className="hover:text-[#5f6442] transition-colors">
                  Inicio
                </a>
              </li>
              <li>
                <a
                  href="#especialidades"
                  className="hover:text-[#5f6442] transition-colors"
                >
                  Especialidades y Valores
                </a>
              </li>
              <li>
                <a
                  href="#deportiva"
                  onClick={() => onSelectSpotlightTab('deportiva')}
                  className="hover:text-[#5f6442] transition-colors"
                >
                  Psicología Deportiva
                </a>
              </li>
              <li>
                <a
                  href="#wisc-v"
                  onClick={() => onSelectSpotlightTab('wisc-v')}
                  className="hover:text-[#5f6442] transition-colors"
                >
                  Evaluación Cognitiva WISC-V
                </a>
              </li>
              <li>
                <a
                  href="#testimonios"
                  className="hover:text-[#5f6442] transition-colors"
                >
                  Testimonios
                </a>
              </li>
              <li>
                <a
                  href="#ubicacion"
                  className="hover:text-[#5f6442] transition-colors"
                >
                  Ubicación y Preguntas
                </a>
              </li>
            </ul>
          </div>

          <div className="mt-8 border-t border-[#d1d1d1] pt-6 text-sm text-[#4a4a45]">
            <p className="font-semibold text-[#3a3a3a]">
              Centro Médico Vertiente, Osorno
            </p>
            <p className="mt-1">
              Correo:{' '}
              <a href={`mailto:${PRACTICE_EMAIL}`} className="underline">
                {PRACTICE_EMAIL}
              </a>
            </p>
            <button
              type="button"
              onClick={onOpenBooking}
              className="mt-4 inline-flex items-center justify-center rounded-full bg-[#5f6442] px-5 py-2 text-xs font-medium text-white transition-colors hover:bg-[#314524] cursor-pointer"
            >
              Reservar hora online
            </button>
          </div>
        </div>
      </div>

      {/* Bottom Olive-Sage Brand Bar (Melaty .footer-bottom-wrapper) */}
      <div className="bg-[#5f6442] px-6 py-8 text-white sm:px-12 lg:px-16">
        <div className="mx-auto flex max-w-[1440px] flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl">
              Ps. Aaron Ruiz
            </p>
            <p className="mt-1 text-xs text-[#f5f5ea]/85">
              Ps. Aaron Ruiz Romero · {PRACTICE_DOMAIN}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-[#f5f5ea]/85">
            <span>Osorno, Región de Los Lagos</span>
            <span aria-hidden="true">·</span>
            <span>Atención presencial y 100% online</span>
            <span aria-hidden="true">·</span>
            <span>© {new Date().getFullYear()} Ps. Aaron Ruiz Romero</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
