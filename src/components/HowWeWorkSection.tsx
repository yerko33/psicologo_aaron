import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'motion/react';
import { useRef, useState } from 'react';
import { WORK_STEPS } from '../data/practiceData';

export function HowWeWorkSection() {
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [activeStepIndex, setActiveStepIndex] = useState(0);

  const { scrollYProgress } = useScroll({
    target: scrollContainerRef,
    offset: ['start start', 'end end'],
  });

  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    if (latest < 0.34) {
      setActiveStepIndex(0);
    } else if (latest < 0.68) {
      setActiveStepIndex(1);
    } else {
      setActiveStepIndex(2);
    }
  });

  const currentStep = WORK_STEPS[activeStepIndex];

  return (
    <section className="bg-[#fffff3] py-20 lg:py-28">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-16">
        {/* Melaty Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.5 }}
          className="max-w-xl"
        >
          <p className="text-sm font-medium text-[#5f6442]">
            Proceso simple y transparente
          </p>
          <h2
            style={{ textWrap: 'balance' }}
            className="mt-2 font-display text-[clamp(2rem,3.6vw,3.25rem)] font-medium leading-[1.12] tracking-tight text-[#3a3a3a]"
          >
            Cómo trabajamos en tres pasos simples
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#5a5a52]">
            Comenzar terapia o una evaluación no tiene por qué ser complicado. Desde la reserva sabes exactamente cómo avanzaremos.
          </p>
        </motion.div>
      </div>

      {/* Melaty Sticky Step-by-Step Scroll Showcase */}
      <div
        ref={scrollContainerRef}
        className="relative mt-12 lg:h-[220vh]"
      >
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:sticky lg:top-20 lg:px-16">
          <div className="relative flex min-h-[480px] flex-col justify-between overflow-hidden border border-[#d1d1d1] bg-[#1e2618] p-6 text-white sm:p-10 lg:h-[76vh] lg:p-16">
            {/* Crossfading Background Photos */}
            <AnimatePresence mode="sync">
              <motion.img
                key={currentStep.step}
                src={currentStep.image}
                alt={currentStep.title}
                referrerPolicy="no-referrer"
                initial={{ opacity: 0, scale: 1.04 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
                className="absolute inset-0 h-full w-full object-cover"
              />
            </AnimatePresence>

            {/* Melaty Dark Gradient Overlay */}
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/60 to-black/50"
            />

            {/* Top Interactive Step Selector Pills */}
            <div className="relative z-10 flex flex-wrap items-center gap-3">
              {WORK_STEPS.map((item, idx) => {
                const isActive = idx === activeStepIndex;
                return (
                  <button
                    key={item.step}
                    type="button"
                    onClick={() => setActiveStepIndex(idx)}
                    className={`inline-flex items-center gap-2 rounded-full border px-4 py-1.5 text-xs font-medium transition-colors cursor-pointer tabular-nums ${
                      isActive
                        ? 'border-white bg-white text-[#3a3a3a]'
                        : 'border-white/35 bg-black/25 text-white hover:bg-white/15'
                    }`}
                  >
                    <span>{item.step}</span>
                    <span className="hidden sm:inline">· {item.title}</span>
                  </button>
                );
              })}
            </div>

            {/* Bottom Melaty Step Number + Marcellus Title + Description */}
            <div className="relative z-10 mt-16 grid grid-cols-1 items-end gap-8 lg:grid-cols-12">
              <div className="flex items-baseline gap-5 lg:col-span-7">
                <AnimatePresence mode="wait">
                  <motion.span
                    key={`num-${currentStep.step}`}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -12 }}
                    transition={{ duration: 0.25 }}
                    className="font-display text-4xl font-medium text-[#afb397] tabular-nums sm:text-5xl"
                  >
                    {currentStep.step}
                  </motion.span>
                </AnimatePresence>

                <AnimatePresence mode="wait">
                  <motion.h3
                    key={`title-${currentStep.step}`}
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -14 }}
                    transition={{ duration: 0.3 }}
                    className="font-marcellus text-2xl leading-tight text-white sm:text-4xl lg:text-[42px]"
                  >
                    {currentStep.title}
                  </motion.h3>
                </AnimatePresence>
              </div>

              <div className="lg:col-span-5">
                <AnimatePresence mode="wait">
                  <motion.p
                    key={`desc-${currentStep.step}`}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.3 }}
                    className="text-base leading-relaxed text-white/90 sm:text-xl"
                  >
                    {currentStep.description}
                  </motion.p>
                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
