import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'motion/react';
import { useRef, useState } from 'react';
import { MELATY_STEPS } from '../../data/melatyData';

export function MelatyHowItWorks() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeStep, setActiveStep] = useState(0);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    if (latest < 0.33) {
      setActiveStep(0);
    } else if (latest < 0.68) {
      setActiveStep(1);
    } else {
      setActiveStep(2);
    }
  });

  const current = MELATY_STEPS[activeStep];

  return (
    <section className="bg-[#fffff3] px-4 pb-24 sm:px-8 lg:px-16 lg:pb-36">
      {/* Split Header matching .how-it-work-title-wrapper */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end"
      >
        <h2
          style={{ textWrap: 'balance' }}
          className="font-display w-full lg:w-[40%] text-[clamp(1.85rem,3.6vw,3.25rem)] font-normal leading-[1.2] text-[#3a3a3a]"
        >
          Start therapy in simple steps
        </h2>
        <p className="w-full lg:w-[40%] text-sm sm:text-base leading-relaxed text-[#3a3a3a]/90">
          Starting therapy can feel overwhelming, but we make the process simple and supportive. From the moment you reach out, we guide you step by step
        </p>
      </motion.div>

      {/* Tall Sticky Scroll Container matching .step-by-step-wrapper (300vh) */}
      <div ref={containerRef} className="relative mt-10 h-[220vh] lg:h-[260vh]">
        <div className="sticky top-16 flex h-[78vh] w-full flex-col justify-center overflow-hidden border border-[#d1d1d1]">
          {/* Crossfading background photos */}
          {MELATY_STEPS.map((step, index) => (
            <motion.img
              key={step.number}
              src={step.image}
              alt={step.title}
              referrerPolicy="no-referrer"
              animate={{
                opacity: activeStep === index ? 1 : 0,
                scale: activeStep === index ? 1 : 1.04,
              }}
              transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
              className="absolute inset-0 h-full w-full object-cover"
            />
          ))}

          {/* Dark overlay matching .how-it-work-absolute-overlay */}
          <div
            className="absolute inset-0 z-10"
            style={{ backgroundColor: 'rgba(0, 0, 0, 0.66)' }}
            aria-hidden="true"
          />

          {/* Centered Overlay Content */}
          <div className="relative z-20 mx-auto flex w-full max-w-4xl flex-col items-center justify-center px-6 text-center text-white">
            {/* Interactive clickable step numbers */}
            <div className="mb-8 flex items-center gap-6">
              {MELATY_STEPS.map((step, index) => (
                <button
                  key={step.number}
                  type="button"
                  onClick={() => setActiveStep(index)}
                  className={`font-display text-2xl sm:text-[32px] leading-[1.2] transition-all duration-300 cursor-pointer tabular-nums ${
                    activeStep === index
                      ? 'text-white scale-110 underline underline-offset-8'
                      : 'text-white/40 hover:text-white/75'
                  }`}
                >
                  {step.number}
                </button>
              ))}
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={current.number}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -14 }}
                transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                className="flex flex-col items-center"
              >
                <h3 className="font-display text-2xl sm:text-3xl lg:text-4xl font-normal leading-[1.3]">
                  {current.title}
                </h3>
                <p className="mt-4 max-w-lg text-base sm:text-lg text-white/90">
                  {current.description}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
