import type { ReactNode } from "react";
import { motion } from "framer-motion";
import { ease } from "@/lib/motion";

/** Fades and lifts its content into place the first time it scrolls into view. */
const Reveal = ({ children, delay = 0, className = "" }: { children: ReactNode; delay?: number; className?: string }) => (
  <motion.div
    className={className}
    initial={{ opacity: 0, y: 28 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "0px 0px -80px 0px" }}
    transition={{ duration: 0.6, delay, ease }}
  >
    {children}
  </motion.div>
);

export default Reveal;
