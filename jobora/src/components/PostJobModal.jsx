import { useState } from 'react';
import { ChevronDown, Loader2 } from 'lucide-react';
import { useApp } from '../lib/store';
import { CATEGORIES } from '../lib/data';
import { initialsOf } from '../lib/utils';
import Modal from './Modal';
import FormField from './FormField';

function Select({ label, value, onChange, options }) {
  return (
    <label className="relative block">
      <span className="mb-1.5 block text-[13px] font-medium text-muted">
        {label}
      </span>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="h-12 w-full appearance-none rounded-xl border border-white/10 bg-surface-2 px-4 pr-9 text-[15px] text-white transition-colors focus:border-white/40 focus:outline-none"
      >
        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
      <ChevronDown
        className="pointer-events-none absolute bottom-3.5 right-3 h-4 w-4 text-subtle"
        aria-hidden="true"
      />
    </label>
  );
}

export default function PostJobModal() {
  const { closePost, postJob, employerProfile } = useApp();

  const [title, setTitle] = useState('');
  const [company, setCompany] = useState(employerProfile.company);
  const [location, setLocation] = useState('Singapore');
  const [type, setType] = useState('Full-time');
  const [remote, setRemote] = useState('Hybrid');
  const [experience, setExperience] = useState('Mid');
  const [category, setCategory] = useState(CATEGORIES[0].name);
  const [salaryMin, setSalaryMin] = useState('');
  const [salaryMax, setSalaryMax] = useState('');
  const [skills, setSkills] = useState('');
  const [description, setDescription] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const submit = (e) => {
    e.preventDefault();
    if (title.trim().length < 3) {
      setError('Please enter a job title.');
      return;
    }
    if (!salaryMin || !salaryMax || Number(salaryMin) <= 0 || Number(salaryMax) < Number(salaryMin)) {
      setError('Please enter a valid monthly salary range (in K).');
      return;
    }
    if (description.trim().length < 20) {
      setError('Please write a short description (at least 20 characters).');
      return;
    }
    setError('');
    setLoading(true);
    setTimeout(() => {
      postJob({
        title: title.trim(),
        company: company.trim() || employerProfile.company,
        companyShort: initialsOf(company.trim() || employerProfile.company),
        location: location.trim() || 'Remote',
        type,
        remote,
        experience: experience === 'Entry Level' ? 'Entry' : experience,
        category,
        salaryMin: Number(salaryMin),
        salaryMax: Number(salaryMax),
        skills: skills
          .split(',')
          .map((s) => s.trim())
          .filter(Boolean)
          .slice(0, 6),
        description: description.trim(),
        featured: false,
        postedDays: 0,
      });
      closePost();
    }, 800);
  };

  return (
    <Modal onClose={closePost} label="Post a job" wide>
      <div className="p-6 md:p-10">
        <h2 className="text-2xl font-medium tracking-tight md:text-3xl">
          Post a job
        </h2>
        <p className="mt-1.5 text-sm text-muted">
          Reach 12,000+ active candidates. Your first post is free during beta.
        </p>

        <form onSubmit={submit} className="mt-7 grid gap-4 sm:grid-cols-2" noValidate>
          <div className="sm:col-span-2">
            <FormField
              label="Job title"
              value={title}
              onChange={setTitle}
              placeholder="e.g. Senior Product Designer"
            />
          </div>
          <FormField
            label="Company"
            value={company}
            onChange={setCompany}
            placeholder={employerProfile.company}
          />
          <FormField
            label="Location"
            value={location}
            onChange={setLocation}
            placeholder="e.g. Singapore or Remote"
          />
          <Select
            label="Job type"
            value={type}
            onChange={setType}
            options={['Full-time', 'Contract', 'Internship', 'Part-time']}
          />
          <Select
            label="Work style"
            value={remote}
            onChange={setRemote}
            options={['Remote', 'Hybrid', 'On-site']}
          />
          <Select
            label="Experience"
            value={experience}
            onChange={setExperience}
            options={['Entry Level', 'Mid', 'Senior']}
          />
          <Select
            label="Category"
            value={category}
            onChange={setCategory}
            options={CATEGORIES.map((c) => c.name)}
          />
          <div className="grid grid-cols-2 gap-4">
            <FormField
              label="Salary min (K)"
              type="number"
              value={salaryMin}
              onChange={setSalaryMin}
              placeholder="8"
            />
            <FormField
              label="Salary max (K)"
              type="number"
              value={salaryMax}
              onChange={setSalaryMax}
              placeholder="11"
            />
          </div>
          <FormField
            label="Skills (comma separated)"
            value={skills}
            onChange={setSkills}
            placeholder="React, Figma, SQL"
          />
          <label className="block sm:col-span-2">
            <span className="mb-1.5 block text-[13px] font-medium text-muted">
              Description
            </span>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows={4}
              placeholder="What will this person do? What makes the role great?"
              className="w-full resize-none rounded-xl border border-white/10 bg-surface-2 px-4 py-3 text-[15px] text-white placeholder:text-subtle transition-colors focus:border-white/40 focus:outline-none"
            />
          </label>
          {error && (
            <p role="alert" className="text-sm text-red-400 sm:col-span-2">
              {error}
            </p>
          )}
          <button
            type="submit"
            disabled={loading}
            className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-white text-[15px] font-semibold text-black transition-colors hover:bg-neutral-200 disabled:opacity-70 sm:col-span-2"
          >
            {loading ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                Publishing…
              </>
            ) : (
              'Publish Job'
            )}
          </button>
        </form>
      </div>
    </Modal>
  );
}
