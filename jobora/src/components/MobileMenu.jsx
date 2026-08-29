import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { useApp } from '../lib/store';
import { EASE, useScrollLock } from '../lib/utils';

const ITEMS = [
  { id: 'jobs', label: 'Find Jobs' },
  { id: 'companies', label: 'Companies' },
  { id: 'advice', label: 'Career Advice' },
  { id: 'employers', label: 'For Employers' },
];

export default function MobileMenu() {
  const {
    menuOpen,
    setMenuOpen,
    goToSection,
    openLogin,
    openRegister,
    user,
    setView,
  } = useApp();

  useScrollLock(menuOpen);

  useEffect(() => {
    if (!menuOpen) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [menuOpen, setMenuOpen]);

  return (
    <AnimatePresence>
      {menuOpen && (
        <motion.div
          id="mobile-menu"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4, ease: EASE }}
          className="fixed inset-0 z-40 flex flex-col justify-between overflow-y-auto bg-bg/95 px-6 pb-10 pt-28 backdrop-blur-2xl lg:hidden"
        >
          <nav aria-label="Mobile" className="flex flex-col gap-1">
            {ITEMS.map((item, i) => (
              <motion.button
                key={item.id}
                type="button"
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.08 + i * 0.05, duration: 0.5, ease: EASE }}
                onClick={() => {
                  setMenuOpen(false);
                  goToSection(item.id);
                }}
                className="flex items-center justify-between border-b border-white/10 py-4 text-left text-3xl font-medium tracking-tight text-white"
              >
                {item.label}
                <ArrowUpRight className="h-6 w-6 text-subtle" aria-hidden="true" />
              </motion.button>
            ))}
          </nav>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.34, duration: 0.5, ease: EASE }}
            className="flex flex-col gap-3"
          >
            {user ? (
              <button
                type="button"
                onClick={() => {
                  setMenuOpen(false);
                  setView(user.type === 'employer' ? 'employer' : 'seeker');
                }}
                className="inline-flex h-13 items-center justify-center rounded-full bg-white px-6 py-3.5 text-[15px] font-semibold text-black transition-colors hover:bg-neutral-200"
              >
                Go to Dashboard
              </button>
            ) : (
              <>
                <button
                  type="button"
                  onClick={() => {
                    setMenuOpen(false);
                    openLogin();
                  }}
                  className="inline-flex items-center justify-center rounded-full border border-white/20 px-6 py-3.5 text-[15px] font-medium text-white transition-colors hover:border-white/40 hover:bg-white/5"
                >
                  Log In
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setMenuOpen(false);
                    openRegister('seeker');
                  }}
                  className="inline-flex items-center justify-center rounded-full bg-white px-6 py-3.5 text-[15px] font-semibold text-black transition-colors hover:bg-neutral-200"
                >
                  Get Started
                </button>
              </>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
