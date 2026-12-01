import { AnimatePresence, motion } from 'motion/react';
import { ExternalLink, MessageCircle, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import {
  BOOKING_SERVICES,
  ServiceId,
  WHATSAPP_DISPLAY,
  buildAgendaUrl,
  buildWhatsAppUrl,
} from '../data/practiceData';

interface BookingModalProps {
  isOpen: boolean;
  initialServiceId: ServiceId;
  onClose: () => void;
}

export function BookingModal({
  isOpen,
  initialServiceId,
  onClose,
}: BookingModalProps) {
  const [selectedServiceId, setSelectedServiceId] = useState<ServiceId>('adultos');
  const [modality, setModality] = useState<'presencial' | 'online'>('presencial');
  const [patientName, setPatientName] = useState('');
  const [notes, setNotes] = useState('');

  useEffect(() => {
    if (isOpen) {
      const normalizedId: ServiceId =
        initialServiceId === 'parejas-informes' ? 'parejas' : initialServiceId;
      setSelectedServiceId(normalizedId);
      const serviceMeta = BOOKING_SERVICES.find((s) => s.id === normalizedId);
      if (serviceMeta && !serviceMeta.supportsOnline) {
        setModality('presencial');
      }
    }
  }, [isOpen, initialServiceId]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  const currentService =
    BOOKING_SERVICES.find((s) => s.id === selectedServiceId) ?? BOOKING_SERVICES[0];

  const modalityText =
    modality === 'presencial'
      ? 'Presencial (Centro Médico Vertiente, Osorno)'
      : '100% Online (Videollamada)';

  const agendaHref = buildAgendaUrl(selectedServiceId, modality);

  const whatsappMessage = `Hola Ps. Aaron Ruiz, quiero reservar hora para *${currentService.label}* (${currentService.price}) en modalidad *${modalityText}*.${
    patientName.trim() ? ` Nombre: ${patientName.trim()}.` : ''
  }${notes.trim() ? ` Comentario: ${notes.trim()}` : ''}`;

  const whatsappHref = buildWhatsAppUrl(whatsappMessage);

  const handleServiceChange = (newId: ServiceId) => {
    setSelectedServiceId(newId);
    const found = BOOKING_SERVICES.find((s) => s.id === newId);
    if (found && !found.supportsOnline) {
      setModality('presencial');
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="booking-modal-title"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="relative max-h-[92vh] w-full max-w-xl overflow-y-auto border border-[#d1d1d1] bg-[#fffff3] p-6 sm:p-8 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-[#d1d1d1] pb-4">
              <div>
                <p className="text-xs font-semibold text-[#5f6442]">
                  Agenda directa · Ps. Aaron Ruiz Romero
                </p>
                <h2
                  id="booking-modal-title"
                  className="mt-1 font-display text-xl font-semibold text-[#3a3a3a] sm:text-2xl"
                >
                  Reservar hora de atención
                </h2>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Cerrar ventana de reserva"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#d1d1d1] text-[#3a3a3a] transition-colors hover:bg-[#f5f5ea] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-5 space-y-5">
              {/* 1. Service selector */}
              <div>
                <label
                  htmlFor="booking-service"
                  className="block text-sm font-semibold text-[#3a3a3a]"
                >
                  1. Elige el tipo de atención
                </label>
                <select
                  id="booking-service"
                  value={selectedServiceId}
                  onChange={(e) => handleServiceChange(e.target.value as ServiceId)}
                  className="mt-1.5 w-full border border-[#d1d1d1] bg-white px-3.5 py-2.5 text-sm font-medium text-[#3a3a3a] focus:border-[#5f6442] focus:outline-none"
                >
                  {BOOKING_SERVICES.map((service) => (
                    <option key={service.id} value={service.id}>
                      {service.label} — {service.price}
                    </option>
                  ))}
                </select>
                <p className="mt-1.5 text-xs text-[#5a5a52] tabular-nums">
                  Duración estimada: {currentService.duration} · Valor:{' '}
                  <strong className="font-semibold text-[#314524]">
                    {currentService.price}
                  </strong>
                </p>
              </div>

              {/* 2. Modality selector */}
              <div>
                <span className="block text-sm font-semibold text-[#3a3a3a]">
                  2. Modalidad de atención
                </span>
                <div className="mt-1.5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  <button
                    type="button"
                    onClick={() => setModality('presencial')}
                    className={`border px-4 py-2.5 text-left text-sm transition-colors cursor-pointer ${
                      modality === 'presencial'
                        ? 'border-[#5f6442] bg-[#f5f5ea] font-semibold text-[#314524]'
                        : 'border-[#d1d1d1] bg-white text-[#3a3a3a] hover:bg-[#f5f5ea]/50'
                    }`}
                  >
                    <span className="block">Presencial en Osorno</span>
                    <span className="mt-0.5 block text-xs font-normal text-[#5a5a52]">
                      Centro Médico Vertiente
                    </span>
                  </button>

                  <button
                    type="button"
                    disabled={!currentService.supportsOnline}
                    onClick={() => setModality('online')}
                    className={`border px-4 py-2.5 text-left text-sm transition-colors ${
                      !currentService.supportsOnline
                        ? 'cursor-not-allowed border-[#d1d1d1] bg-neutral-100 text-neutral-400'
                        : modality === 'online'
                        ? 'cursor-pointer border-[#5f6442] bg-[#f5f5ea] font-semibold text-[#314524]'
                        : 'cursor-pointer border-[#d1d1d1] bg-white text-[#3a3a3a] hover:bg-[#f5f5ea]/50'
                    }`}
                  >
                    <span className="block">100% Online</span>
                    <span className="mt-0.5 block text-xs font-normal text-[#5a5a52]">
                      {currentService.supportsOnline
                        ? 'Videollamada todo Chile'
                        : 'Evaluación WISC-V solo presencial'}
                    </span>
                  </button>
                </div>
              </div>

              {/* 3. Optional data for prefilled WhatsApp */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="patient-name"
                    className="block text-sm font-semibold text-[#3a3a3a]"
                  >
                    Tu nombre (para WhatsApp)
                  </label>
                  <input
                    id="patient-name"
                    type="text"
                    value={patientName}
                    onChange={(e) => setPatientName(e.target.value)}
                    placeholder="Ej. Camila González"
                    className="mt-1.5 w-full border border-[#d1d1d1] bg-white px-3.5 py-2 text-sm text-[#3a3a3a] placeholder:text-[#8c8c8c] focus:border-[#5f6442] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="booking-notes"
                    className="block text-sm font-semibold text-[#3a3a3a]"
                  >
                    Horario o motivo (opcional)
                  </label>
                  <input
                    id="booking-notes"
                    type="text"
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Ej. Tardes, WISC-V, deporte..."
                    className="mt-1.5 w-full border border-[#d1d1d1] bg-white px-3.5 py-2 text-sm text-[#3a3a3a] placeholder:text-[#8c8c8c] focus:border-[#5f6442] focus:outline-none"
                  />
                </div>
              </div>

              {/* Summary Box */}
              <div className="border border-[#d1d1d1] bg-[#f5f5ea] p-4 text-xs text-[#4a4a45]">
                <p className="font-semibold text-[#314524]">
                  Selección lista para agendar:
                </p>
                <p className="mt-1">
                  {currentService.label} · {modalityText} ·{' '}
                  <span className="font-semibold tabular-nums">{currentService.price}</span>
                </p>
                <p className="mt-1 text-[#5a5a52]">
                  Al hacer clic en «Ir a Agenda Online» te llevamos directo al calendario{' '}
                  {modality === 'online' ? 'Online' : 'Presencial en Osorno'} con tu selección preparada.
                </p>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col-reverse gap-3 border-t border-[#d1d1d1] pt-5 sm:flex-row sm:items-center sm:justify-between">
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full border border-[#5f6442] bg-white px-4 py-2.5 text-sm font-medium text-[#314524] transition-colors hover:bg-[#f5f5ea] whitespace-nowrap"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>Consultar por WhatsApp ({WHATSAPP_DISPLAY})</span>
                </a>

                <a
                  href={agendaHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full bg-[#5f6442] px-6 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#314524] whitespace-nowrap"
                >
                  <span>Ir a Agenda Online</span>
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
