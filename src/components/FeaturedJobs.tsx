import { MapPin, Briefcase, Bookmark, ChevronRight } from "lucide-react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { useSavedJobs } from "@/contexts/SavedJobsContext";
import { useLiveJobs } from "@/hooks/useLiveJobs";
import { getCategoryIcon } from "@/lib/categoryIcons";
import { isFresh } from "@/lib/jobData";
import { inViewOnce, popIn, stagger, fadeUp } from "@/lib/motion";
import CompanyLogo from "@/components/CompanyLogo";
import Highlight from "@/components/motion/Highlight";
import Magnetic from "@/components/motion/Magnetic";
import TiltCard from "@/components/motion/TiltCard";

const COUNT = 8;
// Skeleton blocks borrow the soft tints from the reference animation.
const skeletonTints = ["bg-tint", "bg-cream", "bg-tint-strong", "bg-secondary"];

const FeaturedJobs = () => {
  const { toggleSave, isSaved } = useSavedJobs();
  const { jobs, loading } = useLiveJobs();
  const featured = jobs.slice(0, COUNT);

  return (
    <section className="py-14 md:py-20 bg-cream">
      <div className="container mx-auto px-4 md:px-8">
        <motion.header variants={stagger(0.08)} {...inViewOnce} className="mb-8 md:mb-10">
          <motion.h2 variants={fadeUp} className="font-display text-2xl md:text-[35px] font-semibold tracking-tight text-foreground">
            Featured <Highlight>Job Offers</Highlight>
          </motion.h2>
          <motion.p variants={fadeUp} className="mt-2 text-sm md:text-base text-muted-foreground">
            Fresh openings from across Africa, updated as employers post.
          </motion.p>
        </motion.header>

        {loading ? (
          <div className="grid gap-3 md:gap-4 sm:grid-cols-2 lg:grid-cols-4" aria-busy="true" aria-label="Loading featured jobs">
            {Array.from({ length: COUNT }).map((_, i) => (
              <div key={i} className={`h-[176px] animate-pulse rounded-xl ${skeletonTints[i % skeletonTints.length]}`} style={{ animationDelay: `${i * 90}ms` }} />
            ))}
          </div>
        ) : featured.length === 0 ? (
          <div className="rounded-xl border border-dashed border-border bg-card/60 py-14 text-center">
            <p className="text-sm text-muted-foreground">New openings are coming up shortly.</p>
            <Link to="/post-job" className="mt-3 inline-block text-sm font-semibold text-primary hover:underline">
              Post the first job
            </Link>
          </div>
        ) : (
          <motion.ul variants={stagger(0.06)} {...inViewOnce} className="group/grid grid gap-3 md:gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {featured.map((job) => {
              const Icon = getCategoryIcon(job.category);
              const saved = isSaved(job.id);
              return (
                <motion.li key={job.id} variants={popIn} className="transition-opacity duration-300 md:group-hover/grid:[&:not(:hover)]:opacity-60">
                  <TiltCard className="h-full rounded-xl">
                  <article className="group relative flex h-full flex-col rounded-xl border border-border/70 bg-card p-4 transition-all duration-300 hover:border-highlight hover:shadow-elevated">
                    <div className="flex items-center justify-between gap-2">
                      <span className="flex min-w-0 items-center gap-2 text-xs text-muted-foreground">
                        <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-tint text-primary">
                          <Icon size={13} />
                        </span>
                        <span className="truncate">{job.category}</span>
                        {isFresh(job.postedAt) && <span className="shrink-0 rounded-md bg-highlight px-1.5 py-0.5 text-xs font-semibold text-highlight-foreground">New</span>}
                      </span>
                      <button
                        type="button"
                        onClick={() => toggleSave(job.id, job.title)}
                        aria-label={saved ? `Remove ${job.title} from saved jobs` : `Save ${job.title}`}
                        aria-pressed={saved}
                        className={`press relative z-10 -mr-1 rounded-md p-1.5 ${saved ? "text-primary" : "text-muted-foreground hover:bg-secondary hover:text-foreground"}`}
                      >
                        <Bookmark key={String(saved)} size={16} className={saved ? "fill-primary animate-pop" : ""} />
                      </button>
                    </div>

                    <h3 className="mt-3 font-display text-[15px] font-semibold leading-snug text-foreground line-clamp-2 transition-colors group-hover:text-primary">
                      {/* The stretched link makes the whole card clickable without nesting it around the save button. */}
                      <Link to={`/jobs/${job.id}`} className="after:absolute after:inset-0 after:content-[''] focus-visible:after:rounded-xl">
                        {job.title}
                      </Link>
                    </h3>

                    <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted-foreground">
                      <span className="inline-flex min-w-0 items-center gap-1">
                        <MapPin size={12} className="shrink-0" />
                        <span className="truncate max-w-[130px]">{job.location}</span>
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <Briefcase size={12} className="shrink-0" />
                        {job.type}
                      </span>
                    </div>

                    <div className="mt-auto flex items-end justify-between gap-3 pt-4">
                      <p className="min-w-0 text-xs text-muted-foreground">
                        {job.posted}
                        <span className="block truncate font-medium text-foreground/80">by {job.company}</span>
                      </p>
                      <CompanyLogo name={job.company} size="sm" className="transition-transform duration-300 group-hover:scale-110" />
                    </div>
                  </article>
                  </TiltCard>
                </motion.li>
              );
            })}
          </motion.ul>
        )}

        <div className="mt-8 md:mt-10">
          <Magnetic>
            <Link
              to="/jobs"
              className="press group inline-flex items-center gap-1.5 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground hover:bg-primary/90"
            >
              All Job Offers
              <ChevronRight size={16} className="transition-transform duration-200 group-hover:translate-x-1" />
            </Link>
          </Magnetic>
        </div>
      </div>
    </section>
  );
};

export default FeaturedJobs;
