import { ChevronRight } from "lucide-react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { useJobCategories } from "@/hooks/useLiveJobs";
import { getCategoryIcon } from "@/lib/categoryIcons";
import { inViewOnce, popIn, stagger, fadeUp } from "@/lib/motion";
import Highlight from "@/components/motion/Highlight";
import TiltCard from "@/components/motion/TiltCard";

const JobCategories = () => {
  const { categories, loading } = useJobCategories();
  const total = categories.reduce((n, c) => n + c.count, 0);

  return (
    <section className="py-14 md:py-20 bg-background">
      <div className="container mx-auto px-4 md:px-8">
        <motion.header variants={stagger(0.08)} {...inViewOnce} className="mb-8 md:mb-10 flex items-end justify-between gap-4">
          <div>
            <motion.h2 variants={fadeUp} className="font-display text-2xl md:text-[35px] font-semibold tracking-tight text-foreground">
              Search by <Highlight>Category</Highlight>
            </motion.h2>
            <motion.p variants={fadeUp} className="mt-2 text-sm md:text-base text-muted-foreground">
              {loading ? "Browse jobs by industry" : `Browse ${total.toLocaleString()} open roles across ${categories.length} industries`}
            </motion.p>
          </div>
          <motion.div variants={fadeUp}>
            <Link to="/categories" className="group inline-flex items-center gap-1 whitespace-nowrap text-sm font-semibold text-primary">
              All Categories
              <ChevronRight size={16} className="transition-transform duration-200 group-hover:translate-x-1" />
            </Link>
          </motion.div>
        </motion.header>

        <motion.ul variants={stagger(0.05)} {...inViewOnce} className="group/grid grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 md:gap-4">
          {categories.map((cat) => {
            const Icon = getCategoryIcon(cat.name);
            return (
              <motion.li key={cat.name} variants={popIn} className="transition-opacity duration-300 md:group-hover/grid:[&:not(:hover)]:opacity-60">
                <TiltCard className="h-full rounded-2xl">
                <Link
                  to={`/categories/${cat.name.toLowerCase()}`}
                  className="group flex h-full flex-col items-center rounded-2xl bg-tint px-3 py-6 text-center transition-all duration-300 hover:bg-tint-strong hover:shadow-elevated"
                >
                  <span className="flex h-14 w-14 items-center justify-center rounded-xl bg-card shadow-card transition-all duration-300 group-hover:scale-110 group-hover:bg-highlight">
                    <Icon size={24} className="text-primary transition-colors duration-300 group-hover:text-highlight-foreground" />
                  </span>
                  <h3 className="mt-4 font-display text-sm md:text-[15px] font-semibold leading-snug text-foreground">{cat.name}</h3>
                  {loading ? (
                    <span className="mt-2 h-3 w-20 animate-pulse rounded bg-muted-foreground/20" />
                  ) : (
                    <p className="mt-1.5 text-xs text-muted-foreground num">
                      {cat.count.toLocaleString()} open {cat.count === 1 ? "position" : "positions"}
                    </p>
                  )}
                </Link>
                </TiltCard>
              </motion.li>
            );
          })}
        </motion.ul>
      </div>
    </section>
  );
};

export default JobCategories;
