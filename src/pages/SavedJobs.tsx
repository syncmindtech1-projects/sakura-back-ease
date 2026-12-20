import PageLayout from "@/components/PageLayout";
import PageHero from "@/components/PageHero";
import EmptyState from "@/components/EmptyState";
import CompanyLogo from "@/components/CompanyLogo";
import { motion } from "framer-motion";
import { MapPin, Clock, Briefcase, Bookmark, Trash2, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { Job } from "@/lib/jobData";
import { useLiveJobs, scrapedToJob } from "@/hooks/useLiveJobs";
import { useSavedJobs } from "@/contexts/SavedJobsContext";
import { useEffect, useMemo, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { popIn, stagger } from "@/lib/motion";

const skeletonTints = ["bg-tint", "bg-cream", "bg-tint-strong"];

const SavedJobs = () => {
  const { savedJobs, toggleSave } = useSavedJobs();
  const { jobs: liveJobs, loading: liveLoading } = useLiveJobs();
  // Saved jobs that are not in the shared feed: employer-posted jobs, and older scraped jobs.
  const [extra, setExtra] = useState<Job[]>([]);
  const [extraLoading, setExtraLoading] = useState(false);

  const missingKey = useMemo(() => {
    if (liveLoading) return "";
    const inFeed = new Set(liveJobs.map((j) => j.id));
    return [...savedJobs].filter((id) => !inFeed.has(id)).sort().join(",");
  }, [savedJobs, liveJobs, liveLoading]);

  useEffect(() => {
    const ids = missingKey ? missingKey.split(",") : [];
    const posted = ids.filter((id) => id.startsWith("posted-")).map((id) => id.replace(/^posted-/, ""));
    const scraped = ids.filter((id) => id.startsWith("sc-")).map((id) => id.replace(/^sc-/, ""));
    if (posted.length === 0 && scraped.length === 0) { setExtra([]); return; }
    let cancelled = false;
    setExtraLoading(true);
    Promise.all([
      posted.length ? supabase.from("posted_jobs").select("*").in("id", posted) : Promise.resolve({ data: [] }),
      scraped.length ? supabase.from("scraped_jobs").select("*").in("id", scraped).not("apply_url", "is", null) : Promise.resolve({ data: [] }),
    ]).then(([p, s]) => {
      if (cancelled) return;
      const postedJobs: Job[] = (p.data ?? []).map((row) => ({
        id: `posted-${row.id}`,
        title: row.title,
        company: row.company,
        location: row.location ?? "—",
        salary: row.salary ?? "Not disclosed",
        type: (row.job_type ?? "Full-time") as Job["type"],
        posted: new Date(row.created_at).toLocaleDateString(),
        category: row.category ?? "General",
        description: row.description,
        tags: [row.category ?? "General"].filter(Boolean),
        applyUrl: row.apply_url ?? `mailto:${row.contact_email}`,
        remote: /remote/i.test(row.location ?? ""),
        featured: true,
      }));
      setExtra([...postedJobs, ...(s.data ?? []).map(scrapedToJob)]);
    }).catch(() => { if (!cancelled) setExtra([]); })
      .finally(() => { if (!cancelled) setExtraLoading(false); });
    return () => { cancelled = true; };
  }, [missingKey]);

  const saved = useMemo(() => {
    const seen = new Set<string>();
    return [...extra, ...liveJobs].filter((j) => {
      if (!savedJobs.has(j.id) || seen.has(j.id)) return false;
      seen.add(j.id);
      return true;
    });
  }, [extra, liveJobs, savedJobs]);

  const loading = (liveLoading || extraLoading) && saved.length < savedJobs.size;

  return (
    <PageLayout>
      <PageHero
        title={<><Bookmark className="mr-2 mb-1 inline text-primary" size={30} />Saved Jobs</>}
        subtitle={<>You have <span className="font-semibold text-foreground">{savedJobs.size}</span> saved job{savedJobs.size !== 1 ? "s" : ""}</>}
      />

      <section className="py-8 md:py-12">
        <div className="container mx-auto px-4 md:px-8 max-w-4xl">
          {loading ? (
            <div className="space-y-3" aria-busy="true" aria-label="Loading saved jobs">
              {Array.from({ length: Math.min(Math.max(savedJobs.size, 2), 5) }).map((_, i) => (
                <div key={i} className={`h-[104px] animate-pulse rounded-xl ${skeletonTints[i % skeletonTints.length]}`} style={{ animationDelay: `${i * 90}ms` }} />
              ))}
            </div>
          ) : saved.length > 0 ? (
            <motion.ul variants={stagger(0.05)} initial="hidden" animate="show" className="space-y-3">
              {saved.map((job) => (
                <motion.li key={job.id} variants={popIn}>
                  <article className="group relative flex flex-col gap-4 rounded-xl border border-border bg-card p-4 transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/50 hover:shadow-elevated sm:flex-row sm:items-center md:p-5">
                    <CompanyLogo name={job.company} size="md" className="transition-transform duration-300 group-hover:scale-105" />
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <h2 className="font-display text-base font-semibold text-foreground transition-colors group-hover:text-primary">
                          <Link to={`/jobs/${job.id}`} className="after:absolute after:inset-0 after:content-['']">{job.title}</Link>
                        </h2>
                        {job.remote && <span className="rounded-md bg-cream px-2 py-0.5 text-xs font-semibold text-foreground/80">Remote</span>}
                        {job.urgent && <span className="rounded-md bg-highlight px-2 py-0.5 text-xs font-semibold text-highlight-foreground">Urgent</span>}
                      </div>
                      <p className="mt-0.5 text-sm text-muted-foreground">{job.company}</p>
                      <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-muted-foreground">
                        <span className="flex items-center gap-1"><MapPin size={12} />{job.location}</span>
                        <span className="flex items-center gap-1"><Clock size={12} />{job.posted}</span>
                        <span className="flex items-center gap-1"><Briefcase size={12} />{job.type} · {job.salary}</span>
                      </div>
                    </div>
                    <div className="relative z-10 flex shrink-0 items-center gap-2">
                      <button
                        type="button"
                        onClick={() => toggleSave(job.id, job.title)}
                        aria-label={`Remove ${job.title} from saved jobs`}
                        className="press rounded-lg p-2 text-muted-foreground hover:bg-destructive/10 hover:text-destructive"
                      >
                        <Trash2 size={17} />
                      </button>
                      <Link to={`/jobs/${job.id}`} className="press inline-flex items-center gap-1.5 rounded-full bg-tint px-4 py-2 text-sm font-semibold text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                        View <ArrowRight size={14} />
                      </Link>
                    </div>
                  </article>
                </motion.li>
              ))}
            </motion.ul>
          ) : (
            <EmptyState
              icon={Bookmark}
              title="No saved jobs yet"
              description="Tap the bookmark on any job and it will wait for you here."
              action={<Link to="/jobs" className="press rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground hover:bg-primary/90">Browse jobs</Link>}
            />
          )}
        </div>
      </section>
    </PageLayout>
  );
};

export default SavedJobs;
