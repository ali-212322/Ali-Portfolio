import { AnimatePresence, motion } from 'framer-motion';

export function Preloader({ loading }: { loading: boolean }) {
  return (
    <AnimatePresence>
      {loading && (
        <motion.div
          className="fixed inset-0 z-[100] grid place-items-center bg-canvas dark:bg-primary-950"
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="flex flex-col items-center gap-5">
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.4 }}
              className="grid h-16 w-16 place-items-center rounded-2xl bg-gradient-to-br from-accent to-accent-light text-xl font-bold text-white shadow-glow"
            >
              AA
            </motion.div>
            <div className="h-1 w-40 overflow-hidden rounded-full bg-primary-200 dark:bg-white/10">
              <motion.div
                className="h-full rounded-full bg-gradient-to-r from-accent to-success"
                initial={{ width: '0%' }}
                animate={{ width: '100%' }}
                transition={{ duration: 1, ease: 'easeInOut' }}
              />
            </div>
            <p className="text-xs font-medium uppercase tracking-[0.3em] text-primary-400">
              Loading
            </p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
