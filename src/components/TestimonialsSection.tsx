import { AnimatePresence, motion } from 'motion/react';
import { Star } from 'lucide-react';
import { useState } from 'react';
import { TESTIMONIALS, TestimonialItem } from '../data/practiceData';

type ProfileFilter = 'Todos' | TestimonialItem['profile'];

const FILTER_OPTIONS: ProfileFilter[] = [
  'Todos',
  'Padres',
  'Adultos',
  'Deportistas',
  'Online',
];

function TestimonialCard({ item }: { item: TestimonialItem }) {
  return (
    <article className="flex w-[340px] shrink-0 flex-col justify-between bg-[#5f6442] p-6 text-white sm:w-[460px] sm:p-8 lg:w-[540px]">
      <div className="flex items-start gap-5">
        <div
          aria-hidden="true"
          className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full border border-white/30 bg-[#314524] font-display text-base font-semibold text-white"
        >
          {item.avatarText}
        </div>

        <div className="flex-1">
          <p className="text-xs font-medium text-[#f5f5ea]/80">
            {item.profile} · {item.focusArea}
          </p>
          <blockquote className="mt-2 font-display text-base italic leading-relaxed text-white sm:text-lg">
            “{item.quote}”
          </blockquote>
        </div>
      </div>

      <footer className="mt-6 flex flex-wrap items-center justify-between gap-2 border-t border-white/20 pt-4 text-xs">
        <span className="font-display text-sm font-semibold text-white">
          {item.author}
        </span>
        <span className="text-[#f5f5ea]/80">
          {item.context} · {item.modalityLabel}
        </span>
      </footer>
    </article>
  );
}

export function TestimonialsSection() {
  const [selectedFilter, setSelectedFilter] = useState<ProfileFilter>('Todos');

  const filteredTestimonials =
    selectedFilter === 'Todos'
      ? TESTIMONIALS
      : TESTIMONIALS.filter((item) => item.profile === selectedFilter);

  const rowOne = TESTIMONIALS.slice(0, 3);
  const rowTwo = TESTIMONIALS.slice(3, 6);

  return (
    <section
      id="testimonios"
      className="overflow-hidden border-t border-[#d1d1d1] bg-[#fffff3] py-20 lg:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-16">
        <div className="flex flex-col items-center text-center">
          <p className="text-sm font-medium text-[#5f6442]">
            Testimonios y Experiencia Clínica
          </p>
          <h2
            style={{ textWrap: 'balance' }}
            className="mt-2 font-display text-[clamp(2rem,3.6vw,3.25rem)] font-medium leading-[1.12] tracking-tight text-[#3a3a3a]"
          >
            Historias de cambio y confianza
          </h2>

          {/* Valuation Summary */}
          <div className="mt-7 grid w-full max-w-2xl grid-cols-3 divide-x divide-[#d1d1d1] border border-[#d1d1d1] bg-[#f5f5ea] p-4">
            <div className="px-2">
              <div className="flex items-center justify-center gap-1.5">
                <span className="font-display text-xl font-semibold text-[#314524] tabular-nums sm:text-2xl">
                  4,9
                </span>
                <Star
                  className="h-4 w-4 fill-[#5f6442] text-[#5f6442]"
                  aria-hidden="true"
                />
              </div>
              <p className="mt-1 text-xs text-[#5a5a52]">Valoración clínica</p>
            </div>

            <div className="px-2">
              <p className="font-display text-xl font-semibold text-[#314524] tabular-nums sm:text-2xl">
                96%
              </p>
              <p className="mt-1 text-xs text-[#5a5a52]">
                Destaca el feedback práctico
              </p>
            </div>

            <div className="px-2">
              <p className="font-display text-xl font-semibold text-[#314524] tabular-nums sm:text-2xl">
                100%
              </p>
              <p className="mt-1 text-xs text-[#5a5a52]">
                Puntualidad y trato cercano
              </p>
            </div>
          </div>

          {/* Interactive Profile Filter Bar */}
          <div
            role="group"
            aria-label="Filtrar testimonios por perfil"
            className="mt-8 inline-flex flex-wrap items-center justify-center gap-1.5 rounded-full border border-[#d1d1d1] bg-[#f5f5ea] p-1.5"
          >
            {FILTER_OPTIONS.map((option) => {
              const isActive = selectedFilter === option;
              return (
                <button
                  key={option}
                  type="button"
                  onClick={() => setSelectedFilter(option)}
                  aria-pressed={isActive}
                  className={`rounded-full px-4 py-2 text-sm font-medium transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5f6442] ${
                    isActive
                      ? 'bg-[#5f6442] text-white'
                      : 'text-[#3a3a3a] hover:bg-[#fffff3]'
                  }`}
                >
                  {option}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Melaty Dual-Row Marquee on "Todos", or Clean Filtered Grid on Specific Profile */}
      <AnimatePresence mode="wait">
        {selectedFilter === 'Todos' ? (
          <motion.div
            key="marquee-all"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="marquee-pause mt-12 space-y-4"
          >
            {/* Row 1: Scrolling Left */}
            <div className="overflow-hidden">
              <div className="animate-marquee-left gap-4 pr-4">
                {[...rowOne, ...rowOne, ...rowOne].map((item, idx) => (
                  <TestimonialCard key={`r1-${item.id}-${idx}`} item={item} />
                ))}
              </div>
            </div>

            {/* Row 2: Scrolling Right */}
            <div className="overflow-hidden">
              <div className="animate-marquee-right gap-4 pr-4">
                {[...rowTwo, ...rowTwo, ...rowTwo].map((item, idx) => (
                  <TestimonialCard key={`r2-${item.id}-${idx}`} item={item} />
                ))}
              </div>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key={`grid-${selectedFilter}`}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25 }}
            className="mx-auto mt-12 grid max-w-[1440px] grid-cols-1 gap-4 px-5 sm:px-8 md:grid-cols-2 lg:px-16"
          >
            {filteredTestimonials.map((item) => (
              <article
                key={item.id}
                className="flex flex-col justify-between bg-[#5f6442] p-6 text-white sm:p-8"
              >
                <div className="flex items-start gap-5">
                  <div
                    aria-hidden="true"
                    className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full border border-white/30 bg-[#314524] font-display text-base font-semibold text-white"
                  >
                    {item.avatarText}
                  </div>

                  <div>
                    <p className="text-xs font-medium text-[#f5f5ea]/80">
                      {item.profile} · {item.focusArea}
                    </p>
                    <blockquote className="mt-2 font-display text-base italic leading-relaxed text-white sm:text-lg">
                      “{item.quote}”
                    </blockquote>
                  </div>
                </div>

                <footer className="mt-6 flex flex-wrap items-center justify-between gap-2 border-t border-white/20 pt-4 text-xs">
                  <span className="font-display text-sm font-semibold text-white">
                    {item.author}
                  </span>
                  <span className="text-[#f5f5ea]/80">
                    {item.context} · {item.modalityLabel}
                  </span>
                </footer>
              </article>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
