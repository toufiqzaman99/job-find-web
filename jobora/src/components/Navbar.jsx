import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { useApp } from '../lib/store';
import { EASE, initialsOf } from '../lib/utils';
import Logo from './Logo';

const LINKS = [
  { id: 'jobs', label: 'Find Jobs' },
  { id: 'companies', label: 'Companies' },
  { id: 'advice', label: 'Career Advice' },
  { id: 'employers', label: 'For Employers' },
];

export default function Navbar() {
  const { user, view, setView, openLogin, openRegister, menuOpen, setMenuOpen, goToSection } =
    useApp();
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (view !== 'home') {
      setActive(null);
      return undefined;
    }
    const sections = LINKS.map((l) => document.getElementById(l.id)).filter(
      Boolean,
    );
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: '-40% 0px -55% 0px' },
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, [view]);

  const solid = scrolled || menuOpen || view !== 'home';

  return (
    <motion.header
      initial={{ y: -28, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.9, delay: 0.1, ease: EASE }}
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        solid
          ? 'border-b border-white/10 bg-bg/70 backdrop-blur-xl'
          : 'border-b border-transparent bg-transparent'
      }`}
    >
      <div className="mx-auto flex h-[72px] max-w-[1280px] items-center justify-between px-5 md:px-10">
        <button
          type="button"
          onClick={() => setView('home')}
          aria-label="JOBORA — home"
          className="flex items-center gap-2.5"
        >
          <Logo className="h-8 w-8 text-white" />
          <span className="text-lg font-bold tracking-tight">JOBORA</span>
        </button>

        <nav aria-label="Primary" className="hidden items-center gap-9 lg:flex">
          {LINKS.map((link) => (
            <button
              key={link.id}
              type="button"
              onClick={() => goToSection(link.id)}
              aria-current={active === link.id ? 'true' : undefined}
              className={`text-[15px] transition-colors duration-300 ${
                active === link.id
                  ? 'text-white'
                  : 'text-muted hover:text-white'
              }`}
            >
              {link.label}
            </button>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          {user ? (
            <button
              type="button"
              onClick={() =>
                setView(user.type === 'employer' ? 'employer' : 'seeker')
              }
              className="flex items-center gap-2.5 rounded-full border border-white/15 py-1.5 pl-1.5 pr-4 text-sm transition-colors hover:border-white/35"
            >
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white text-xs font-bold text-black">
                {initialsOf(user.name || user.email)}
              </span>
              <span className="max-w-[140px] truncate">{user.name}</span>
            </button>
          ) : (
            <>
              <button
                type="button"
                onClick={openLogin}
                className="text-[15px] text-muted transition-colors hover:text-white"
              >
                Log In
              </button>
              <button
                type="button"
                onClick={() => openRegister('seeker')}
                className="group inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-[15px] font-semibold text-black transition-all hover:bg-neutral-200 active:scale-[.98]"
              >
                Get Started
                <ArrowRight
                  className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </button>
            </>
          )}
        </div>

        <button
          type="button"
          className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/5 backdrop-blur-md lg:hidden"
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span className="relative block h-3.5 w-5" aria-hidden="true">
            <span
              className={`absolute left-0 top-0 h-px w-full bg-white transition-all duration-300 ${
                menuOpen ? 'top-1/2 rotate-45' : ''
              }`}
            />
            <span
              className={`absolute bottom-0 left-0 h-px w-full bg-white transition-all duration-300 ${
                menuOpen ? 'bottom-auto top-1/2 -rotate-45' : ''
              }`}
            />
          </span>
        </button>
      </div>
    </motion.header>
  );
}
