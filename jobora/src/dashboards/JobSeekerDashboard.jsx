import { useMemo, useState } from 'react';
import {
  Bookmark,
  CheckCircle2,
  FileText,
  LogOut,
  Plus,
  Sparkles,
  User,
  X,
} from 'lucide-react';
import { useApp } from '../lib/store';
import { initialsOf } from '../lib/utils';
import JobCard from '../components/JobCard';

function completionOf(profile) {
  const core = [
    profile.name,
    profile.email,
    profile.headline,
    profile.location,
    profile.bio,
    profile.education,
    profile.experience,
  ].filter(Boolean).length;
  const skills = (profile.skills || []).length >= 3 ? 1 : 0;
  return Math.round(((core + skills) / 8) * 100);
}

function statusFor(dateStr) {
  const days = (Date.now() - new Date(dateStr).getTime()) / 86400000;
  if (days < 1) return 'Applied';
  if (days < 3) return 'Under review';
  return 'In review';
}

function Gate() {
  const { user, openLogin, openRegister, setView } = useApp();
  return (
    <div className="mx-auto flex max-w-md flex-col items-center px-5 py-32 text-center">
      {user?.type === 'employer' ? (
        <>
          <h1 className="text-3xl font-medium tracking-tight">
            This is the job seeker dashboard
          </h1>
          <p className="mt-3 text-muted">
            You are signed in as an employer. Switch to your employer dashboard
            to continue.
          </p>
          <button
            type="button"
            onClick={() => setView('employer')}
            className="mt-8 rounded-full bg-white px-7 py-3 text-sm font-semibold text-black transition-colors hover:bg-neutral-200"
          >
            Go to Employer Dashboard
          </button>
        </>
      ) : (
        <>
          <h1 className="text-3xl font-medium tracking-tight">
            Log in to see your dashboard
          </h1>
          <p className="mt-3 text-muted">
            Save jobs, track applications, and get recommendations matched to
            your skills.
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
              onClick={() => openRegister('seeker')}
              className="rounded-full border border-white/20 px-7 py-3 text-sm font-medium text-white transition-colors hover:border-white/40 hover:bg-white/5"
            >
              Create Account
            </button>
          </div>
        </>
      )}
    </div>
  );
}

function EmptyState({ icon: Icon, title, copy, action, actionLabel }) {
  return (
    <div className="flex flex-col items-center rounded-2xl border border-dashed border-white/10 py-20 text-center">
      <Icon className="h-8 w-8 text-subtle" aria-hidden="true" />
      <p className="mt-4 text-lg font-medium">{title}</p>
      <p className="mt-1.5 max-w-sm text-sm text-muted">{copy}</p>
      {action && (
        <button
          type="button"
          onClick={action}
          className="mt-6 rounded-full bg-white px-6 py-2.5 text-sm font-semibold text-black transition-colors hover:bg-neutral-200"
        >
          {actionLabel}
        </button>
      )}
    </div>
  );
}

