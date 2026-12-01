import { motion } from 'motion/react';
import { MELATY_SERVICES, MelatyService } from '../../data/melatyData';

interface MelatyServicesProps {
  onSelectService: (service: MelatyService) => void;
}

export function MelatyServices({ onSelectService }: MelatyServicesProps) {
  const row1 = MELATY_SERVICES.filter((s) => s.row === 1);
  const row2 = MELATY_SERVICES.filter((s) => s.row === 2);

  return (
    <section className="bg-[#fffff3] py-20 sm:py-28 lg:py-36">
      <div className="mx-auto w-full px-4 sm:px-8 lg:px-16">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="flex justify-center"
        >
          <h2
            style={{ textWrap: 'balance' }}
            className="font-display max-w-3xl text-center text-[clamp(1.85rem,3.6vw,3.25rem)] font-normal leading-[1.3] text-[#3a3a3a]"
          >
            Personalized Treatment for Your Goals
          </h2>
        </motion.div>

        {/* Staggered 4-column editorial rows matching .collection-list */}
        <div className="mt-14 space-y-6 lg:space-y-0">
          {/* Row 1: Card occupies left half of each 2-column span, spacer on right */}
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4 lg:gap-0">
            {row1.map((service, idx) => (
              <div key={service.slug} className="flex lg:col-span-2">
                <ServiceCard
                  service={service}
                  delay={idx * 0.12}
                  onSelect={() => onSelectService(service)}
                />
                <div className="hidden lg:block lg:w-1/2" aria-hidden="true" />
              </div>
            ))}
          </div>

          {/* Row 2: Spacer on left (.spacer-2 order:-9999), Card occupies right half */}
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4 lg:gap-0">
            {row2.map((service, idx) => (
              <div key={service.slug} className="flex lg:col-span-2">
                <div className="hidden lg:block lg:w-1/2" aria-hidden="true" />
                <ServiceCard
                  service={service}
                  delay={idx * 0.12}
                  onSelect={() => onSelectService(service)}
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function ServiceCard({
  service,
  delay,
  onSelect,
}: {
  service: MelatyService;
  delay: number;
  onSelect: () => void;
}) {
  return (
    <motion.button
      type="button"
      onClick={onSelect}
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.75, delay, ease: [0.16, 1, 0.3, 1] }}
      className="group relative w-full lg:w-1/2 overflow-hidden border border-[#d1d1d1] text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5f6442]"
    >
      <div className="relative aspect-[2/3] w-full overflow-hidden">
        <img
          src={service.image}
          alt={service.title}
          referrerPolicy="no-referrer"
          className="h-full w-full object-cover transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105 group-hover:blur-[2px]"
        />

        {/* Gradient scrim matching .services-card-wrapper */}
        <div
          className="absolute inset-0 transition-opacity duration-500 group-hover:opacity-95"
          style={{
            backgroundImage:
              'linear-gradient(0deg, rgba(0,0,0,0.78) 0%, rgba(0,0,0,0.18) 55%, transparent 100%)',
          }}
        />

        {/* Title slides upward cleanly on hover */}
        <h3 className="font-display absolute inset-x-6 bottom-6 sm:inset-x-8 sm:bottom-8 z-10 text-2xl sm:text-[28px] lg:text-[32px] font-normal leading-[1.2] text-white transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-24">
          {service.title}
        </h3>

        {/* Description rises up into view on hover */}
        <p className="absolute inset-x-6 bottom-6 sm:inset-x-8 sm:bottom-8 z-10 text-sm sm:text-base leading-relaxed text-white/95 opacity-0 translate-y-16 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-y-0 group-hover:opacity-100">
          {service.description}
        </p>
      </div>
    </motion.button>
  );
}
