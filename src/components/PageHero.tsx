import type { ReactNode } from "react";
import { motion } from "framer-motion";
import { fadeUp, stagger } from "@/lib/motion";

interface PageHeroProps {
  title: ReactNode;
  subtitle?: ReactNode;
  /** Small line above the title (text, or a back link). */
  eyebrow?: ReactNode;
  /** Search box, filter chips, stat pills, calls to action… */
  children?: ReactNode;
  /** Kept for compatibility: the banner no longer shows an illustration. */
  art?: boolean;
  className?: string;
}

/**
 * The shared page banner, modelled on the homepage hero: pale surface, clean bold title,
 * muted intro, a controls row, and no illustration. Every inner page opens with this.
 */
const PageHero = ({ title, subtitle, eyebrow, children, className = "" }: PageHeroProps) => (
  <section className={`relative overflow-hidden bg-tint border-b border-border/60 ${className}`}>
    <div className={`container mx-auto px-4 md:px-8 py-10 md:py-14 grid items-center gap-8`}>
      <motion.div variants={stagger(0.08)} initial="hidden" animate="show" className="min-w-0">
        {eyebrow && (
          <motion.div variants={fadeUp} className="mb-3 text-sm font-medium text-primary">
            {eyebrow}
          </motion.div>
        )}
        <motion.h1 variants={fadeUp} className="font-display text-3xl md:text-[45px] font-semibold leading-[1.1] tracking-tight text-foreground">
          {title}
        </motion.h1>
        {subtitle && (
          <motion.p variants={fadeUp} className="mt-3 max-w-2xl text-base md:text-lg leading-relaxed text-muted-foreground">
            {subtitle}
          </motion.p>
        )}
        {children && (
          <motion.div variants={fadeUp} className="mt-6">
            {children}
          </motion.div>
        )}
      </motion.div>

    </div>
  </section>
);

export default PageHero;
