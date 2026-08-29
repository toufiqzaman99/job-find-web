import { useApp } from '../lib/store';
import Logo from './Logo';

function LinkedInIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4" aria-hidden="true">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.225 0z" />
    </svg>
  );
}

function InstagramIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4" aria-hidden="true">
      <rect x="2.5" y="2.5" width="19" height="19" rx="5.5" stroke="currentColor" strokeWidth="2" />
      <circle cx="12" cy="12" r="4.5" stroke="currentColor" strokeWidth="2" />
      <circle cx="17.6" cy="6.4" r="1.4" fill="currentColor" />
    </svg>
  );
}

function XIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4" aria-hidden="true">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

const PLATFORM = [
  { label: 'Find Jobs', action: 'jobs' },
  { label: 'Companies', action: 'companies' },
  { label: 'Salary Guide', action: 'salary-guide' },
  { label: 'Career Advice', action: 'advice' },
];

const EMPLOYERS = [
  { label: 'Post a Job', action: 'post' },
  { label: 'Employer Solutions', action: 'solutions' },
  { label: 'Pricing', action: 'pricing' },
  { label: 'Resources', action: 'advice' },
];

const COMPANY = [
  { label: 'About', action: 'about' },
  { label: 'Contact', action: 'contact' },
  { label: 'Privacy', action: 'privacy' },
  { label: 'Terms', action: 'terms' },
];

const SOCIALS = [
  { label: 'LinkedIn', href: 'https://www.linkedin.com', Icon: LinkedInIcon },
  { label: 'Instagram', href: 'https://www.instagram.com', Icon: InstagramIcon },
  { label: 'X', href: 'https://x.com', Icon: XIcon },
];

export default function Footer() {
  const { goToSection, openInfo, openSalaryGuide, openPost, openRegister, user, setView, toast } =
    useApp();

  const handleAction = (action) => {
    switch (action) {
      case 'salary-guide':
        openSalaryGuide();
        break;
      case 'post':
        if (user?.type === 'employer') {
          openPost();
        } else if (user) {
          toast('Switch to an employer account to post jobs', 'info');
          openRegister('employer');
        } else {
          openRegister('employer');
        }
        break;
      case 'solutions':
        if (user?.type === 'employer') {
          setView('employer');
        } else if (user) {
          toast('An employer account is required to view employer solutions', 'info');
        } else {
          openRegister('employer');
        }
        break;
      case 'pricing':
      case 'about':
      case 'privacy':
      case 'terms':
      case 'contact':
        openInfo(action);
        break;
      default:
        goToSection(action);
    }
  };

  const renderColumn = (title, links) => (
    <div>
      <h3 className="text-[11px] font-semibold uppercase tracking-[0.24em] text-subtle">
        {title}
      </h3>
      <ul className="mt-5 space-y-3">
        {links.map((link) => (
          <li key={link.label}>
            <button
              type="button"
              onClick={() => handleAction(link.action)}
              className="text-[15px] text-muted transition-colors hover:text-white"
            >
              {link.label}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );

  return (
    <footer className="border-t border-white/10 bg-[#070707]">
      <div className="mx-auto max-w-[1280px] px-5 py-16 md:px-10 md:py-20">
        <div className="flex flex-col gap-12 lg:flex-row lg:justify-between">
          <div className="max-w-xs">
            <button
              type="button"
              onClick={() => goToSection('hero')}
              className="flex items-center gap-2.5"
              aria-label="JOBORA — back to top"
            >
              <Logo className="h-8 w-8 text-white" />
              <span className="text-lg font-bold tracking-tight">JOBORA</span>
            </button>
            <p className="mt-4 text-[15px] leading-relaxed text-muted">
              Find the work that moves you.
            </p>
            <div className="mt-6 flex gap-3">
              {SOCIALS.map(({ label, href, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={label}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-muted transition-colors hover:border-white/30 hover:text-white"
                >
                  <Icon className="h-4 w-4" aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-10 sm:grid-cols-3 lg:gap-20">
            {renderColumn('Platform', PLATFORM)}
            {renderColumn('For Employers', EMPLOYERS)}
            {renderColumn('Company', COMPANY)}
          </div>
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-8 text-sm text-subtle md:flex-row md:items-center">
          <p>© 2026 JOBORA. All rights reserved.</p>
          <p>Built for people who want more.</p>
        </div>
      </div>
    </footer>
  );
}
