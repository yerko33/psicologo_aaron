import { motion } from 'motion/react';
import { MELATY_IMAGES } from '../../data/melatyData';

interface MelatyHeroProps {
  onBookNow: () => void;
}

export function MelatyHero({ onBookNow }: MelatyHeroProps) {
  return (
    <section className="relative min-h-screen lg:min-h-[115vh] w-full overflow-hidden">
      {/* Parallax-feel full bleed background matching .hero-section-wrapper */}
      <div
        className="absolute inset-0 bg-cover bg-[position:50%_80%] lg:bg-fixed"
        style={{ backgroundImage: `url(${MELATY_IMAGES.heroBg})` }}
        aria-hidden="true"
      />
      <div
        className="absolute inset-0"
        style={{
          backgroundImage:
            'linear-gradient(0deg, rgba(0,0,0,0.84) 0%, rgba(0,0,0,0.28) 100%)',
        }}
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto flex min-h-screen lg:min-h-[115vh] w-full flex-col justify-between px-4 pt-24 pb-10 sm:px-8 lg:px-16 xl:px-32">
        {/* Top-left Frosted Glass Social Proof Card matching .social-proof-card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
          className="mt-6 flex w-full max-w-[380px] lg:w-[30%] lg:min-w-[330px] items-stretch gap-5 border border-[#8c8c8c]/65 bg-white/5 p-2 backdrop-blur-[20px] shadow-[0_2px_12px_rgba(0,0,0,0.2)]"
        >
          <div className="w-1/2 aspect-[3/2] overflow-hidden border border-[#8c8c8c]/65">
            <img
              src={MELATY_IMAGES.socialProofThumb}
              alt="Calm therapy consultation room"
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover"
            />
          </div>

          <div className="flex w-1/2 flex-col justify-between py-0.5 text-white">
            <div className="flex items-center">
              <img
                src={MELATY_IMAGES.avatar1}
                alt="Client portrait"
                referrerPolicy="no-referrer"
                className="h-8 w-8 rounded-full border border-[#d1d1d1] object-cover"
              />
              <img
                src={MELATY_IMAGES.avatar2}
                alt="Client portrait"
                referrerPolicy="no-referrer"
                className="-ml-3.5 h-8 w-8 rounded-full border border-[#d1d1d1] object-cover"
              />
              <img
                src={MELATY_IMAGES.avatar3}
                alt="Client portrait"
                referrerPolicy="no-referrer"
                className="-ml-3.5 h-8 w-8 rounded-full border border-[#d1d1d1] object-cover"
              />
            </div>

            <div>
              <div className="font-display text-2xl sm:text-[32px] font-normal leading-[1.2] text-white tabular-nums">
                150+
              </div>
              <div className="text-xs sm:text-sm font-light tracking-[0.5px] text-white/90">
                Satisfied clients
              </div>
            </div>
          </div>
        </motion.div>

        {/* Bottom Headline + Circular Book Now CTA matching .hero-section-title-wrapper */}
        <div className="relative mx-auto mt-16 flex w-full max-w-[1114px] flex-col items-start justify-between gap-8 pb-4 md:flex-row md:items-end">
          <motion.h1
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
            style={{ textWrap: 'balance' }}
            className="font-display w-full md:w-[82%] text-[clamp(2.35rem,5.5vw,5rem)] font-normal leading-[1.15] tracking-tight text-white"
          >
            Supporting your mental health at every step
          </motion.h1>

          <motion.button
            type="button"
            onClick={onBookNow}
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.75, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.97 }}
            className="flex h-[130px] w-[130px] sm:h-[150px] sm:w-[150px] shrink-0 items-center justify-center rounded-full bg-white text-[#3a3a3a] transition-colors duration-300 hover:bg-[#5f6442] hover:text-white cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-black/50"
          >
            <span className="text-base font-medium leading-[1.4]">Book Now</span>
          </motion.button>
        </div>
      </div>
    </section>
  );
}
