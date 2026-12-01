import { motion, useScroll, useTransform } from 'motion/react';
import { useRef } from 'react';
import { MELATY_IMAGES } from '../../data/melatyData';

export function MelatyAbout() {
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  // Concentric circle scales gently as user scrolls through section
  const outerScale = useTransform(scrollYProgress, [0, 0.6, 1], [0.92, 1.08, 1.15]);
  const innerScale = useTransform(scrollYProgress, [0, 0.6, 1], [0.85, 1.12, 1.2]);

  // Top photo + stat circles slide slightly up and soften as bottom mission statement rises
  const topOpacity = useTransform(scrollYProgress, [0, 0.35, 0.62], [1, 1, 0.15]);
  const topY = useTransform(scrollYProgress, [0, 0.62], [0, -70]);
  const topScale = useTransform(scrollYProgress, [0, 0.62], [1, 0.9]);

  // Mission statement reveals smoothly mid-scroll
  const bottomOpacity = useTransform(scrollYProgress, [0.25, 0.55, 1], [0, 1, 1]);
  const bottomY = useTransform(scrollYProgress, [0.25, 0.6], [64, 0]);

  return (
    <section
      ref={containerRef}
      className="relative bg-[#5f6442] h-[230vh] lg:h-[260vh]"
      aria-label="About Melaty"
    >
      <div className="sticky top-0 flex h-screen w-full items-center justify-center overflow-hidden px-4 sm:px-8 lg:px-16">
        {/* Concentric circle line ornaments matching .about-us-circle-ornament & .inner-circle-ornament */}
        <motion.div
          style={{ scale: outerScale }}
          className="pointer-events-none absolute flex h-[78vh] w-[78vh] sm:h-[96vh] sm:w-[96vh] items-center justify-center rounded-full border border-[#8c8c8c]/65"
          aria-hidden="true"
        >
          <motion.div
            style={{ scale: innerScale }}
            className="h-[42vh] w-[42vh] sm:h-[50vh] sm:w-[50vh] rounded-full border border-[#8c8c8c]/65"
          />
        </motion.div>

        <div className="relative z-10 mx-auto flex w-full max-w-6xl flex-col items-center justify-center">
          {/* Top trio: 27+ Years · Circular Counselor Image · 500+ Happy Clients */}
          <motion.div
            style={{ opacity: topOpacity, y: topY, scale: topScale }}
            className="flex w-full flex-col items-center justify-between gap-6 md:flex-row md:gap-4"
          >
            {/* Left stat circle */}
            <div className="order-2 md:order-1 flex h-[126px] w-[126px] sm:h-[150px] sm:w-[150px] shrink-0 items-center justify-center rounded-full border border-[#8c8c8c]/65 bg-[#5f6442]">
              <div className="text-center">
                <div className="font-display text-2xl sm:text-[32px] font-normal text-white tabular-nums">
                  27+
                </div>
                <div className="mt-0.5 text-xs sm:text-sm text-white/90">
                  Years of exp
                </div>
              </div>
            </div>

            {/* Center 400px circular portrait */}
            <div className="order-1 md:order-2 relative h-[240px] w-[240px] sm:h-[320px] sm:w-[320px] lg:h-[390px] lg:w-[390px] shrink-0 overflow-hidden rounded-full border border-[#8c8c8c]/65">
              <img
                src={MELATY_IMAGES.aboutPortrait}
                alt="Melaty compassionate counselor"
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover"
              />
              <div
                className="absolute inset-0"
                style={{
                  backgroundImage:
                    'linear-gradient(0deg, rgba(0,0,0,0.58) 0%, transparent 55%)',
                }}
              />
            </div>

            {/* Right stat circle */}
            <div className="order-3 flex h-[126px] w-[126px] sm:h-[150px] sm:w-[150px] shrink-0 items-center justify-center rounded-full border border-[#8c8c8c]/65 bg-[#5f6442]">
              <div className="text-center">
                <div className="font-display text-2xl sm:text-[32px] font-normal text-white tabular-nums">
                  500+
                </div>
                <div className="mt-0.5 text-xs sm:text-sm text-white/90">
                  Happy client
                </div>
              </div>
            </div>
          </motion.div>

          {/* Mission statement revealing cleanly on scroll */}
          <motion.div
            style={{ opacity: bottomOpacity, y: bottomY }}
            className="pointer-events-none absolute inset-x-0 flex flex-col items-center justify-center px-4 text-center"
          >
            <h2
              style={{ textWrap: 'balance' }}
              className="font-display max-w-4xl text-[clamp(1.75rem,3.6vw,3.25rem)] font-normal leading-[1.3] text-white"
            >
              Compassionate counselors walking beside you through every season of your life
            </h2>
            <p className="mt-6 max-w-2xl text-sm sm:text-base leading-relaxed text-white/90">
              We believe everyone deserves a safe and supportive space to share their story. Our mission is to provide compassionate, professional care that helps individuals navigate life’s challenges, build resilience, and discover a path toward balance and healing.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
