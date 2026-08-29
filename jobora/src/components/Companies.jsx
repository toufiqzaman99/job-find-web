import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { useApp } from '../lib/store';
import { EASE } from '../lib/utils';
import { COMPANIES } from '../lib/data';

function glyph(name) {
  const props = {
    className:
      'h-6 w-6 shrink-0 text-[#8b8a8a] transition-colors group-hover:text-white',
    'aria-hidden': true,
  };
  switch (name) {
    case 'Google':
      return (
        <svg viewBox="0 0 24 24" fill="none" {...props}>
          <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="2.4" />
        </svg>
      );
    case 'Microsoft':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
          <path d="M3 3h8v8H3zM13 3h8v8h-8zM3 13h8v8H3zM13 13h8v8h-8z" />
        </svg>
      );
    case 'Apple':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
          <circle cx="12" cy="12" r="9" />
        </svg>
      );
    case 'Amazon':
      return (
        <svg viewBox="0 0 24 24" fill="none" {...props}>
          <path
            d="M4 19h16a8 8 0 1 0-16 0"
            stroke="currentColor"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
        </svg>
      );
    case 'Meta':
      return (
        <svg viewBox="0 0 24 24" fill="none" {...props}>
          <circle cx="12" cy="12" r="6.5" stroke="currentColor" strokeWidth="2.6" />
          <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="1" opacity=".5" />
        </svg>
      );
    case 'Stripe':
      return (
        <svg viewBox="0 0 24 24" fill="none" {...props}>
          <path d="M5 6h14M5 12h14M5 18h9" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
        </svg>
      );
    case 'Canva':
      return (
        <svg viewBox="0 0 24 24" fill="none" {...props}>
          <rect
            x="5"
            y="5"
            width="14"
            height="14"
            rx="3"
            transform="rotate(45 12 12)"
            stroke="currentColor"
            strokeWidth="2.4"
          />
        </svg>
      );
    case 'Grab':
      return (
        <svg viewBox="0 0 24 24" fill="none" {...props}>
          <path d="M12 4l9 16H3z" stroke="currentColor" strokeWidth="2.4" strokeLinejoin="round" />
        </svg>
      );
    case 'Adobe':
      return (
        <svg viewBox="0 0 24 24" fill="none" {...props}>
          <rect x="4" y="4" width="16" height="16" rx="2" stroke="currentColor" strokeWidth="2.4" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 24 24" fill="none" {...props}>
          <path
            d="M12 4a8 8 0 0 0-8 8 8 8 0 0 0 4.8 7.3c1.6-2.2 1.2-6.5 1.2-6.5S8.5 11.5 11 10a4 4 0 0 1 2-7z"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <circle cx="18" cy="17" r="3" fill="currentColor" />
        </svg>
      );
  }
}

export default function Companies() {
  const { setFilter, goToSection } = useApp();
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });
  const reduce = useReducedMotion();
  const x = useTransform(scrollYProgress, [0, 1], ['3%', '-9%']);

  return (
    <section
      ref={ref}
      className="overflow-hidden border-t border-white/5 bg-bg py-24 md:py-32"
    >
      <div className="mx-auto max-w-[1280px] px-5 md:px-10">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.8, ease: EASE }}
        >
          <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-subtle">
            Trusted by
          </p>
          <h2 className="mt-4 text-4xl font-medium tracking-tight md:text-5xl">
            Meet the companies shaping tomorrow.
          </h2>
        </motion.div>
      </div>

      <motion.div
        style={reduce ? undefined : { x }}
        className="mt-14 flex w-max gap-14 px-5 md:gap-24 md:px-10"
      >
        {[...COMPANIES, ...COMPANIES].map((company, i) => (
          <button
            key={`${company.name}-${i}`}
            type="button"
            onClick={() => {
              setFilter('keyword', company.name);
              goToSection('jobs');
            }}
            aria-label={`View ${company.name} jobs`}
            className="group flex shrink-0 items-center gap-3 opacity-70 transition-opacity hover:opacity-100"
          >
            {glyph(company.name)}
            <span className="flex flex-col items-start text-left">
              <span className="text-xl font-semibold tracking-tight text-[#b6b5b5] transition-colors group-hover:text-white md:text-2xl">
                {company.name}
              </span>
              <span className="text-[11px] uppercase tracking-[0.18em] text-subtle">
                {company.sector}
              </span>
            </span>
          </button>
        ))}
      </motion.div>
    </section>
  );
}
