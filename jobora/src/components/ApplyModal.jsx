import { useState } from 'react';
import { Loader2, Send } from 'lucide-react';
import { useApp } from '../lib/store';
import Modal from './Modal';
import FormField from './FormField';

export default function ApplyModal() {
  const { applyJobId, closeApply, jobs, user, submitApplication } = useApp();
  const [name, setName] = useState(user?.name ?? '');
  const [email, setEmail] = useState(user?.email ?? '');
  const [note, setNote] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const job = jobs.find((j) => j.id === applyJobId);
  if (!job) return null;

  const submit = (e) => {
    e.preventDefault();
    if (name.trim().length < 2) {
      setError('Please enter your full name.');
      return;
    }
    if (!/^\S+@\S+\.\S+$/.test(email)) {
      setError('Please enter a valid email address.');
      return;
    }
    setError('');
    setLoading(true);
    setTimeout(() => {
      submitApplication(job.id);
      closeApply();
    }, 900);
  };

  return (
    <Modal onClose={closeApply} label={`Apply to ${job.title} at ${job.company}`}>
      <div className="p-6 md:p-8">
        <div className="flex items-center gap-3.5 pr-10">
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-surface-2 text-sm font-bold text-muted">
            {job.companyShort}
          </span>
          <div className="min-w-0">
            <h2 className="truncate text-xl font-medium tracking-tight">
              Apply to {job.title}
            </h2>
            <p className="mt-0.5 text-sm text-muted">
              {job.company} · {job.location}
            </p>
          </div>
        </div>

        <form onSubmit={submit} className="mt-7 flex flex-col gap-4" noValidate>
          <FormField
            label="Full name"
            value={name}
            onChange={setName}
            placeholder="Alex Tan"
            autoComplete="name"
          />
          <FormField
            label="Email"
            type="email"
            value={email}
            onChange={setEmail}
            placeholder="you@example.com"
            autoComplete="email"
          />
          <label className="block">
            <span className="mb-1.5 block text-[13px] font-medium text-muted">
              Note to the hiring team{' '}
              <span className="font-normal text-subtle">(optional)</span>
            </span>
            <textarea
              value={note}
              onChange={(e) => setNote(e.target.value)}
              rows={4}
              placeholder="A short note about why you are interested…"
              className="w-full resize-none rounded-xl border border-white/10 bg-surface-2 px-4 py-3 text-[15px] text-white placeholder:text-subtle transition-colors focus:border-white/40 focus:outline-none"
            />
          </label>
          {error && (
            <p role="alert" className="text-sm text-red-400">
              {error}
            </p>
          )}
          <button
            type="submit"
            disabled={loading}
            className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-white text-[15px] font-semibold text-black transition-colors hover:bg-neutral-200 disabled:opacity-70"
          >
            {loading ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                Submitting…
              </>
            ) : (
              <>
                <Send className="h-4 w-4" aria-hidden="true" />
                Submit Application
              </>
            )}
          </button>
        </form>

        <p className="mt-5 text-center text-xs text-subtle">
          Your application goes directly to {job.company}&apos;s hiring team.
        </p>
      </div>
    </Modal>
  );
}