export default function JobSeekerDashboard() {
  const {
    user,
    profile,
    setProfile,
    saved,
    applied,
    jobs,
    logout,
    toast,
    goToSection,
  } = useApp();

  const [tab, setTab] = useState('profile');

  const effective = useMemo(
    () => ({
      name: user?.name || '',
      email: user?.email || '',
      ...profile,
    }),
    [user, profile],
  );

  if (!user || user.type === 'employer') return <Gate />;

  const completion = completionOf(effective);

  const savedJobs = jobs.filter((job) => saved.includes(job.id));
  const appliedEntries = applied.map((entry) => ({
    ...entry,
    job: jobs.find((job) => job.id === entry.jobId),
  }));

  const recommended = useMemo(() => {
    const skills = (profile.skills || []).map((s) => s.toLowerCase());
    if (skills.length === 0) return jobs.slice(0, 6);
    const scored = jobs
      .map((job) => {
        const matched = job.skills.filter((skill) =>
          skills.some((s) => s.includes(skill.toLowerCase()) || skill.toLowerCase().includes(s)),
        );
        return { job, matched };
      })
      .filter(({ matched }) => matched.length > 0)
      .sort((a, b) => b.matched.length - a.matched.length)
      .slice(0, 6);
    return scored;
  }, [jobs, profile.skills]);

  const TABS = [
    { id: 'profile', label: 'My Profile', icon: User },
    { id: 'saved', label: 'Saved Jobs', icon: Bookmark, count: savedJobs.length },
    { id: 'applied', label: 'Applied Jobs', icon: CheckCircle2, count: appliedEntries.length },
    { id: 'applications', label: 'Applications', icon: FileText },
    { id: 'recommended', label: 'Recommended Jobs', icon: Sparkles },
  ];

  return (
    <div className="mx-auto max-w-[1280px] px-5 pb-24 pt-28 md:px-10">
      <div className="flex flex-col gap-8 lg:flex-row">
        {/* Sidebar */}
        <aside className="shrink-0 lg:w-64">
          <div className="rounded-2xl border border-white/10 bg-surface p-5">
            <div className="flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-white text-sm font-bold text-black">
                {initialsOf(effective.name || effective.email)}
              </span>
              <div className="min-w-0">
                <p className="truncate font-medium">{effective.name}</p>
                <p className="truncate text-xs text-subtle">{effective.email}</p>
              </div>
            </div>
            <div className="mt-5">
              <div className="flex items-center justify-between text-xs">
                <span className="text-muted">Profile completion</span>
                <span className="font-semibold text-white">{completion}%</span>
              </div>
              <div
                className="mt-2 h-1.5 overflow-hidden rounded-full bg-white/10"
                role="progressbar"
                aria-valuenow={completion}
                aria-valuemin={0}
                aria-valuemax={100}
                aria-label="Profile completion"
              >
                <div
                  className="h-full rounded-full bg-white transition-all duration-700"
                  style={{ width: `${completion}%` }}
                />
              </div>
            </div>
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
          {tab === 'profile' && (
            <ProfileTab
              effective={effective}
              onSave={(next) => {
                setProfile(next);
                toast('Profile saved');
              }}
            />
          )}

          {tab === 'saved' &&
            (savedJobs.length > 0 ? (
              <div className="grid gap-4 md:grid-cols-2">
                {savedJobs.map((job, i) => (
                  <JobCard key={job.id} job={job} index={i} />
                ))}
              </div>
            ) : (
              <EmptyState
                icon={Bookmark}
                title="No saved jobs yet"
                copy="Tap the bookmark icon on any job to keep it here for later."
                action={() => goToSection('jobs')}
                actionLabel="Browse Jobs"
              />
            ))}

          {tab === 'applied' &&
            (appliedEntries.length > 0 ? (
              <div className="grid gap-4 md:grid-cols-2">
                {appliedEntries.map(({ job, date }, i) =>
                  job ? (
                    <JobCard key={job.id} job={job} index={i} />
                  ) : null,
                )}
              </div>
            ) : (
              <EmptyState
                icon={CheckCircle2}
                title="No applications yet"
                copy="When you apply to a role, it will show up here with its status."
                action={() => goToSection('jobs')}
                actionLabel="Find Jobs"
              />
            ))}

          {tab === 'applications' &&
            (appliedEntries.length > 0 ? (
              <ul className="space-y-3">
                {appliedEntries.map(({ job, date }) =>
                  job ? (
                    <li
                      key={job.id}
                      className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-white/10 bg-surface p-5"
                    >
                      <div className="flex min-w-0 items-center gap-3.5">
                        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-surface-2 text-xs font-bold text-muted">
                          {job.companyShort}
                        </span>
                        <div className="min-w-0">
                          <p className="truncate font-medium">{job.title}</p>
                          <p className="truncate text-sm text-muted">
                            {job.company} · Applied{' '}
                            {new Date(date).toLocaleDateString('en-SG', {
                              day: 'numeric',
                              month: 'short',
                            })}
                          </p>
                        </div>
                      </div>
                      <span className="rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs font-medium text-white">
                        {statusFor(date)}
                      </span>
                    </li>
                  ) : null,
                )}
              </ul>
            ) : (
              <EmptyState
                icon={FileText}
                title="Nothing here yet"
                copy="Your application history and statuses will appear here."
                action={() => goToSection('jobs')}
                actionLabel="Find Jobs"
              />
            ))}

          {tab === 'recommended' &&
            (recommended.length > 0 ? (
              <div className="grid gap-4 md:grid-cols-2">
                {recommended.map(({ job, matched }, i) => (
                  <JobCard
                    key={job.id}
                    job={job}
                    index={i}
                    reason={`Matches: ${matched.slice(0, 2).join(', ')}`}
                  />
                ))}
              </div>
            ) : (
              <EmptyState
                icon={Sparkles}
                title="Add skills to get recommendations"
                copy="Complete your profile with a few skills and we will match you with roles that fit."
                action={() => setTab('profile')}
                actionLabel="Complete Profile"
              />
            ))}
        </div>
      </div>
    </div>
  );
}

