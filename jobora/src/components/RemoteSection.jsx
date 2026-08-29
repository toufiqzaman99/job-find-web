import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { useApp } from '../lib/store';
import { EASE } from '../lib/utils';

export default function RemoteSection() {
  const { setFilter, goToSection } = useApp();

  return (
    <section className="relative overflow-hidden border-t border-white/5 bg-surface py-28 md:py-40">
      <span
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 select-none whitespace-nowrap text-[22vw] font-bold tracking-tight text-white/[0.025]"
      >
        ANYWHERE
      </span>

      <div className="relative mx-auto max-w-[1280px] px-5 text-center md:px-10">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.9, ease: EASE }}
        >
          <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-subtle">
            Remote-first
          </p>
          <h2 className="mt-5 text-5xl font-medium tracking-tight md:text-7xl">
            Work from anywhere.
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-muted">
            Discover remote opportunities that let you build your career without
            borders.
          </p>
          <button
            type="button"
            onClick={() => {
              setFilter('remote', 'Remote');
              goToSection('jobs');
            }}
            className="group mt-10 inline-flex items-center gap-2.5 rounded-full bg-white px-8 py-3.5 text-[15px] font-semibold text-black transition-all hover:bg-neutral-200 active:scale-[.98]"
          >
            Explore Remote Jobs
            <ArrowRight
              className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </button>
        </motion.div>
      </div>
    </section>
  );
}
