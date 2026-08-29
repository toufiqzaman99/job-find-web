import { useState } from 'react';
import {
  Briefcase,
  Building2,
  Inbox,
  LayoutDashboard,
  LogOut,
  Plus,
  Trash2,
  Users,
} from 'lucide-react';
import { useApp } from '../lib/store';
import { initialsOf } from '../lib/utils';
import Counter from '../components/Counter';

const STATUS_STYLES = {
  New: 'border-white/15 bg-white/5 text-white',
  Shortlisted: 'border-white/30 bg-white/10 text-white',
  Interview: 'border-white bg-white text-black',
  Rejected: 'border-white/10 bg-transparent text-subtle',
};

const STATUSES = ['New', 'Shortlisted', 'Interview', 'Rejected'];

function Gate() {
  const { user, openLogin, openRegister, setView } = useApp();
  return (
    <div className="mx-auto flex max-w-md flex-col items-center px-5 py-32 text-center">
      {user?.type === 'seeker' ? (
        <>
          <h1 className="text-3xl font-medium tracking-tight">
            This is the employer dashboard
          </h1>
          <p className="mt-3 text-muted">
            You are signed in as a job seeker. Switch to your seeker dashboard
            to continue.
          </p>
          <button
            type="button"
            onClick={() => setView('seeker')}
            className="mt-8 rounded-full bg-white px-7 py-3 text-sm font-semibold text-black transition-colors hover:bg-neutral-200"
          >
            Go to Seeker Dashboard
          </button>
        </>
      ) : (
        <>
          <h1 className="text-3xl font-medium tracking-tight">
            Log in as an employer
          </h1>
          <p className="mt-3 text-muted">
            Post jobs, review applications, and manage candidates from one
            place.
          </p>
          <div className="mt-8 flex gap-3">
            <button
              type="button"
              onClick={openLogin}
              className="rounded-full bg-white px-7 py-3 text-sm font-semibold text-black transition-colors hover:bg-neutral-200"
            >
              Log In
            </button>
            <button
              type="button"
              onClick={() => openRegister('employer')}
              className="rounded-full border border-white/20 px-7 py-3 text-sm font-medium text-white transition-colors hover:border-white/40 hover:bg-white/5"
            >
              Create Employer Account
            </button>
          </div>
        </>
      )}
    </div>
  );
}

