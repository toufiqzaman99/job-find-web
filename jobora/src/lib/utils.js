import { useEffect } from 'react';

export const EASE = [0.22, 1, 0.36, 1];

export const VIDEO_URL =
  'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260808_112712_da9d53df-6d27-4b12-bdf6-aa9dc2622bdf.mp4';

export function scrollToId(id) {
  const el = document.getElementById(id);
  if (!el) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    el.scrollIntoView();
  } else {
    el.scrollIntoView({ behavior: 'smooth' });
  }
}

export function formatSalary(job) {
  return `$${job.salaryMin}K–$${job.salaryMax}K`;
}

export function initialsOf(name = '') {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0].toUpperCase())
    .join('');
}

// Shared scroll lock (multiple overlays can be open at once).
let lockCount = 0;
export function useScrollLock(active) {
  useEffect(() => {
    if (!active) return undefined;
    lockCount += 1;
    document.body.style.overflow = 'hidden';
    return () => {
      lockCount -= 1;
      if (lockCount <= 0) {
        lockCount = 0;
        document.body.style.overflow = '';
      }
    };
  }, [active]);
}
