import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';

export default function ScrollIndicator() {
  const { scrollY } = useScroll();
  const opacity = useTransform(scrollY, [0, 140], [1, 0]);
  const reduce = useReducedMotion();

  return (
    <motion.div
      style={reduce ? undefined : { opacity }}
      aria-hidden="true"
      className="pointer-events-none absolute bottom-7 left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-3 md:flex"
    >
      <span className="text-[10px] font-medium tracking-[0.32em] text-white/60">
        SCROLL TO EXPLORE
      </span>
      <span className="relative block h-12 w-px overflow-hidden bg-white/15">
        {!reduce && (
          <motion.span
            className="absolute left-0 top-0 h-5 w-px bg-white"
            animate={{ y: [-20, 48] }}
            transition={{ repeat: Infinity, duration: 1.9, ease: 'easeInOut' }}
          />
        )}
      </span>
    </motion.div>
  );
}