export default function EmployerDashboard() {
  const {
    user,
    postedJobs,
    applications,
    candidates,
    deleteJob,
    updateApplicationStatus,
    shortlistCandidate,
    employerProfile,
    setEmployerProfile,
    openPost,
    logout,
    toast,
  } = useApp();

  const [tab, setTab] = useState('overview');

  if (!user || user.type !== 'employer') return <Gate />;

  const TABS = [
    { id: 'overview', label: 'Overview', icon: LayoutDashboard },
    { id: 'jobs', label: 'Active Jobs', icon: Briefcase, count: postedJobs.length },
    { id: 'applications', label: 'Applications', icon: Inbox, count: applications.length },
    { id: 'candidates', label: 'Candidates', icon: Users },
    { id: 'company', label: 'Company Profile', icon: Building2 },
  ];

  return (
    <div className="mx-auto max-w-[1280px] px-5 pb-24 pt-28 md:px-10">
      <div className="flex flex-col gap-8 lg:flex-row">
        {/* Sidebar */}
        <aside className="shrink-0 lg:w-64">
          <div className="rounded-2xl border border-white/10 bg-surface p-5">
            <div className="flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-surface-2 text-sm font-bold text-white">
                {initialsOf(employerProfile.company)}
              </span>
              <div className="min-w-0">
                <p className="truncate font-medium">{employerProfile.company}</p>
                <p className="truncate text-xs text-subtle">
                  {employerProfile.industry} · {employerProfile.size} people
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={openPost}
              className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full bg-white px-4 py-2.5 text-sm font-semibold text-black transition-colors hover:bg-neutral-200"
            >
              <Plus className="h-4 w-4" aria-hidden="true" />
              Post a Job
            </button>
          </div>

          <nav aria-label="Dashboard" className="mt-4 flex gap-2 overflow-x-auto pb-1 lg:flex-col lg:overflow-visible lg:pb-0">
            {TABS.map((t) => {
              const Icon = t.icon;
              const selected = tab === t.id;
              return (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setTab(t.id)}
                  aria-current={selected ? 'page' : undefined}
                  className={`flex shrink-0 items-center gap-2.5 rounded-xl px-4 py-2.5 text-sm whitespace-nowrap transition-colors ${
                    selected
                      ? 'bg-white font-semibold text-black'
                      : 'text-muted hover:bg-white/5 hover:text-white'
                  }`}
                >
                  <Icon className="h-4 w-4" aria-hidden="true" />
                  {t.label}
                  {t.count > 0 && (
                    <span
                      className={`ml-auto rounded-full px-1.5 text-xs ${
                        selected ? 'bg-black/10' : 'bg-white/10'
                      }`}
                    >
                      {t.count}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>

          <button
            type="button"
            onClick={logout}
            className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-xl border border-white/10 px-4 py-2.5 text-sm text-muted transition-colors hover:border-white/30 hover:text-white"
          >
            <LogOut className="h-4 w-4" aria-hidden="true" />
            Log out
          </button>
        </aside>

        {/* Content */}
        <div className="min-w-0 flex-1">
          {tab === 'overview' && (
            <div>
              <div className="grid grid-cols-2 gap-3 xl:grid-cols-4">
                <StatCard label="Active Jobs" value={postedJobs.length} />
                <StatCard label="Applications" value={128} />
                <StatCard label="Shortlisted" value={24} />
                <StatCard label="Interviews" value={9} />
              </div>

              <div className="mt-8 rounded-2xl border border-white/10 bg-surface p-6">
                <div className="flex items-center justify-between">
                  <h2 className="text-lg font-medium tracking-tight">
                    Recent applications
                  </h2>
                  <button
                    type="button"
                    onClick={() => setTab('applications')}
                    className="text-sm text-muted underline-offset-4 transition-colors hover:text-white hover:underline"
                  >
                    View all
                  </button>
                </div>
                <ul className="mt-5 divide-y divide-white/5">
                  {applications.slice(0, 5).map((app) => (
                    <li
                      key={app.id}
                      className="flex flex-wrap items-center justify-between gap-3 py-3.5"
                    >
                      <div className="flex min-w-0 items-center gap-3.5">
                        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white/10 text-xs font-bold text-white">
                          {initialsOf(app.name)}
                        </span>
                        <div className="min-w-0">
                          <p className="truncate text-sm font-medium">{app.name}</p>
                          <p className="truncate text-xs text-muted">{app.role}</p>
                        </div>
                      </div>
                      <span
                        className={`rounded-full border px-3 py-1 text-xs font-medium ${STATUS_STYLES[app.status]}`}
                      >
                        {app.status}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}

          {tab === 'jobs' && (
            <div>
              {postedJobs.length > 0 ? (
                <ul className="space-y-3">
                  {postedJobs.map((job) => (
                    <li
                      key={job.id}
                      className="rounded-2xl border border-white/10 bg-surface p-6"
                    >
                      <div className="flex flex-wrap items-start justify-between gap-4">
                        <div className="min-w-0">
                          <h3 className="text-lg font-medium tracking-tight">
                            {job.title}
                          </h3>
                          <div className="mt-2 flex flex-wrap gap-2 text-xs text-muted">
                            <span className="rounded-full border border-white/10 px-2.5 py-0.5">
                              {job.location}
                            </span>
                            <span className="rounded-full border border-white/10 px-2.5 py-0.5">
                              {job.type}
                            </span>
                            <span className="rounded-full border border-white/10 px-2.5 py-0.5">
                              {job.remote}
                            </span>
                            <span className="rounded-full border border-white/10 px-2.5 py-0.5">
                              ${job.salaryMin}K–${job.salaryMax}K / month
                            </span>
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() => deleteJob(job.id)}
                          aria-label={`Remove ${job.title}`}
                          className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 text-subtle transition-colors hover:border-red-400/50 hover:text-red-400"
                        >
                          <Trash2 className="h-4 w-4" aria-hidden="true" />
                        </button>
                      </div>
                      <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-white/5 pt-4 text-sm text-muted">
                        <span>
                          <strong className="font-semibold text-white">
                            {job.applicants}
                          </strong>{' '}
                          applicants
                        </span>
                        <span>
                          <strong className="font-semibold text-white">
                            {job.views}
                          </strong>{' '}
                          views
                        </span>
                        <span>
                          Posted {job.postedDays === 0 ? 'today' : `${job.postedDays}d ago`}
                        </span>
                        <span className="ml-auto rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs font-medium text-white">
                          {job.status}
                        </span>
                      </div>
                    </li>
                  ))}
                </ul>
              ) : (
                <EmptyPanel
                  title="No active jobs"
                  copy="Post your first job and start receiving applications within minutes."
                  action={openPost}
                  actionLabel="Post a Job"
                />
              )}
            </div>
          )}

          {tab === 'applications' && (
            <div className="rounded-2xl border border-white/10 bg-surface p-6">
              <h2 className="text-lg font-medium tracking-tight">Applications</h2>
              <ul className="mt-5 divide-y divide-white/5">
                {applications.map((app) => (
                  <li
                    key={app.id}
                    className="flex flex-wrap items-center justify-between gap-3 py-4"
                  >
                    <div className="flex min-w-0 items-center gap-3.5">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/10 text-xs font-bold text-white">
                        {initialsOf(app.name)}
                      </span>
                      <div className="min-w-0">
                        <p className="truncate text-sm font-medium">{app.name}</p>
                        <p className="truncate text-xs text-muted">
                          {app.role} · {app.date}
                        </p>
                      </div>
                    </div>
                    <label className="relative">
                      <span className="sr-only">Status for {app.name}</span>
                      <select
                        value={app.status}
                        onChange={(e) =>
                          updateApplicationStatus(app.id, e.target.value)
                        }
                        className={`h-9 appearance-none rounded-full border bg-transparent py-0 pl-3.5 pr-8 text-xs font-medium focus:outline-none ${STATUS_STYLES[app.status]}`}
                      >
                        {STATUSES.map((status) => (
                          <option key={status} value={status}>
                            {status}
                          </option>
                        ))}
                      </select>
                      <span
                        className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-[9px]"
                        aria-hidden="true"
                      >
                        ▼
                      </span>
                    </label>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {tab === 'candidates' && (
            <div className="grid gap-4 md:grid-cols-2">
              {candidates.map((candidate) => (
                <div
                  key={candidate.id}
                  className="rounded-2xl border border-white/10 bg-surface p-6"
                >
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex min-w-0 items-center gap-3.5">
                      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white/10 text-sm font-bold text-white">
                        {initialsOf(candidate.name)}
                      </span>
                      <div className="min-w-0">
                        <p className="truncate font-medium">{candidate.name}</p>
                        <p className="truncate text-sm text-muted">
                          {candidate.role} · {candidate.experience}
                        </p>
                      </div>
                    </div>
                    <span className="shrink-0 text-lg font-semibold text-white">
                      <Counter to={candidate.match} suffix="%" duration={1.1} />{' '}
                      <span className="text-[10px] font-medium uppercase tracking-widest text-subtle">
                        match
                      </span>
                    </span>
                  </div>
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {candidate.skills.map((skill) => (
                      <li
                        key={skill}
                        className="rounded-full border border-white/10 px-3 py-1 text-xs text-muted"
                      >
                        {skill}
                      </li>
                    ))}
                  </ul>
                  <button
                    type="button"
                    onClick={() => shortlistCandidate(candidate.id)}
                    className="mt-5 rounded-full border border-white/15 px-5 py-2 text-[13px] font-semibold text-white transition-all hover:border-white hover:bg-white hover:text-black"
                  >
                    Shortlist
                  </button>
                </div>
              ))}
            </div>
          )}

          {tab === 'company' && (
            <CompanyProfileForm
              profile={employerProfile}
              onSave={(next) => {
                setEmployerProfile(next);
                toast('Company profile saved');
              }}
            />
          )}
        </div>
      </div>
    </div>
  );
}

function StatCard({ label, value }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-surface p-6">
      <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-subtle">
        {label}
      </p>
      <p className="mt-2 text-4xl font-medium tracking-tight">
        <Counter to={value} />
      </p>
    </div>
  );
}

function EmptyPanel({ title, copy, action, actionLabel }) {
  return (
    <div className="flex flex-col items-center rounded-2xl border border-dashed border-white/10 py-20 text-center">
      <p className="text-lg font-medium">{title}</p>
      <p className="mt-1.5 max-w-sm text-sm text-muted">{copy}</p>
      <button
        type="button"
        onClick={action}
        className="mt-6 rounded-full bg-white px-6 py-2.5 text-sm font-semibold text-black transition-colors hover:bg-neutral-200"
      >
        {actionLabel}
      </button>
    </div>
  );
}

function CompanyProfileForm({ profile, onSave }) {
  const [company, setCompany] = useState(profile.company);
  const [industry, setIndustry] = useState(profile.industry);
  const [size, setSize] = useState(profile.size);
  const [website, setWebsite] = useState(profile.website);
  const [about, setAbout] = useState(profile.about);

  const field =
    'h-12 w-full rounded-xl border border-white/10 bg-surface-2 px-4 text-[15px] text-white placeholder:text-subtle transition-colors focus:border-white/40 focus:outline-none';

  const submit = (e) => {
    e.preventDefault();
    onSave({ company, industry, size, website, about });
  };

  return (
    <form onSubmit={submit} className="rounded-2xl border border-white/10 bg-surface p-6 md:p-8">
      <h2 className="text-xl font-medium tracking-tight">Company Profile</h2>
      <p className="mt-1 text-sm text-muted">
        This appears on your job listings and employer page.
      </p>

      <div className="mt-7 grid gap-4 sm:grid-cols-2">
        <label className="block">
          <span className="mb-1.5 block text-[13px] font-medium text-muted">Company name</span>
          <input value={company} onChange={(e) => setCompany(e.target.value)} className={field} />
        </label>
        <label className="block">
          <span className="mb-1.5 block text-[13px] font-medium text-muted">Industry</span>
          <input value={industry} onChange={(e) => setIndustry(e.target.value)} className={field} />
        </label>
        <label className="block">
          <span className="mb-1.5 block text-[13px] font-medium text-muted">Company size</span>
          <select
            value={size}
            onChange={(e) => setSize(e.target.value)}
            className={field}
          >
            {['1–10', '11–50', '51–200', '201–1000', '1000+'].map((option) => (
              <option key={option} value={option}>
                {option} people
              </option>
            ))}
          </select>
        </label>
        <label className="block">
          <span className="mb-1.5 block text-[13px] font-medium text-muted">Website</span>
          <input
            value={website}
            onChange={(e) => setWebsite(e.target.value)}
            placeholder="company.com"
            className={field}
          />
        </label>
        <label className="block sm:col-span-2">
          <span className="mb-1.5 block text-[13px] font-medium text-muted">About the company</span>
          <textarea
            value={about}
            onChange={(e) => setAbout(e.target.value)}
            rows={4}
            placeholder="What makes your company a great place to work?"
            className="w-full resize-none rounded-xl border border-white/10 bg-surface-2 px-4 py-3 text-[15px] text-white placeholder:text-subtle transition-colors focus:border-white/40 focus:outline-none"
          />
        </label>
      </div>

      <button
        type="submit"
        className="mt-7 rounded-full bg-white px-8 py-3 text-sm font-semibold text-black transition-colors hover:bg-neutral-200"
      >
        Save Profile
      </button>
    </form>
  );
}
