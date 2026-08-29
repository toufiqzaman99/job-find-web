import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { useApp } from '../lib/store';
import { EASE } from '../lib/utils';
import { ARTICLES } from '../lib/data';

export default function CareerAdvice() {
  const { openArticle } = useApp();

  return (
    <section
      id="advice"
      className="scroll-mt-20 border-t border-white/5 bg-bg py-24 md:py-32"
    >
      <div className="mx-auto max-w-[1280px] px-5 md:px-10">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.8, ease: EASE }}
        >
          <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-subtle">
            Career Advice
          </p>
          <h2 className="mt-4 text-4xl font-medium tracking-tight md:text-5xl">
            Build more than a résumé.
          </h2>
        </motion.div>

        <div className="mt-12 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {ARTICLES.map((article, i) => (
            <motion.button
              key={article.id}
              type="button"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.6, delay: (i % 3) * 0.06, ease: EASE }}
              onClick={() => openArticle(article)}
              className="group flex flex-col rounded-2xl border border-white/10 bg-surface p-7 text-left transition-all duration-300 hover:-translate-y-1 hover:border-white/25 hover:bg-surface-2"
            >
              <div className="flex items-center justify-between text-xs">
                <span className="rounded-full border border-white/10 px-3 py-1 text-muted">
                  {article.category}
                </span>
                <span className="text-subtle">{article.readTime}</span>
              </div>
              <h3 className="mt-6 text-xl font-medium leading-snug tracking-tight">
                {article.title}
              </h3>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">
                {article.excerpt}
              </p>
              <span
                className="mt-7 flex h-10 w-10 items-center justify-center rounded-full border border-white/10 transition-all duration-300 group-hover:border-white group-hover:bg-white group-hover:text-black"
                aria-hidden="true"
              >
                <ArrowUpRight className="h-4 w-4" />
              </span>
            </motion.button>
          ))}
        </div>
      </div>
    </section>
  );
}
