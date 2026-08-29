import { motion } from 'framer-motion';
import { ArrowRight, Bookmark, Clock, MapPin } from 'lucide-react';
import { useApp } from '../lib/store';
import { EASE } from '../lib/utils';

export default function JobCard({ job, index = 0, reason = '' }) {
  const { openJob, toggleSave, isSaved, isApplied, openApply, user, openLogin } =
    useApp();
  const saved = isSaved(job.id);
  const applied = isApplied(job.id);

  const handleApply = (e) => {
    e.stopPropagation();
    if (!user) {
      openLogin();
      return;
    }
    openApply(job.id);
  };

  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.6, delay: (index % 6) * 0.05, ease: EASE }}
      onClick={() => openJob(job.id)}
      onKeyDown={(e) => {
        if (e.key === 'Enter') openJob(job.id);
      }}
      tabIndex={0}
      role="button"
      aria-label={`View ${job.title} at ${job.company}`}
      className="group cursor-pointer rounded-2xl border border-white/10 bg-surface p-6 outline-none transition-all duration-300 hover:-translate-y-1.5 hover:border-white/25 hover:bg-surface-2 focus-visible:border-white/40"
    >
      <div className="flex items-start justify-between gap-4">
        <div className="flex min-w-0 items-center gap-3.5">
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-surface-2 text-sm font-bold tracking-wide text-muted transition-colors group-hover:text-white">
            {job.companyShort}
          </span>
          <div className="min-w-0">
            <h3 className="truncate text-[17px] font-medium leading-snug tracking-tight">
              {job.title}
            </h3>
            <p className="mt-0.5 truncate text-sm text-muted">{job.company}</p>
          </div>
        </div>
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            toggleSave(job.id);
          }}
          aria-label={saved ? 'Remove from saved jobs' : 'Save job'}
          aria-pressed={saved}
          className={`-m-1 flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition-colors ${
            saved
              ? 'border-white/30 bg-white text-black'
              : 'border-white/10 text-muted hover:border-white/30 hover:text-white'
          }`}
        >
          <Bookmark className={`h-4 w-4 ${saved ? 'fill-black' : ''}`} aria-hidden="true" />
        </button>
      </div>

      <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-[13px] text-muted">
        <span className="inline-flex items-center gap-1.5">
          <MapPin className="h-3.5 w-3.5 text-subtle" aria-hidden="true" />
          {job.location}
        </span>
        <span className="inline-flex items-center gap-1.5">
          <Clock className="h-3.5 w-3.5 text-subtle" aria-hidden="true" />
          {job.postedDays === 0 ? 'Today' : `${job.postedDays}d ago`}
        </span>
        <span className="rounded-full border border-white/10 px-2.5 py-0.5">
          {job.type}
        </span>
        <span className="rounded-full border border-white/10 px-2.5 py-0.5">
          {job.remote}
        </span>
        {reason && (
          <span className="rounded-full border border-white/25 bg-white/5 px-2.5 py-0.5 text-white">
            {reason}
          </span>
        )}
      </div>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-white/5 pt-5">
        <p className="text-[15px] font-medium text-white">
          ${job.salaryMin}K–${job.salaryMax}K{' '}
          <span className="text-sm font-normal text-muted">/ month</span>
        </p>
        <button
          type="button"
          onClick={handleApply}
          className="group/btn inline-flex items-center gap-2 rounded-full border border-white/15 px-4.5 py-2 text-[13px] font-semibold text-white transition-all hover:border-white hover:bg-white hover:text-black"
        >
          {applied ? 'Applied' : 'Apply'}
          <ArrowRight
            className="h-3.5 w-3.5 transition-transform group-hover/btn:translate-x-0.5"
            aria-hidden="true"
          />
        </button>
      </div>
    </motion.article>
  );
}

export function JobCardSkeleton() {
  return (
    <div className="animate-pulse rounded-2xl border border-white/5 bg-surface p-6">
      <div className="flex gap-3.5">
        <div className="h-11 w-11 shrink-0 rounded-xl bg-white/5" />
        <div className="flex-1 space-y-2.5 py-1">
          <div className="h-3.5 w-2/3 rounded bg-white/10" />
          <div className="h-3 w-1/3 rounded bg-white/5" />
        </div>
      </div>
      <div className="mt-8 space-y-2.5">
        <div className="h-3 w-full rounded bg-white/5" />
        <div className="h-3 w-4/5 rounded bg-white/5" />
      </div>
    </div>
  );
}
