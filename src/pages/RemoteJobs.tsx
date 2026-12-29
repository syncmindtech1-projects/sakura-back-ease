import PageLayout from "@/components/PageLayout";
import PageHero from "@/components/PageHero";
import Highlight from "@/components/motion/Highlight";
import AdsBanner from "@/components/AdsBanner";
import { motion } from "framer-motion";
import { MapPin, Clock, Briefcase, Bookmark, Globe, Wifi, ExternalLink } from "lucide-react";
import { Link } from "react-router-dom";
import { useSavedJobs } from "@/contexts/SavedJobsContext";
import { useLiveJobs } from "@/hooks/useLiveJobs";
import CompanyLogo from "@/components/CompanyLogo";

const RemoteJobs = () => {
  const { jobs, loading } = useLiveJobs();
  const remoteJobs = jobs.filter((j) => j.remote).slice(0, 60);
  const { toggleSave, isSaved } = useSavedJobs();


  return (
    <PageLayout>
      <PageHero
        title={<>Remote <Highlight>Jobs</Highlight></>}
        subtitle={<>Work from anywhere in the <Highlight>world</Highlight></>}
      >
        <div className="flex flex-wrap gap-3">
          {[
            { icon: Wifi, label: "100% Remote", desc: "No office required" },
            { icon: Globe, label: "Global Teams", desc: "Work across time zones" },
            { icon: Briefcase, label: `${remoteJobs.length} Open Roles`, desc: "Updated hourly" },
          ].map((item) => (
            <div key={item.label} className="flex items-center gap-2 rounded-xl border border-border bg-card px-4 py-2.5">
              <item.icon size={16} className="text-primary" />
              <div>
                <span className="text-sm font-semibold text-foreground">{item.label}</span>
                <span className="ml-2 text-xs text-muted-foreground">{item.desc}</span>
              </div>
            </div>
          ))}
        </div>
      </PageHero>

      <section className="py-8 md:py-12">
        <div className="container mx-auto px-4 md:px-8">
          {loading ? (
            <div className="space-y-3">
              {Array.from({ length: 5 }).map((_, i) => <div key={i} className="h-28 rounded-2xl border border-border bg-card animate-pulse" />)}
            </div>
          ) : remoteJobs.length === 0 ? (
            <div className="text-center py-16">
              <Globe size={44} className="mx-auto mb-4 text-accent" />
              <h2 className="text-lg font-semibold text-foreground mb-2">Remote roles coming up</h2>
              <p className="text-sm text-muted-foreground">We're curating new remote listings right now.</p>
              <Link to="/jobs" className="mt-4 inline-block text-sm font-semibold text-primary hover:underline">Browse all jobs →</Link>
            </div>
          ) : (
          <div className="space-y-3">
            {remoteJobs.map((job, i) => (
              <motion.div key={job.id} className="group bg-card rounded-2xl border border-border p-5 hover:shadow-elevated hover:border-accent/20 transition-all" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: Math.min(i, 10) * 0.04 }}>
                <Link to={`/jobs/${job.id}`} className="block">
                  <div className="flex flex-col sm:flex-row items-start gap-4">
                    <CompanyLogo name={job.company} size="md" />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-xs font-bold uppercase px-2 py-0.5 rounded-md bg-primary text-highlight">Remote</span>
                        {job.featured && <span className="text-xs font-bold uppercase px-2 py-0.5 rounded-md gradient-primary text-primary-foreground">Featured</span>}
                      </div>
                      <h2 className="text-base font-semibold text-foreground group-hover:text-primary transition-colors">{job.title}</h2>
                      <p className="text-sm text-muted-foreground">{job.company}</p>
                      <p className="text-xs text-muted-foreground mt-1 line-clamp-2">{job.description}</p>
                      <div className="flex flex-wrap items-center gap-3 text-xs text-muted-foreground mt-2">
                        <span className="flex items-center gap-1"><MapPin size={12} />{job.location}</span>
                        <span className="flex items-center gap-1"><Clock size={12} />{job.posted}</span>
                        <span className="flex items-center gap-1"><Briefcase size={12} />{job.type}</span>
                      </div>
                    </div>
                    <div className="flex sm:flex-col items-center sm:items-end gap-2 shrink-0" onClick={(e) => e.preventDefault()}>
                      <span className="text-sm font-bold text-foreground">{job.salary}</span>
                      <button onClick={(e) => { e.preventDefault(); e.stopPropagation(); toggleSave(job.id); }} className={`p-2 rounded-lg transition-colors ${isSaved(job.id) ? 'bg-primary text-highlight' : 'hover:bg-secondary text-muted-foreground'}`}>
                        <Bookmark size={16} className={isSaved(job.id) ? 'fill-accent' : ''} />
                      </button>
                      <Link to={`/jobs/${job.id}`} onClick={(e) => e.stopPropagation()} className="inline-flex items-center gap-1 text-xs font-semibold border border-border px-3 py-2 rounded-lg hover:bg-secondary transition-colors">
                        Details
                      </Link>
                      <a href={job.applyUrl} target="_blank" rel="noopener noreferrer" onClick={(e) => e.stopPropagation()} className="inline-flex items-center gap-1.5 text-xs font-semibold gradient-accent text-accent-foreground px-4 py-2 rounded-lg hover:opacity-90 transition-opacity active:scale-95">
                        Apply <ExternalLink size={12} />
                      </a>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
          )}

          <div className="mt-8">
            <AdsBanner variant="banner" adIndex={2} />
          </div>
        </div>
      </section>
    </PageLayout>
  );
};

export default RemoteJobs;
