import { motion } from 'framer-motion';
import { SearchX } from 'lucide-react';
import { useApp } from '../lib/store';
import { EASE } from '../lib/utils';
import FilterBar from './FilterBar';
import JobCard, { JobCardSkeleton } from './JobCard';

export default function FeaturedJobs() {
  const { filteredJobs, searching, hasActiveFilters, resetFilters } = useApp();

  return (
    <section id="jobs" className="scroll-mt-20 border-t border-white/5 bg-bg py-24 md:py-32">
      <div className="mx-auto max-w-[1280px] px-5 md:px-10">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.8, ease: EASE }}
        >
          <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-subtle">
            Featured
          </p>
          <h2 className="mt-4 text-4xl font-medium tracking-tight md:text-5xl">
            Opportunities worth moving for.
          </h2>
          <p className="mt-4 max-w-xl text-muted">
            Explore roles from companies building what comes next.
          </p>
        </motion.div>

        <FilterBar />

        <div className="mt-8 flex items-center justify-between">
          <p className="text-sm text-muted" role="status">
            Showing{' '}
            <span className="font-semibold text-white">{filteredJobs.length}</span>{' '}
            jobs
          </p>
          {hasActiveFilters && (
            <button
              type="button"
              onClick={resetFilters}
              className="text-sm text-muted underline-offset-4 transition-colors hover:text-white hover:underline"
            >
              Clear filters
            </button>
          )}
        </div>

        {searching ? (
          <div className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {Array.from({ length: 6 }).map((_, i) => (
              <JobCardSkeleton key={i} />
            ))}
          </div>
        ) : filteredJobs.length > 0 ? (
          <div className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {filteredJobs.map((job, i) => (
              <JobCard key={job.id} job={job} index={i} />
            ))}
          </div>
        ) : (
          <div className="mt-6 flex flex-col items-center rounded-2xl border border-dashed border-white/10 py-20 text-center">
            <SearchX className="h-8 w-8 text-subtle" aria-hidden="true" />
            <p className="mt-4 text-lg font-medium">No jobs match your search</p>
            <p className="mt-1.5 text-sm text-muted">
              Try different keywords or clear your filters.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="mt-6 rounded-full bg-white px-6 py-2.5 text-sm font-semibold text-black transition-colors hover:bg-neutral-200"
            >
              Clear all filters
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
