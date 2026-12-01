import { ArrowRight } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useState } from 'react';
import { MELATY_FAQS } from '../../data/melatyData';

export function MelatyFaq() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="bg-[#fffff3] px-4 py-20 sm:px-8 lg:px-16 lg:py-36">
      <div className="flex flex-col gap-12 lg:flex-row lg:gap-32">
        {/* Left title block */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="flex w-full flex-col gap-4 lg:w-[44%]"
        >
          <h2 className="font-display text-[clamp(1.85rem,3.6vw,3.25rem)] font-normal leading-[1.2] text-[#3a3a3a]">
            Frequently ask question
          </h2>
          <p className="text-sm sm:text-base leading-relaxed text-[#3a3a3a]/85">
            We understand that starting therapy often comes with questions. Our FAQ section is here to provide clarity and reassurance
          </p>
        </motion.div>

        {/* Right accordion items */}
        <div className="flex w-full flex-col lg:w-[56%]">
          {MELATY_FAQS.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={faq.question}
                className="border-t border-[#d1d1d1] last:border-b"
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 py-7 text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5f6442]"
                >
                  <span className="font-display text-lg sm:text-[20px] font-normal leading-[1.4] text-[#3a3a3a]">
                    {faq.question}
                  </span>
                  <ArrowRight
                    className={`h-5 w-5 shrink-0 text-[#3a3a3a] transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                      isOpen ? 'rotate-90' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                      className="overflow-hidden"
                    >
                      <p className="pb-7 pr-8 text-sm sm:text-base leading-relaxed text-[#3a3a3a]/85">
                        {faq.answer}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
