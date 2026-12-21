import { useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll, useSpring } from "framer-motion";
import { ArrowUp } from "lucide-react";

/** Site-wide scroll helpers: a thin reading-progress bar along the top, and a "back to top" pill after scrolling down. */
const ScrollUI = () => {
  const { scrollY, scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 28, restDelta: 0.001 });
  const [showTop, setShowTop] = useState(false);

  useMotionValueEvent(scrollY, "change", (v) => setShowTop(v > 700));

  return (
    <>
      <motion.div aria-hidden className="pointer-events-none fixed inset-x-0 top-0 z-[70] h-[3px] origin-left bg-primary" style={{ scaleX }} />
      <AnimatePresence>
        {showTop && (
          <motion.button
            key="back-to-top"
            type="button"
            aria-label="Back to top"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            initial={{ opacity: 0, y: 16, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.9 }}
            transition={{ duration: 0.25 }}
            className="press fixed bottom-24 left-4 z-50 inline-flex items-center gap-1.5 rounded-full border border-white/70 bg-white/60 px-4 py-2.5 text-sm font-semibold text-foreground shadow-[0_10px_28px_-12px_hsl(var(--foreground)/0.35)] backdrop-blur-md hover:bg-white/90 hover:text-primary sm:bottom-5 sm:left-5"
          >
            <ArrowUp size={16} /> Top
          </motion.button>
        )}
      </AnimatePresence>
    </>
  );
};

export default ScrollUI;
