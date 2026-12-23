import { motion, AnimatePresence } from 'framer-motion';

export function LoadingScreen({ visible }: { visible: boolean }) {
  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.4 } }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#080B14]"
        >
          <motion.div
            initial={{ scale: 0.85, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.35 }}
            className="relative flex h-20 w-20 items-center justify-center rounded-2xl gradient-border"
          >
            <div className="gradient-border-inner flex h-full w-full items-center justify-center">
              <span className="font-display text-2xl font-bold gradient-text">AN</span>
            </div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 }}
            className="mt-5 flex items-center gap-2 text-sm text-slate-400"
          >
            <span className="h-2 w-2 rounded-full bg-cyan-400 animate-pulse" />
            Loading portfolio...
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