function ProfileTab({ effective, onSave }) {
  const [headline, setHeadline] = useState(effective.headline || '');
  const [location, setLocation] = useState(effective.location || '');
  const [bio, setBio] = useState(effective.bio || '');
  const [education, setEducation] = useState(effective.education || '');
  const [experience, setExperience] = useState(effective.experience || '');
  const [skills, setSkills] = useState(effective.skills || []);
  const [skillInput, setSkillInput] = useState('');

  const addSkill = () => {
    const value = skillInput.trim();
    if (!value || skills.includes(value)) {
      setSkillInput('');
      return;
    }
    setSkills((list) => [...list, value]);
    setSkillInput('');
  };

  const submit = (e) => {
    e.preventDefault();
    onSave({ headline, location, bio, education, experience, skills });
  };

  const field = 'h-12 w-full rounded-xl border border-white/10 bg-surface-2 px-4 text-[15px] text-white placeholder:text-subtle transition-colors focus:border-white/40 focus:outline-none';

  return (
    <form onSubmit={submit} className="rounded-2xl border border-white/10 bg-surface p-6 md:p-8">
      <h2 className="text-xl font-medium tracking-tight">My Profile</h2>
      <p className="mt-1 text-sm text-muted">
        A complete profile gets 3× more recruiter attention.
      </p>

      <div className="mt-7 grid gap-4 sm:grid-cols-2">
        <label className="block">
          <span className="mb-1.5 block text-[13px] font-medium text-muted">Full name</span>
          <input value={effective.name} disabled className={`${field} opacity-60`} />
        </label>
        <label className="block">
          <span className="mb-1.5 block text-[13px] font-medium text-muted">Email</span>
          <input value={effective.email} disabled className={`${field} opacity-60`} />
        </label>
        <label className="block">
          <span className="mb-1.5 block text-[13px] font-medium text-muted">Headline</span>
          <input
            value={headline}
            onChange={(e) => setHeadline(e.target.value)}
            placeholder="e.g. Product Designer crafting thoughtful tools"
            className={field}
          />
        </label>
        <label className="block">
          <span className="mb-1.5 block text-[13px] font-medium text-muted">Location</span>
          <input
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            placeholder="e.g. Singapore"
            className={field}
          />
        </label>
        <label className="block sm:col-span-2">
          <span className="mb-1.5 block text-[13px] font-medium text-muted">Bio</span>
          <textarea
            value={bio}
            onChange={(e) => setBio(e.target.value)}
            rows={3}
            placeholder="A few lines about you and what you are looking for…"
            className="w-full resize-none rounded-xl border border-white/10 bg-surface-2 px-4 py-3 text-[15px] text-white placeholder:text-subtle transition-colors focus:border-white/40 focus:outline-none"
          />
        </label>
        <label className="block">
          <span className="mb-1.5 block text-[13px] font-medium text-muted">Education</span>
          <input
            value={education}
            onChange={(e) => setEducation(e.target.value)}
            placeholder="e.g. NUS, Computer Science"
            className={field}
          />
        </label>
        <label className="block">
          <span className="mb-1.5 block text-[13px] font-medium text-muted">Experience</span>
          <input
            value={experience}
            onChange={(e) => setExperience(e.target.value)}
            placeholder="e.g. 4 years in product design"
            className={field}
          />
        </label>

        <div className="sm:col-span-2">
          <span className="mb-1.5 block text-[13px] font-medium text-muted">
            Skills
          </span>
          <div className="flex gap-2">
            <input
              value={skillInput}
              onChange={(e) => setSkillInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  e.preventDefault();
                  addSkill();
                }
              }}
              placeholder="Type a skill and press Enter"
              aria-label="Add a skill"
              className={`${field} flex-1`}
            />
            <button
              type="button"
              onClick={addSkill}
              aria-label="Add skill"
              className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-white/10 text-muted transition-colors hover:border-white/30 hover:text-white"
            >
              <Plus className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
          {skills.length > 0 && (
            <ul className="mt-3 flex flex-wrap gap-2">
              {skills.map((skill) => (
                <li
                  key={skill}
                  className="flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 py-1 pl-3 pr-1.5 text-[13px] text-white"
                >
                  {skill}
                  <button
                    type="button"
                    onClick={() => setSkills((list) => list.filter((s) => s !== skill))}
                    aria-label={`Remove ${skill}`}
                    className="flex h-5 w-5 items-center justify-center rounded-full text-subtle transition-colors hover:text-white"
                  >
                    <X className="h-3 w-3" aria-hidden="true" />
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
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
