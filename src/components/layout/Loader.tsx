import { motion } from "framer-motion";

/** Brand loading animation shown on first paint / while chunks load. */
export function Loader() {
  return (
    <div className="fixed inset-0 z-[100] grid place-items-center bg-white dark:bg-brand-950">
      <div className="flex flex-col items-center gap-6">
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.4 }}
          className="relative grid h-16 w-16 place-items-center rounded-2xl bg-brand-700 font-display text-xl font-bold text-sky-200 shadow-glow"
        >
          CB
          <span className="absolute -inset-1 rounded-2xl border-2 border-brand-300/40 animate-spin-slow" />
        </motion.div>
        <div className="h-1 w-40 overflow-hidden rounded-full bg-brand-100 dark:bg-brand-800">
          <motion.div
            className="h-full w-1/2 rounded-full bg-brand-600 dark:bg-sky-300"
            animate={{ x: ["-100%", "220%"] }}
            transition={{ repeat: Infinity, duration: 1.1, ease: "easeInOut" }}
          />
        </div>
      </div>
    </div>
  );
}
