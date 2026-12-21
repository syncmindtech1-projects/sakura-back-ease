import type { LucideIcon } from "lucide-react";
import type { ReactNode } from "react";
import { motion } from "framer-motion";
import { ease } from "@/lib/motion";

interface EmptyStateProps {
  icon: LucideIcon;
  title: string;
  description?: ReactNode;
  /** Buttons or links, e.g. "Clear all filters" or "Try again". */
  action?: ReactNode;
  className?: string;
}

/** One friendly empty / error panel used across pages (no jobs, nothing saved, load failed…). */
const EmptyState = ({ icon: Icon, title, description, action, className = "" }: EmptyStateProps) => (
  <motion.div
    initial={{ opacity: 0, y: 12 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.4, ease }}
    className={`rounded-2xl border border-dashed border-border bg-tint/60 px-6 py-14 text-center ${className}`}
  >
    <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-card shadow-card">
      <Icon size={26} className="text-primary" />
    </span>
    <h2 className="mt-4 font-display text-lg font-semibold text-foreground">{title}</h2>
    {description && <p className="mx-auto mt-1.5 max-w-sm text-sm text-muted-foreground">{description}</p>}
    {action && <div className="mt-5 flex flex-wrap items-center justify-center gap-3">{action}</div>}
  </motion.div>
);

export default EmptyState;
