import { Bookmark, Check } from 'lucide-react';
import { useApp } from '../lib/store';
import Modal from './Modal';

function Section({ title, children }) {
  return (
    <div className="mt-8">
      <h3 className="text-[11px] font-semibold uppercase tracking-[0.22em] text-subtle">
        {title}
      </h3>
      <div className="mt-3 text-[15px] leading-relaxed text-muted">{children}</div>
    </div>
  );
}

function BulletList({ items }) {
  return (
    <ul className="space-y-2.5">
      {items.map((item) => (
        <li key={item} className="flex gap-2.5">
          <Check className="mt-1 h-4 w-4 shrink-0 text-white" aria-hidden="true" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

export default function JobDetailsModal() {
  const {
    jobModalId,
    closeJob,
    jobs,
    isSaved,
    toggleSave,
    isApplied,
    openApply,
    user,
    openLogin,
  } = useApp();

  const job = jobs.find((j) => j.id === jobModalId);
  if (!job) return null;

  const saved = isSaved(job.id);
  const applied = isApplied(job.id);

  const handleApply = () => {
    if (!user) {
      openLogin();
      return;
    }
    openApply(job.id);
  };

  const meta = [
    job.type,
    job.remote,
    `${job.experience} Level`,
    job.location,
    `${job.applicants}+ applicants`,
  ];

  return (
    <Modal onClose={closeJob} label={`${job.title} at ${job.company}`} wide>
      <div className="p-6 md:p-10">
        <div className="flex items-start gap-4 pr-10">
          <span className="flex h-13 w-13 shrink-0 items-center justify-center rounded-2xl border border-white/10 bg-surface-2 text-base font-bold tracking-wide text-white">
            {job.companyShort}
          </span>
          <div className="min-w-0">
            <h2 className="text-2xl font-medium leading-tight tracking-tight md:text-3xl">
              {job.title}
            </h2>
            <p className="mt-1 text-muted">{job.company}</p>
          </div>
        </div>

        <div className="mt-6 flex flex-wrap gap-2">
          {meta.map((m) => (
            <span
              key={m}
              className="rounded-full border border-white/10 px-3 py-1 text-[13px] text-muted"
            >
              {m}
            </span>
          ))}
        </div>

        <div className="mt-7 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-white/10 bg-surface p-5">
          <div>
            <p className="text-[11px] uppercase tracking-[0.22em] text-subtle">
              Monthly salary
            </p>
            <p className="mt-1 text-2xl font-medium">
              ${job.salaryMin}K–${job.salaryMax}K{' '}
              <span className="text-base font-normal text-muted">/ month</span>
            </p>
          </div>
          <div className="flex gap-3">
            <button
              type="button"
              onClick={handleApply}
              className="rounded-full bg-white px-7 py-3 text-sm font-semibold text-black transition-colors hover:bg-neutral-200"
            >
              {applied ? 'Applied ✓' : 'Apply Now'}
            </button>
            <button
              type="button"
              onClick={() => toggleSave(job.id)}
              aria-pressed={saved}
              className={`inline-flex items-center gap-2 rounded-full border px-6 py-3 text-sm font-medium transition-colors ${
                saved
                  ? 'border-white/40 bg-white/10 text-white'
                  : 'border-white/20 text-white hover:border-white/40 hover:bg-white/5'
              }`}
            >
              <Bookmark className={`h-4 w-4 ${saved ? 'fill-white' : ''}`} aria-hidden="true" />
              {saved ? 'Saved' : 'Save Job'}
            </button>
          </div>
        </div>

        <Section title="Description">
          <p>{job.description}</p>
        </Section>

        <Section title="Responsibilities">
          <BulletList items={job.responsibilities} />
        </Section>

        <Section title="Requirements">
          <BulletList items={job.requirements} />
        </Section>

        <Section title="Benefits">
          <ul className="flex flex-wrap gap-2">
            {job.benefits.map((benefit) => (
              <li
                key={benefit}
                className="rounded-full border border-white/10 bg-surface-2 px-3.5 py-1.5 text-[13px] text-muted"
              >
                {benefit}
              </li>
            ))}
          </ul>
        </Section>

        <p className="mt-10 border-t border-white/5 pt-6 text-xs text-subtle">
          Posted{' '}
          {job.postedDays === 0 ? 'today' : `${job.postedDays} days ago`} · Job ID{' '}
          {job.id.toUpperCase()}
        </p>
      </div>
    </Modal>
  );
}
