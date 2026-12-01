import { ArrowLeft, Check, X } from 'lucide-react';
import { motion } from 'motion/react';
import { FormEvent, useEffect, useState } from 'react';
import {
  MELATY_BLOG_POSTS,
  MELATY_CASE_STUDIES,
  MELATY_IMAGES,
  MELATY_SERVICES,
  MelatyPage,
  MelatyService,
} from '../../data/melatyData';

interface InnerPageProps {
  page: Exclude<MelatyPage, 'home'>;
  onBackHome: () => void;
  onBookNow: (serviceTitle?: string) => void;
  onSelectService: (service: MelatyService) => void;
}

export function MelatyInnerPage({
  page,
  onBackHome,
  onBookNow,
  onSelectService,
}: InnerPageProps) {
  return (
    <div className="bg-[#fffff3] text-[#3a3a3a]">
      {/* Inner Hero Banner matching .inner-banner */}
      <section
        className="relative flex min-h-[54vh] items-end bg-cover bg-center px-4 pb-12 pt-32 sm:px-8 lg:px-16"
        style={{
          backgroundImage: `linear-gradient(0deg, rgba(0,0,0,0.88) 18%, rgba(0,0,0,0.3) 100%), url(${MELATY_IMAGES.heroBg})`,
        }}
      >
        <div className="mx-auto w-full max-w-6xl text-white">
          <button
            type="button"
            onClick={onBackHome}
            className="mb-6 inline-flex items-center gap-2 text-sm text-white/80 transition-colors hover:text-white cursor-pointer"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back to Home</span>
          </button>

          <h1 className="font-display text-[clamp(2.25rem,4.5vw,4rem)] font-normal leading-[1.15]">
            {page === 'about' && 'Compassionate counselors walking beside you'}
            {page === 'services' && 'Personalized Treatment for Your Goals'}
            {page === 'case-studies' && 'Real journeys of resilience & healing'}
            {page === 'blog' && 'Reflections on emotional wellbeing'}
            {page === 'contact' && 'Begin with a first session tailored to you'}
          </h1>
        </div>
      </section>

      {/* Page Body */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-8 lg:py-24">
        {page === 'about' && (
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-5">
              <div className="overflow-hidden rounded-full border border-[#d1d1d1] aspect-square max-w-sm mx-auto">
                <img
                  src={MELATY_IMAGES.aboutPortrait}
                  alt="Melaty lead counselor"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
            <div className="lg:col-span-7 space-y-6">
              <h2 className="font-display text-3xl sm:text-4xl font-normal">
                A calm, grounded approach to mental healthcare
              </h2>
              <p className="text-base leading-relaxed text-[#3a3a3a]/85">
                With over 27 years of combined clinical practice and more than 500 clients supported, Melaty is built around one principle: therapy should feel safe, unhurried, and deeply human.
              </p>
              <div className="grid grid-cols-2 gap-6 border-y border-[#d1d1d1] py-6">
                <div>
                  <div className="font-display text-3xl text-[#5f6442] tabular-nums">27+</div>
                  <div className="mt-1 text-sm text-[#3a3a3a]/75">Years of clinical experience</div>
                </div>
                <div>
                  <div className="font-display text-3xl text-[#5f6442] tabular-nums">500+</div>
                  <div className="mt-1 text-sm text-[#3a3a3a]/75">Clients supported</div>
                </div>
              </div>
              <button
                type="button"
                onClick={() => onBookNow()}
                className="inline-flex items-center justify-center rounded-full bg-[#5f6442] px-8 py-3.5 text-sm font-medium text-white transition-colors hover:bg-[#314524] cursor-pointer"
              >
                Book your first session
              </button>
            </div>
          </div>
        )}

        {page === 'services' && (
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
            {MELATY_SERVICES.map((service) => (
              <article
                key={service.slug}
                className="flex flex-col overflow-hidden border border-[#d1d1d1] bg-[#f5f5ea]/50"
              >
                <div className="aspect-[16/10] w-full overflow-hidden">
                  <img
                    src={service.image}
                    alt={service.title}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="flex flex-1 flex-col justify-between p-6 sm:p-8">
                  <div>
                    <p className="text-xs text-[#5f6442] font-medium">
                      {service.sessionLength}
                    </p>
                    <h2 className="mt-2 font-display text-2xl font-normal">
                      {service.title}
                    </h2>
                    <p className="mt-3 text-sm leading-relaxed text-[#3a3a3a]/85">
                      {service.fullSummary}
                    </p>
                  </div>
                  <div className="mt-6 flex flex-wrap gap-3">
                    <button
                      type="button"
                      onClick={() => onSelectService(service)}
                      className="border border-[#3a3a3a]/30 px-5 py-2.5 text-sm font-medium text-[#3a3a3a] transition-colors hover:bg-[#5f6442] hover:border-[#5f6442] hover:text-white cursor-pointer"
                    >
                      Learn more
                    </button>
                    <button
                      type="button"
                      onClick={() => onBookNow(service.title)}
                      className="bg-[#5f6442] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#314524] cursor-pointer"
                    >
                      Book Now
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}

        {page === 'case-studies' && (
          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            {MELATY_CASE_STUDIES.map((cs) => (
              <article
                key={cs.title}
                className="flex flex-col overflow-hidden border border-[#d1d1d1] bg-white"
              >
                <div className="aspect-[3/2] overflow-hidden">
                  <img
                    src={cs.image}
                    alt={cs.title}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <p className="text-xs font-medium text-[#5f6442]">
                      {cs.category}
                    </p>
                    <h2 className="mt-2 font-display text-xl font-normal">
                      {cs.title}
                    </h2>
                    <p className="mt-3 text-sm leading-relaxed text-[#3a3a3a]/80">
                      {cs.summary}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => onBookNow()}
                    className="mt-6 self-start text-sm font-medium text-[#5f6442] underline underline-offset-4 hover:text-[#314524] cursor-pointer"
                  >
                    Start a similar conversation
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}

        {page === 'blog' && (
          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            {MELATY_BLOG_POSTS.map((post) => (
              <article
                key={post.title}
                className="flex flex-col overflow-hidden border border-[#d1d1d1] bg-white"
              >
                <div className="aspect-[3/2] overflow-hidden">
                  <img
                    src={post.image}
                    alt={post.title}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="p-6">
                  <p className="text-xs text-[#5f6442]">
                    {post.date} · {post.readTime}
                  </p>
                  <h2 className="mt-2 font-display text-xl font-normal">
                    {post.title}
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-[#3a3a3a]/80">
                    {post.excerpt}
                  </p>
                </div>
              </article>
            ))}
          </div>
        )}

        {page === 'contact' && (
          <ContactBookingCard onBooked={() => {}} />
        )}
      </section>
    </div>
  );
}

function ContactBookingCard({ onBooked }: { onBooked: () => void }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [service, setService] = useState(MELATY_SERVICES[0].title);
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) return;
    setSubmitted(true);
    onBooked();
  };

  return (
    <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
      <div className="lg:col-span-5 space-y-4">
        <h2 className="font-display text-3xl font-normal">
          Taking the first step can feel quiet and simple.
        </h2>
        <p className="text-base leading-relaxed text-[#3a3a3a]/80">
          Share a few lines about what you are looking for. Our care coordinator responds within one business day to match you with the right session time.
        </p>
        <div className="aspect-[4/3] overflow-hidden border border-[#d1d1d1] mt-6">
          <img
            src={MELATY_IMAGES.ctaBg}
            alt="Melaty therapy room"
            referrerPolicy="no-referrer"
            className="h-full w-full object-cover"
          />
        </div>
      </div>

      <div className="lg:col-span-7 border border-[#d1d1d1] bg-[#f5f5ea]/60 p-6 sm:p-10">
        {submitted ? (
          <div className="py-12 text-center space-y-3">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#5f6442] text-white">
              <Check className="h-6 w-6" />
            </div>
            <h3 className="font-display text-2xl font-normal">
              We have received your request
            </h3>
            <p className="text-sm text-[#3a3a3a]/80 max-w-md mx-auto">
              Thank you, {name}. We will reach out to {email} shortly to confirm your {service} consultation.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label htmlFor="contact-name" className="block text-sm font-medium mb-1.5">
                Full name
              </label>
              <input
                id="contact-name"
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your name"
                className="w-full border border-[#d1d1d1] bg-white px-4 py-3 text-sm focus:border-[#5f6442] focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="contact-email" className="block text-sm font-medium mb-1.5">
                Email address
              </label>
              <input
                id="contact-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full border border-[#d1d1d1] bg-white px-4 py-3 text-sm focus:border-[#5f6442] focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="contact-service" className="block text-sm font-medium mb-1.5">
                Area of support
              </label>
              <select
                id="contact-service"
                value={service}
                onChange={(e) => setService(e.target.value)}
                className="w-full border border-[#d1d1d1] bg-white px-4 py-3 text-sm focus:border-[#5f6442] focus:outline-none"
              >
                {MELATY_SERVICES.map((s) => (
                  <option key={s.slug} value={s.title}>
                    {s.title}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="contact-message" className="block text-sm font-medium mb-1.5">
                Brief note (optional)
              </label>
              <textarea
                id="contact-message"
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Preferred days, online or in-person..."
                className="w-full border border-[#d1d1d1] bg-white px-4 py-3 text-sm focus:border-[#5f6442] focus:outline-none"
              />
            </div>

            <button
              type="submit"
              className="w-full bg-[#5f6442] py-3.5 text-sm font-medium text-white transition-colors hover:bg-[#314524] cursor-pointer"
            >
              Request first session
            </button>
          </form>
        )}
      </div>
    </div>
  );
}

interface MelatyBookingModalProps {
  isOpen: boolean;
  selectedService: MelatyService | null;
  initialServiceTitle?: string;
  onClose: () => void;
}

export function MelatyBookingModal({
  isOpen,
  selectedService,
  initialServiceTitle,
  onClose,
}: MelatyBookingModalProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [serviceTitle, setServiceTitle] = useState(MELATY_SERVICES[0].title);
  const [modality, setModality] = useState<'Online' | 'In-person'>('Online');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setSubmitted(false);
      if (selectedService) {
        setServiceTitle(selectedService.title);
      } else if (initialServiceTitle) {
        setServiceTitle(initialServiceTitle);
      }
    }
  }, [isOpen, selectedService, initialServiceTitle]);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) return;
    setSubmitted(true);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      onClick={onClose}
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
        onClick={(e) => e.stopPropagation()}
        className="relative max-h-[90vh] w-full max-w-xl overflow-y-auto border border-[#d1d1d1] bg-[#fffff3] p-6 sm:p-10 text-[#3a3a3a]"
      >
        <div className="flex items-start justify-between gap-4 border-b border-[#d1d1d1] pb-4">
          <div>
            <p className="text-xs font-medium text-[#5f6442]">Melaty Consultation</p>
            <h2 className="mt-1 font-display text-2xl font-normal">
              {selectedService ? selectedService.title : 'Book a first session'}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="flex h-9 w-9 items-center justify-center border border-[#d1d1d1] text-[#3a3a3a] transition-colors hover:bg-[#5f6442] hover:text-white cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {selectedService && (
          <div className="mt-5 border-b border-[#d1d1d1] pb-5">
            <p className="text-sm leading-relaxed text-[#3a3a3a]/85">
              {selectedService.fullSummary}
            </p>
            <ul className="mt-3 space-y-1.5 text-sm text-[#3a3a3a]/80">
              {selectedService.approach.map((point) => (
                <li key={point} className="flex items-start gap-2">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#5f6442]" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {submitted ? (
          <div className="py-8 text-center space-y-3">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#5f6442] text-white">
              <Check className="h-6 w-6" />
            </div>
            <h3 className="font-display text-2xl font-normal">Session requested</h3>
            <p className="text-sm text-[#3a3a3a]/80">
              Thank you, {name}. We have registered your {modality.toLowerCase()} request for{' '}
              <strong>{serviceTitle}</strong> and will email {email} shortly.
            </p>
            <button
              type="button"
              onClick={onClose}
              className="mt-4 bg-[#5f6442] px-6 py-2.5 text-sm font-medium text-white hover:bg-[#314524] cursor-pointer"
            >
              Done
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-5 space-y-4">
            <div className="grid grid-cols-2 gap-3">
              {(['Online', 'In-person'] as const).map((mode) => (
                <button
                  key={mode}
                  type="button"
                  onClick={() => setModality(mode)}
                  className={`border py-2.5 text-sm font-medium transition-colors cursor-pointer ${
                    modality === mode
                      ? 'border-[#5f6442] bg-[#5f6442] text-white'
                      : 'border-[#d1d1d1] bg-white text-[#3a3a3a] hover:bg-[#f5f5ea]'
                  }`}
                >
                  {mode} session
                </button>
              ))}
            </div>

            <div>
              <label htmlFor="modal-service" className="block text-xs font-medium mb-1">
                Focus area
              </label>
              <select
                id="modal-service"
                value={serviceTitle}
                onChange={(e) => setServiceTitle(e.target.value)}
                className="w-full border border-[#d1d1d1] bg-white px-3.5 py-2.5 text-sm focus:border-[#5f6442] focus:outline-none"
              >
                {MELATY_SERVICES.map((s) => (
                  <option key={s.slug} value={s.title}>
                    {s.title}
                  </option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="modal-name" className="block text-xs font-medium mb-1">
                  Your name
                </label>
                <input
                  id="modal-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Full name"
                  className="w-full border border-[#d1d1d1] bg-white px-3.5 py-2.5 text-sm focus:border-[#5f6442] focus:outline-none"
                />
              </div>
              <div>
                <label htmlFor="modal-email" className="block text-xs font-medium mb-1">
                  Email address
                </label>
                <input
                  id="modal-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full border border-[#d1d1d1] bg-white px-3.5 py-2.5 text-sm focus:border-[#5f6442] focus:outline-none"
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full bg-[#5f6442] py-3 text-sm font-medium text-white transition-colors hover:bg-[#314524] cursor-pointer"
            >
              Confirm Booking Request
            </button>
          </form>
        )}
      </motion.div>
    </div>
  );
}
