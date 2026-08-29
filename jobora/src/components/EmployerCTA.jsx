import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { useApp } from '../lib/store';
import { EASE } from '../lib/utils';

export default function EmployerCTA() {
  const { user, setView, openPost, openRegister, toast } = useApp();

  const handlePost = () => {
    if (user?.type === 'employer') {
      openPost();
    } else if (user) {
      toast('Switch to an employer account to post jobs', 'info');
      openRegister('employer');
    } else {
      openRegister('employer');
    }
  };

  const handleExplore = () => {
    if (user?.type === 'employer') {
      setView('employer');
    } else if (user) {
      toast('An employer account is required to view employer solutions', 'info');
    } else {
      openRegister('employer');
    }
  };

  return (
    <section
      id="employers"
      className="relative scroll-mt-20 overflow-hidden border-t border-white/5 bg-[radial-gradient(65%_55%_at_50%_0%,rgba(255,255,255,0.05),transparent)] py-28 md:py-40"
    >
      <div className="relative mx-auto max-w-[1280px] px-5 text-center md:px-10">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.9, ease: EASE }}
        >
          <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-subtle">
            For Employers
          </p>
          <h2 className="mx-auto mt-5 max-w-3xl text-4xl font-medium leading-[1.08] tracking-tight md:text-6xl">
            Your next great hire is already looking.
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-muted">
            Reach talented people actively looking for their next opportunity.
          </p>
          <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <button
              type="button"
              onClick={handlePost}
              className="group inline-flex w-full items-center justify-center gap-2 rounded-full bg-white px-8 py-3.5 text-[15px] font-semibold text-black transition-all hover:bg-neutral-200 active:scale-[.98] sm:w-auto"
            >
              Post a Job
              <ArrowRight
                className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </button>
            <button
              type="button"
              onClick={handleExplore}
              className="inline-flex w-full items-center justify-center rounded-full border border-white/20 px-8 py-3.5 text-[15px] font-medium text-white transition-colors hover:border-white/40 hover:bg-white/5 sm:w-auto"
            >
              Explore Employer Solutions
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
