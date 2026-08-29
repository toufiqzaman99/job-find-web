import { useState } from 'react';
import { Send } from 'lucide-react';
import { useApp } from '../lib/store';
import Modal from './Modal';
import FormField from './FormField';

const CONTENT = {
  about: {
    title: 'About JOBORA',
    paragraphs: [
      'JOBORA is a job discovery platform built on a simple belief: the right work changes everything. We bring together opportunities from the companies building what comes next — from startups to global leaders.',
      'Our search is designed around you: filter by skill, location, salary, and working style, save what matters, and apply in seconds. No clutter, no noise — just the roles worth moving for.',
      'Whether you are a student, a fresh graduate, a seasoned professional, or a freelancer — JOBORA meets you where you are and helps you get where you want to be.',
    ],
  },
  privacy: {
    title: 'Privacy Policy',
    paragraphs: [
      'We collect only what we need: your account details, the jobs you save, and the applications you make. We never sell your personal data to third parties.',
      'Your saved jobs and profile are stored locally on your device unless you choose to sync them. Applications are shared only with the company you apply to.',
      'You can request a copy or deletion of your data at any time by contacting our support team.',
    ],
  },
  terms: {
    title: 'Terms of Service',
    paragraphs: [
      'By using JOBORA you agree to provide accurate information when creating an account and applying for roles.',
      'Job listings are provided by employers and partners; JOBORA verifies listings to the best of our ability but is not responsible for the hiring decisions of third parties.',
      'Misuse of the platform — including fraudulent applications or scraping — may result in account suspension.',
    ],
  },
  pricing: {
    title: 'Employer Pricing',
    paragraphs: [
      'JOBORA is free for job seekers — always.',
      'Employers can post their first job free during our beta. Standard job posts are $199 per 30 days with unlimited applications and candidate management.',
      'Featured placement, employer branding, and recruiter seats are available through our premium plans. Contact our team for a tailored quote.',
    ],
  },
};

export default function InfoModal() {
  const { info, closeInfo, toast } = useApp();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');

  if (!info) return null;

  if (info === 'contact') {
    const submit = (e) => {
      e.preventDefault();
      toast('Message sent — we will get back within 48 hours');
      closeInfo();
    };
    return (
      <Modal onClose={closeInfo} label="Contact us">
        <div className="p-6 md:p-8">
          <h2 className="text-2xl font-medium tracking-tight">Contact us</h2>
          <p className="mt-1.5 text-sm text-muted">
            Questions, feedback, or partnership ideas — we read everything.
          </p>
          <form onSubmit={submit} className="mt-7 flex flex-col gap-4">
            <FormField
              label="Name"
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
                Message
              </span>
              <textarea
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                rows={4}
                placeholder="How can we help?"
                className="w-full resize-none rounded-xl border border-white/10 bg-surface-2 px-4 py-3 text-[15px] text-white placeholder:text-subtle transition-colors focus:border-white/40 focus:outline-none"
              />
            </label>
            <button
              type="submit"
              className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-white text-[15px] font-semibold text-black transition-colors hover:bg-neutral-200"
            >
              <Send className="h-4 w-4" aria-hidden="true" />
              Send Message
            </button>
          </form>
        </div>
      </Modal>
    );
  }

  const content = CONTENT[info];

  return (
    <Modal onClose={closeInfo} label={content.title} wide>
      <div className="p-6 md:p-10">
        <h2 className="text-3xl font-medium tracking-tight">{content.title}</h2>
        <div className="mt-7 space-y-5">
          {content.paragraphs.map((paragraph, i) => (
            <p key={i} className="text-[15px] leading-relaxed text-muted">
              {paragraph}
            </p>
          ))}
        </div>
      </div>
    </Modal>
  );
}
