import { motion } from 'motion/react';
import { ArrowUpRight, Check } from 'lucide-react';
import { SERVICE_AREAS, ServiceId } from '../data/practiceData';

interface ServicesSectionProps {
  onSelectService: (serviceId: ServiceId) => void;
}

export function ServicesSection({ onSelectService }: ServicesSectionProps) {
  const featuredServices = SERVICE_AREAS.slice(0, 2);
  const specializedServices = SERVICE_AREAS.slice(2);

  return (
    <section
      id="especialidades"
      className="border-b border-[#d1d1d1] bg-[#fffff3] py-20 lg:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-16">
        {/* Melaty centered display heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="mx-auto max-w-3xl text-center"
        >
          <p className="text-sm font-medium text-[#5f6442]">
            Áreas de Atención y Valores
          </p>
          <h2
            style={{ textWrap: 'balance' }}
            className="mt-3 font-display text-[clamp(2rem,3.6vw,3.25rem)] font-medium leading-[1.12] tracking-tight text-[#3a3a3a]"
          >
            Atención personalizada para cada etapa y objetivo
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#5a5a52]">
            Cinco áreas claras con valores transparentes en pesos chilenos, reemplazando listas confusas por acompañamiento concreto y humano.
          </p>
        </motion.div>

        {/* Top 2 Large Melaty Photographic Editorial Cards */}
        <div className="mt-14 grid grid-cols-1 border-t border-l border-[#d1d1d1] lg:grid-cols-2">
          {featuredServices.map((service) => (
            <article
              key={service.id}
              className="group flex flex-col justify-between border-r border-b border-[#d1d1d1] bg-[#fffff3]"
            >
              {/* Photographic Header with Melaty Hover Zoom */}
              <div className="relative h-72 overflow-hidden sm:h-80">
                <img
                  src={service.image}
                  alt={service.imageAlt}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-105"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent"
                />
                <div className="absolute inset-x-6 bottom-6 text-white">
                  <p className="text-xs font-medium text-[#f5f5ea]/90">
                    {service.kicker} · {service.modality}
                  </p>
                  <h3 className="mt-1.5 font-display text-2xl font-medium leading-tight text-white sm:text-3xl">
                    {service.title}
                  </h3>
                </div>
              </div>

              {/* Card Body */}
              <div className="flex flex-1 flex-col justify-between p-6 sm:p-8">
                <div>
                  <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[#d1d1d1] pb-4">
                    <span className="font-display text-2xl font-semibold text-[#314524] tabular-nums">
                      {service.priceLabel}
                    </span>
                    {service.priceNote && (
                      <span className="text-xs text-[#5a5a52]">{service.priceNote}</span>
                    )}
                  </div>

                  <p className="mt-4 text-sm leading-relaxed text-[#4a4a45] sm:text-base">
                    {service.description}
                  </p>

                  <ul className="mt-5 space-y-2">
                    {service.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm text-[#3a3a3a]"
                      >
                        <Check
                          className="mt-0.5 h-4 w-4 shrink-0 text-[#5f6442]"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-7 pt-2">
                  <button
                    type="button"
                    onClick={() => onSelectService(service.bookingServiceId)}
                    className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full bg-[#5f6442] px-6 py-2.5 text-sm font-medium text-white transition-colors duration-200 hover:bg-[#314524] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5f6442] focus-visible:ring-offset-2"
                  >
                    <span>{service.ctaLabel}</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Bottom 3 Specialized Cards in Melaty hairline 1px grid */}
        <div className="grid grid-cols-1 border-l border-[#d1d1d1] md:grid-cols-3">
          {specializedServices.map((service) => (
            <article
              key={service.id}
              className="group flex flex-col justify-between border-r border-b border-[#d1d1d1] bg-[#f5f5ea]/55 p-6 sm:p-8 transition-colors duration-200 hover:bg-[#f5f5ea]"
            >
              <div>
                <div className="relative mb-5 h-44 overflow-hidden border border-[#d1d1d1]">
                  <img
                    src={service.image}
                    alt={service.imageAlt}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/15 to-transparent"
                  />
                  <p className="absolute bottom-3 left-3 right-3 text-xs font-medium text-white">
                    {service.kicker} · {service.modality}
                  </p>
                </div>

                <h3 className="font-display text-xl font-medium leading-snug text-[#3a3a3a] sm:text-2xl">
                  {service.title}
                </h3>

                <div className="mt-3 border-b border-[#d1d1d1] pb-3">
                  <p className="font-display text-lg font-semibold text-[#314524] tabular-nums">
                    {service.priceLabel}
                  </p>
                  {service.priceNote && (
                    <p className="mt-0.5 text-xs text-[#5a5a52]">{service.priceNote}</p>
                  )}
                </div>

                <p className="mt-4 text-sm leading-relaxed text-[#4a4a45]">
                  {service.description}
                </p>

                <ul className="mt-4 space-y-2">
                  {service.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2 text-sm text-[#3a3a3a]"
                    >
                      <Check
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#5f6442]"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-7 pt-2">
                <button
                  type="button"
                  onClick={() => onSelectService(service.bookingServiceId)}
                  className="inline-flex min-h-[42px] w-full items-center justify-center gap-2 rounded-full border border-[#5f6442] bg-transparent px-5 py-2.5 text-sm font-medium text-[#314524] transition-colors duration-200 hover:bg-[#5f6442] hover:text-white cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5f6442]"
                >
                  <span>{service.ctaLabel}</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
