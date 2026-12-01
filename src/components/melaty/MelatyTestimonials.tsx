import { motion } from 'motion/react';
import {
  MELATY_TESTIMONIALS_ROW_1,
  MELATY_TESTIMONIALS_ROW_2,
  MelatyTestimonial,
} from '../../data/melatyData';

export function MelatyTestimonials() {
  return (
    <section className="overflow-hidden bg-[#fffff3] pb-24 sm:pb-32 lg:pb-40">
      <div className="mb-12 flex justify-center px-4">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="font-display text-center text-[clamp(1.85rem,3.6vw,3.25rem)] font-normal leading-[1.4] text-[#3a3a3a]"
        >
          Stories of change
        </motion.h2>
      </div>

      {/* Dual opposite-direction infinite marquee rows matching .testimonial-wrapper._1 & ._2 */}
      <div className="marquee-group flex flex-col gap-4">
        {/* Row 1: moves left */}
        <div className="flex overflow-hidden">
          <div className="animate-marquee-left flex shrink-0 gap-4 pr-4">
            {[...MELATY_TESTIMONIALS_ROW_1, ...MELATY_TESTIMONIALS_ROW_1].map(
              (item, idx) => (
                <TestimonialCard key={`r1-${item.id}-${idx}`} item={item} />
              )
            )}
          </div>
        </div>

        {/* Row 2: moves right */}
        <div className="flex overflow-hidden">
          <div className="animate-marquee-right flex shrink-0 gap-4 pr-4">
            {[...MELATY_TESTIMONIALS_ROW_2, ...MELATY_TESTIMONIALS_ROW_2].map(
              (item, idx) => (
                <TestimonialCard key={`r2-${item.id}-${idx}`} item={item} />
              )
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

function TestimonialCard({ item }: { item: MelatyTestimonial }) {
  return (
    <article className="flex w-[86vw] sm:w-[540px] lg:w-[640px] shrink-0 flex-col items-center gap-6 bg-[#5f6442] p-6 sm:flex-row sm:gap-8 sm:p-8 text-white">
      <div className="flex w-full sm:w-[38%] shrink-0 items-center justify-center">
        <img
          src={item.avatar}
          alt={item.author}
          referrerPolicy="no-referrer"
          className="h-32 w-32 sm:h-40 sm:w-40 rounded-full object-cover"
        />
      </div>

      <div className="flex w-full flex-col items-center sm:items-start justify-center gap-5 text-center sm:text-left">
        <p className="font-display text-lg sm:text-[20px] font-normal leading-[1.4] text-white">
          {item.quote}
        </p>

        <div className="flex flex-col gap-0.5">
          <span className="text-base font-normal leading-[1.4] text-white">
            {item.author}
          </span>
          <span className="text-sm font-light tracking-[0.5px] text-white/85">
            {item.location}
          </span>
        </div>
      </div>
    </article>
  );
}
