import { motion, useScroll, useTransform } from 'motion/react';
import { useRef } from 'react';
import { HERO_CREDENTIALS } from '../data/practiceData';

export function AboutCredentialsSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });

  const outerScale = useTransform(scrollYProgress, [0, 0.5, 1], [0.82, 1.05, 0.94]);
  const outerRotate = useTransform(scrollYProgress, [0, 1], [0, 38]);
  const innerScale = useTransform(scrollYProgress, [0, 0.5, 1], [1.15, 0.96, 1.08]);
  const innerRotate = useTransform(scrollYProgress, [0, 1], [0, -45]);

  return (
    <section
      ref={containerRef}
      className="relative bg-[#5f6442] text-white lg:min-h-[155vh]"
    >
      <div className="sticky top-0 flex min-h-screen items-center justify-center overflow-hidden px-5 py-20 sm:px-8 lg:px-16">
        {/* Melaty's Concentric Animated Circular Ornaments */}
        <motion.div
          style={{ scale: outerScale, rotate: outerRotate }}
          aria-hidden="true"
          className="pointer-events-none absolute flex h-[72vw] w-[72vw] max-h-[88vh] max-w-[88vh] items-center justify-center rounded-full border border-white/25"
        >
          <motion.div
            style={{ scale: innerScale, rotate: innerRotate }}
            className="h-[40vw] w-[40vw] max-h-[48vh] max-w-[48vh] rounded-full border border-white/25"
          />
        </motion.div>

        {/* Centered Editorial Content & Credentials */}
        <div className="relative z-10 mx-auto flex max-w-5xl flex-col items-center text-center">
          {/* Top 4 Quick Credentials Strip (UACh · ULagos · Club Español · CEDETI UC) */}
          <div className="grid w-full grid-cols-1 divide-y divide-white/20 border-y border-white/20 sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x">
            {HERO_CREDENTIALS.map((cred, index) => (
              <div
                key={cred.label}
                className={`px-5 py-4 text-left sm:text-center ${
                  index === 1 ? 'sm:border-l sm:border-white/20 lg:border-l-0' : ''
                } ${
                  index >= 2 ? 'sm:border-t sm:border-white/20 lg:border-t-0' : ''
                }`}
              >
                <p className="font-display text-lg font-semibold text-white">
                  {cred.label}
                </p>
                <p className="mt-1 text-xs leading-snug text-[#f5f5ea]/85">
                  {cred.detail}
                </p>
              </div>
            ))}
          </div>

          <h2
            style={{ textWrap: 'balance' }}
            className="mt-12 max-w-3xl font-display text-[clamp(1.85rem,3.4vw,3.15rem)] font-medium leading-[1.15] tracking-tight text-white"
          >
            Un espacio terapéutico cálido, riguroso y orientado a resultados concretos en tu vida cotidiana y deportiva.
          </h2>

          <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#f5f5ea]/90 sm:text-lg">
            Trabajo desde la Terapia Cognitivo Conductual y la Terapia Breve, integrando práctica clínica, docencia universitaria en ULagos y acompañamiento deportivo en el Club Deportivo Español de Osorno, siempre con feedback estructurado al terminar cada sesión.
          </p>
        </div>
      </div>
    </section>
  );
}
