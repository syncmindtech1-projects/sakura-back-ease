import type { ReactNode } from "react";
import { motion } from "framer-motion";
import { ease } from "@/lib/motion";

/**
 * Marker-style underline that draws itself under key words in a heading
 * the first time it scrolls into view (as in the reference site's headings).
 */
const Highlight = ({ children, className = "" }: { children: ReactNode; className?: string }) => (
  <span className={`relative inline-block ${className}`}>
    <span className="relative z-10">{children}</span>
    <motion.span
      aria-hidden
      className="absolute inset-x-0 bottom-[0.04em] z-0 h-[0.3em] origin-left rounded-full bg-highlight/25"
      initial={{ scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={{ once: true, margin: "0px 0px -15% 0px" }}
      transition={{ duration: 0.75, delay: 0.3, ease }}
    />
  </span>
);

export default Highlight;
