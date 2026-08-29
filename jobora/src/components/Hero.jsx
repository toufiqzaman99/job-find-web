import { useState } from 'react';
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from 'framer-motion';
import { ArrowRight, MapPin, Search } from 'lucide-react';
import { useApp } from '../lib/store';
import { EASE, VIDEO_URL } from '../lib/utils';
import Counter from './Counter';
import ScrollIndicator from './ScrollIndicator';

const QUICK_FILTERS = [
  { label: 'Remote', filter: { remote: 'Remote' } },
  { label: 'Full-time', filter: { type: 'Full-time' } },
  { label: 'Internship', filter: { type: 'Internship' } },
  { label: 'Entry Level', filter: { experience: 'Entry' } },
];

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1, delayChildren: 0.2 } },
};

const item = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.95, ease: EASE } },
};

export default function Hero() {
  const { setFilter, goToSection } = useApp();
  const reduce = useReducedMotion();
  const [keyword, setKeyword] = useState('');
  const [location, setLocation] = useState('');

  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 50, damping: 18 });
  const sy = useSpring(my, { stiffness: 50, damping: 18 });
  const contentX = useTransform(sx, (v) => v * 6);
  const contentY = useTransform(sy, (v) => v * 4);
  const videoX = useTransform(sx, (v) => v * -10);
  const videoY = useTransform(sy, (v) => v * -6);

  function onMouseMove(e) {
    if (reduce) return;
    const rect = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - rect.left) / rect.width - 0.5);
    my.set((e.clientY - rect.top) / rect.height - 0.5);
  }

  function submit(e) {
    e.preventDefault();
    setFilter('keyword', keyword);
    setFilter('location', location);
    goToSection('jobs');
  }

  function applyQuick(filter) {
    Object.entries(filter).forEach(([key, value]) => setFilter(key, value));
    goToSection('jobs');
  }

  const parallax = reduce ? undefined : { x: contentX, y: contentY };
  const videoStyle = reduce ? undefined : { x: videoX, y: videoY, scale: 1.05 };

  return (
    <section
      id="hero"
      className="hero-screen relative flex flex-col justify-end overflow-hidden"
      onMouseMove={onMouseMove}
      aria-label="Hero"
    >
      {/* Full-bleed cinematic video plane */}
      <motion.div
        className="absolute inset-0"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.4, ease: EASE }}
        style={videoStyle}
      >
        <video
          className="h-full w-full object-cover"
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          aria-hidden="true"
        >
          <source src={VIDEO_URL} type="video/mp4" />
        </video>
      </motion.div>

      {/* Readability overlays: bottom fade + side gradients */}
      <div
        className="absolute inset-0 bg-gradient-to-b from-bg/50 via-transparent to-bg"
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 bg-gradient-to-r from-bg/75 via-bg/10 to-bg/40"
        aria-hidden="true"
      />

      {/* Content — anchored to the left edge of the viewport */}
      <div className="relative w-full px-5 pb-24 pt-32 md:px-10 md:pb-28 md:pt-40">
        <motion.div variants={container} initial="hidden" animate="show" style={parallax}>
          <motion.h1
            variants={item}
            className="max-w-4xl text-[clamp(2.5rem,11vw,2.75rem)] font-medium leading-[1.05] tracking-[-0.02em] sm:text-6xl md:text-7xl xl:text-[104px] 2xl:text-[120px]"
          >
            Find the work
            <br />
            that moves you.
          </motion.h1>

          <motion.p
            variants={item}
            className="mt-6 max-w-md text-base leading-relaxed text-muted md:text-lg"
          >
            Discover opportunities that match your skills, ambition, and the
            future you want to build.
          </motion.p>

          {/* Search bar */}
          <motion.form
            variants={item}
            onSubmit={submit}
            role="search"
            aria-label="Search jobs"
            className="mt-10 flex max-w-3xl flex-col gap-2 rounded-[28px] border border-white/15 bg-white/[0.08] p-2 backdrop-blur-xl transition-colors focus-within:border-white/30 md:flex-row md:items-center md:rounded-full"
          >
            <label className="flex flex-1 items-center gap-3 px-4 py-3 md:border-r md:border-white/10 md:py-0">
              <Search className="h-5 w-5 shrink-0 text-subtle" aria-hidden="true" />
              <input
                type="search"
                value={keyword}
                onChange={(e) => setKeyword(e.target.value)}
                placeholder="Search job title, skills, or company"
                aria-label="Job title, skills, or company"
                className="w-full bg-transparent text-[15px] text-white placeholder:text-subtle focus:outline-none"
              />
            </label>
            <label className="flex flex-1 items-center gap-3 px-4 py-3 md:py-0">
              <MapPin className="h-5 w-5 shrink-0 text-subtle" aria-hidden="true" />
              <input
                type="text"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                placeholder="e.g. Singapore"
                aria-label="Location"
                className="w-full bg-transparent text-[15px] text-white placeholder:text-subtle focus:outline-none"
              />
            </label>
            <button
              type="submit"
              className="group flex h-12 shrink-0 items-center justify-center gap-2 rounded-full bg-white px-7 text-[15px] font-semibold text-black transition-all hover:bg-neutral-200 active:scale-[.98]"
            >
              Search Jobs
              <ArrowRight
                className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </button>
          </motion.form>

          {/* Quick filters + counter */}
          <motion.div variants={item} className="mt-5 flex flex-wrap items-center gap-2">
            {QUICK_FILTERS.map((qf) => (
              <button
                key={qf.label}
                type="button"
                onClick={() => applyQuick(qf.filter)}
                className="rounded-full border border-white/15 bg-white/[0.04] px-4 py-1.5 text-[13px] text-muted backdrop-blur-md transition-colors hover:border-white/35 hover:text-white"
              >
                {qf.label}
              </button>
            ))}
            <span className="ml-2 text-[13px] text-subtle">
              <Counter to={12000} suffix="+" /> opportunities waiting for you
            </span>
          </motion.div>
        </motion.div>
      </div>

      <ScrollIndicator />
    </section>
  );
}
