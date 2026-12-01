import { AnimatePresence, motion } from 'motion/react';
import { useEffect, useState } from 'react';
import { MELATY_NAV_ITEMS, MelatyPage } from '../../data/melatyData';

interface MelatyNavbarProps {
  activePage: MelatyPage;
  onNavigate: (page: MelatyPage) => void;
}

export function MelatyNavbar({ activePage, onNavigate }: MelatyNavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [hoveredPreview, setHoveredPreview] = useState(
    MELATY_NAV_ITEMS[0].previewImage
  );

  useEffect(() => {
    const activeItem = MELATY_NAV_ITEMS.find((item) => item.id === activePage);
    if (activeItem) setHoveredPreview(activeItem.previewImage);
  }, [activePage]);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);

  const handleSelect = (page: MelatyPage) => {
    setMenuOpen(false);
    onNavigate(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      {/* Floating glass header matching .navbar > .nav-wrapper */}
      <header className="fixed inset-x-0 top-4 z-50 mx-4 sm:mx-6">
        <div className="flex items-center justify-between border border-[#8c8c8c]/65 bg-black/20 px-4 py-2.5 backdrop-blur-[13px] shadow-[0_2px_12px_rgba(0,0,0,0.2)]">
          {/* Brand wordmark matching .brand-logo */}
          <button
            type="button"
            onClick={() => handleSelect('home')}
            className="flex items-center gap-2 py-1 text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white rounded"
          >
            <span className="font-display text-2xl font-normal tracking-tight text-white sm:text-[26px]">
              Melaty
            </span>
          </button>

          {/* Hamburger 3-bar control matching .nav-menu-wrapper */}
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="relative z-[60] flex h-10 w-10 flex-col items-center justify-center gap-[5px] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white rounded"
          >
            <span
              className={`h-[1.5px] w-7 bg-white transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                menuOpen ? 'translate-y-[6.5px] rotate-45' : ''
              }`}
            />
            <span
              className={`h-[1.5px] w-7 bg-white transition-opacity duration-200 ${
                menuOpen ? 'opacity-0' : 'opacity-100'
              }`}
            />
            <span
              className={`h-[1.5px] w-7 bg-white transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                menuOpen ? '-translate-y-[6.5px] -rotate-45' : ''
              }`}
            />
          </button>
        </div>
      </header>

      {/* Fullscreen dark-green overlay menu matching .fixed-nav-wrapper */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-40 flex bg-[#314524] text-white overflow-hidden"
            role="dialog"
            aria-modal="true"
            aria-label="Site navigation"
          >
            <div className="mx-auto flex h-full w-full items-center justify-between px-6 pt-24 pb-12 sm:px-12 lg:px-20">
              {/* Left nav links */}
              <nav
                aria-label="Full screen menu"
                className="flex flex-col gap-6 sm:gap-8 w-full lg:w-1/2"
              >
                {MELATY_NAV_ITEMS.map((item, idx) => {
                  const isActive = activePage === item.id;
                  return (
                    <motion.div
                      key={item.id}
                      initial={{ opacity: 0, y: 24 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 12 }}
                      transition={{
                        duration: 0.4,
                        delay: 0.05 + idx * 0.05,
                        ease: [0.16, 1, 0.3, 1],
                      }}
                    >
                      <button
                        type="button"
                        onMouseEnter={() => setHoveredPreview(item.previewImage)}
                        onFocus={() => setHoveredPreview(item.previewImage)}
                        onClick={() => handleSelect(item.id)}
                        className={`font-display text-3xl sm:text-4xl lg:text-[42px] font-normal tracking-tight text-left transition-colors duration-200 cursor-pointer ${
                          isActive
                            ? 'text-[#afb397] underline underline-offset-8'
                            : 'text-white hover:text-[#afb397]'
                        }`}
                      >
                        {item.label}
                      </button>
                    </motion.div>
                  );
                })}
              </nav>

              {/* Right editorial preview frame matching .nav-image-wrapper */}
              <div className="hidden lg:block w-[42%] max-w-lg">
                <div className="relative aspect-[4/5] w-full overflow-hidden border border-[#8c8c8c]/50">
                  <motion.img
                    key={hoveredPreview}
                    src={hoveredPreview}
                    alt="Melaty practice preview"
                    referrerPolicy="no-referrer"
                    initial={{ opacity: 0.4, scale: 1.04 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                    className="h-full w-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#314524]/70 via-transparent to-transparent" />
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
