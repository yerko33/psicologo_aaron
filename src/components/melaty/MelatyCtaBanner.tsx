import { motion } from 'motion/react';
import { MELATY_IMAGES } from '../../data/melatyData';

interface MelatyCtaBannerProps {
  onBookNow: () => void;
}

export function MelatyCtaBanner({ onBookNow }: MelatyCtaBannerProps) {
  return (
    <section className="relative overflow-hidden">
      {/* Full-bleed atmospheric backdrop matching .cta-section-wrapper */}
      <div
        className="relative flex flex-col items-center justify-between gap-20 lg:gap-32 bg-cover bg-center"
        style={{
          backgroundImage: `linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.5)), url(${MELATY_IMAGES.ctaBg})`,
        }}
      >
        {/* Top frosted infinite marquee bar matching .cta-marque */}
        <div className="w-full overflow-hidden border-b border-[#8c8c8c]/65 bg-black/15 py-2 backdrop-blur-[15px]">
          <div className="animate-marquee-cta flex w-max items-center">
            {Array.from({ length: 8 }).map((_, idx) => (
              <span
                key={idx}
                className="font-display mx-8 sm:mx-14 whitespace-nowrap text-[44px] sm:text-[64px] lg:text-[80px] italic font-normal leading-[1.35] text-white"
              >
                Get in touch
              </span>
            ))}
          </div>
        </div>

        {/* Bottom centered frosted box + overlapping circular Book Now button matching .cta-title-wrapper */}
        <div className="relative mx-4 flex w-full max-w-[18rem] sm:max-w-[34rem] lg:max-w-[40rem] flex-col justify-between border-x border-t border-[#8c8c8c]/65 bg-black/15 p-6 sm:p-8 backdrop-blur-[20px]">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="font-display w-full sm:w-[65%] text-[clamp(1.75rem,3.4vw,3.15rem)] font-normal leading-[1.35] text-white"
          >
            Begin with a first session tailored to you.
          </motion.h2>

          <motion.button
            type="button"
            onClick={onBookNow}
            whileHover={{ scale: 1.06 }}
            whileTap={{ scale: 0.96 }}
            className="mt-6 sm:mt-0 sm:absolute sm:top-[53px] sm:left-[67%] flex h-[120px] w-[120px] sm:h-[130px] sm:w-[130px] items-center justify-center rounded-full bg-white text-[#3a3a3a] transition-colors duration-300 hover:bg-[#5f6442] hover:text-white cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            <span className="text-base font-medium leading-[1.4]">Book Now</span>
          </motion.button>
        </div>
      </div>
    </section>
  );
}
