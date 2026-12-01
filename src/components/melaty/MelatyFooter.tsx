import { FormEvent, useState } from 'react';
import { MELATY_IMAGES, MELATY_NAV_ITEMS, MelatyPage } from '../../data/melatyData';

interface MelatyFooterProps {
  onNavigate: (page: MelatyPage) => void;
}

export function MelatyFooter({ onNavigate }: MelatyFooterProps) {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !email.includes('@')) {
      setStatus('error');
      return;
    }
    setStatus('success');
    setEmail('');
  };

  const handleNav = (page: MelatyPage) => {
    onNavigate(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-b border-[#d1d1d1]">
      {/* Top split matching .footer-top-wrapper */}
      <div className="flex flex-col lg:flex-row">
        {/* Left newsletter image block matching .newsletter-wrapper */}
        <div
          className="flex w-full lg:w-[60%] flex-col justify-center gap-5 bg-cover bg-center px-6 py-16 sm:px-12 lg:px-16 lg:py-20 text-white"
          style={{
            backgroundImage: `linear-gradient(rgba(0,0,0,0.68), rgba(0,0,0,0.68)), url(${MELATY_IMAGES.stressCard})`,
          }}
        >
          <h3 className="font-display text-2xl sm:text-[26px] font-normal leading-[1.3]">
            Subscribe our newsletter
          </h3>

          <form
            onSubmit={handleSubmit}
            className="flex flex-col gap-3 sm:flex-row sm:items-stretch sm:max-w-lg"
            noValidate
          >
            <input
              type="email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (status !== 'idle') setStatus('idle');
              }}
              placeholder="Email address"
              aria-label="Email address"
              className="h-12 flex-1 border border-white/40 bg-white/10 px-4 text-sm text-white placeholder:text-white/70 backdrop-blur-sm focus:border-white focus:outline-none"
            />
            <button
              type="submit"
              className="h-12 border border-white bg-white px-7 text-sm font-medium text-[#3a3a3a] transition-colors duration-200 hover:bg-[#5f6442] hover:border-[#5f6442] hover:text-white cursor-pointer whitespace-nowrap"
            >
              Submit
            </button>
          </form>

          {status === 'success' && (
            <p className="text-sm text-[#afb397]">
              Thank you! Your submission has been received!
            </p>
          )}
          {status === 'error' && (
            <p className="text-sm text-amber-200">
              Please enter a valid email address.
            </p>
          )}
        </div>

        {/* Right cream pages directory matching .footer-nav-wrapper */}
        <div className="w-full lg:w-[40%] bg-[#f5f5ea] px-6 py-12 sm:px-12 lg:px-20 lg:py-14">
          <div className="flex flex-col gap-4">
            <div className="text-base font-medium text-[#3a3a3a]">Pages:</div>
            <ul className="flex flex-col gap-2.5">
              {MELATY_NAV_ITEMS.map((item) => (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => handleNav(item.id)}
                    className="text-base font-normal text-[#3a3a3a] transition-colors duration-150 hover:text-[#5f6442] hover:underline underline-offset-4 cursor-pointer"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom olive bar matching .footer-bottom-wrapper */}
      <div className="flex flex-col items-center justify-between gap-4 bg-[#5f6442] px-6 py-8 text-white sm:flex-row sm:px-12 lg:px-20">
        <button
          type="button"
          onClick={() => handleNav('home')}
          className="font-display text-2xl font-normal tracking-tight text-white cursor-pointer"
        >
          Melaty
        </button>

        <div className="flex flex-wrap items-center justify-center gap-6 text-sm text-white/90">
          <button
            type="button"
            onClick={() => handleNav('about')}
            className="transition-colors hover:text-[#afb397] cursor-pointer"
          >
            About Practice
          </button>
          <button
            type="button"
            onClick={() => handleNav('services')}
            className="transition-colors hover:text-[#afb397] cursor-pointer"
          >
            Therapy Services
          </button>
          <button
            type="button"
            onClick={() => handleNav('contact')}
            className="transition-colors hover:text-[#afb397] cursor-pointer"
          >
            Book Consultation
          </button>
        </div>

        <div className="text-xs sm:text-sm font-light text-white/85">
          © {new Date().getFullYear()} Melaty Psychology &amp; Mental Health
        </div>
      </div>
    </footer>
  );
}
