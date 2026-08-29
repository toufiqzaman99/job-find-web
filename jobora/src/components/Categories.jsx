import { useMemo } from 'react';
import { motion } from 'framer-motion';
import { useApp } from '../lib/store';
import { EASE } from '../lib/utils';
import { CATEGORIES } from '../lib/data';

export default function Categories() {
  const { jobs, setFilter, goToSection } = useApp();

  const counts = useMemo(() => {
    const map = {};
    jobs.forEach((job) => {
      map[job.category] = (map[job.category] || 0) + 1;
    });
    return map;
  }, [jobs]);

  return (
    <section className="border-t border-white/5 bg-bg py-24 md:py-32">
      <div className="mx-auto max-w-[1280px] px-5 md:px-10">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.8, ease: EASE }}
        >
          <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-subtle">
            Browse
          </p>
          <h2 className="mt-4 text-4xl font-medium tracking-tight md:text-5xl">
            Explore by career path
          </h2>
        </motion.div>

        <div className="mt-12 grid grid-cols-2 gap-3 md:grid-cols-3 xl:grid-cols-4">
          {CATEGORIES.map((cat, i) => {
            const Icon = cat.icon;
            return (
              <motion.button
                key={cat.name}
                type="button"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.55, delay: (i % 8) * 0.04, ease: EASE }}
                onClick={() => {
                  setFilter('category', cat.name);
                  goToSection('jobs');
                }}
                className="group flex items-center gap-4 rounded-2xl border border-white/10 bg-surface p-5 text-left transition-all duration-300 hover:-translate-y-1 hover:border-white/25 hover:bg-surface-2"
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-surface-2 transition-transform duration-300 group-hover:-translate-y-0.5">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <span className="min-w-0">
                  <span className="block truncate text-[15px] font-medium">
                    {cat.name}
                  </span>
                  <span className="mt-0.5 block text-xs text-subtle">
                    {counts[cat.name] || 0} open roles
                  </span>
                </span>
              </motion.button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
