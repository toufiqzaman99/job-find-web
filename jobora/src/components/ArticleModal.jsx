import { ArrowLeft } from 'lucide-react';
import { useApp } from '../lib/store';
import Modal from './Modal';

export default function ArticleModal() {
  const { article, closeArticle } = useApp();
  if (!article) return null;

  return (
    <Modal onClose={closeArticle} label={article.title} wide>
      <div className="p-6 md:p-10">
        <div className="flex items-center gap-3 text-xs">
          <span className="rounded-full border border-white/10 px-3 py-1 text-muted">
            {article.category}
          </span>
          <span className="text-subtle">{article.readTime}</span>
        </div>

        <h2 className="mt-6 max-w-2xl text-3xl font-medium leading-tight tracking-tight md:text-4xl">
          {article.title}
        </h2>

        <div className="mt-8 space-y-5">
          {article.body.map((paragraph, i) => (
            <p
              key={i}
              className={`text-[15px] leading-relaxed ${
                i === 0 ? 'text-white' : 'text-muted'
              }`}
            >
              {paragraph}
            </p>
          ))}
        </div>

        <button
          type="button"
          onClick={closeArticle}
          className="mt-10 inline-flex items-center gap-2 rounded-full border border-white/15 px-6 py-2.5 text-sm font-medium text-white transition-colors hover:border-white/35 hover:bg-white/5"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back to articles
        </button>
      </div>
    </Modal>
  );
}
