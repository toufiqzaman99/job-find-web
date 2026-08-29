import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, Info, XCircle } from 'lucide-react';
import { useApp } from '../lib/store';
import { EASE } from '../lib/utils';

const ICONS = {
  success: CheckCircle2,
  info: Info,
  error: XCircle,
};

export default function Toast() {
  const { toasts } = useApp();

  return (
    <div
      aria-live="polite"
      className="pointer-events-none fixed bottom-5 right-5 z-[100] flex w-[calc(100vw-2.5rem)] max-w-sm flex-col gap-2"
    >
      <AnimatePresence>
        {toasts.map((t) => {
          const Icon = ICONS[t.type] || CheckCircle2;
          return (
            <motion.div
              key={t.id}
              layout
              initial={{ opacity: 0, y: 16, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 8, scale: 0.97 }}
              transition={{ duration: 0.35, ease: EASE }}
              className="pointer-events-auto flex items-center gap-3 rounded-xl border border-white/10 bg-[#141414] px-4 py-3 shadow-2xl shadow-black/50"
            >
              <Icon className="h-5 w-5 shrink-0 text-white" aria-hidden="true" />
              <p className="text-sm text-ink">{t.message}</p>
            </motion.div>
          );
        })}
      </AnimatePresence>
    </div>
  );
}
