import PageLayout from "@/components/PageLayout";
import { Helmet } from "react-helmet-async";
import { useParams, Link } from "react-router-dom";
import { useLiveJobs, buildApplyLink, isEmailApply } from "@/hooks/useLiveJobs";
import { motion } from "framer-motion";
import { MapPin, Clock, Briefcase, Bookmark, ArrowLeft, Share2, Building2, DollarSign, Tag, ExternalLink, Loader2, Check, SearchX } from "lucide-react";
import CompanyLogo from "@/components/CompanyLogo";
import RichJobDescription from "@/components/RichJobDescription";
import AdsBanner from "@/components/AdsBanner";
import { useSavedJobs } from "@/contexts/SavedJobsContext";
import { useToast } from "@/hooks/use-toast";
import ScamNotice from "@/components/ScamNotice";
import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";

interface PostedJob {
  id: string;
  title: string;
  company: string;
  location: string | null;
  salary: string | null;
  job_type: string | null;
  category: string | null;
  description: string;
  apply_url: string | null;
  contact_email: string;
  created_at: string;
}

const JobDetail = () => {
  const { id: rawId } = useParams();
  const id = rawId ?? "";
  const isPosted = id.startsWith("posted-");
  const { jobs: liveJobs, loading: jobsLoading } = useLiveJobs();
  const staticJob = liveJobs.find((j) => j.id === id);
  const { toggleSave, isSaved } = useSavedJobs();
  const { toast } = useToast();

  const [postedJob, setPostedJob] = useState<PostedJob | null>(null);
  const [loading, setLoading] = useState(isPosted);

  useEffect(() => {
    if (!isPosted) return;
    const uuid = id.replace(/^posted-/, "");
    setLoading(true);
    supabase.from("posted_jobs").select("*").eq("id", uuid).maybeSingle()
      .then(({ data }) => { setPostedJob(data as PostedJob | null); setLoading(false); });
  }, [id, isPosted]);

  // Adapt posted job to shape used by rest of the page
  const job = staticJob ?? (postedJob ? {
    id,
    title: postedJob.title,
    company: postedJob.company,
    location: postedJob.location ?? "—",
    salary: postedJob.salary ?? "Not disclosed",
    type: postedJob.job_type ?? "Full-time",
    posted: new Date(postedJob.created_at).toLocaleDateString(),
    category: postedJob.category ?? "General",
    description: postedJob.description,
    tags: [postedJob.category ?? "General"].filter(Boolean) as string[],
    applyUrl: buildApplyLink({ applyUrl: postedJob.apply_url, contactEmail: postedJob.contact_email, title: postedJob.title, company: postedJob.company }),
    remote: /remote/i.test(postedJob.location ?? ""),
    urgent: false,
    featured: true,
    requirements: [] as string[],
    benefits: [] as string[],
  } : undefined);

  const handleShare = async () => {
    const url = window.location.href;
    if (navigator.share) {
      try { await navigator.share({ title: job?.title, text: `${job?.title} at ${job?.company} — on JobSphere`, url }); } catch { /* share cancelled */ }
    } else {
      await navigator.clipboard.writeText(url);
      toast({ title: "Link copied!", description: "Job link copied to clipboard" });
    }
  };

  const handleSave = () => {
    if (!job) return;
    toggleSave(job.id);
    toast({
      title: isSaved(job.id) ? "Job removed" : "Job saved!",
      description: isSaved(job.id) ? "Removed from your saved jobs" : "Added to your saved jobs",
    });
  };

  if (loading || (!staticJob && jobsLoading)) {
    return (
      <PageLayout>
        <div className="container mx-auto px-4 py-20 text-center text-muted-foreground">
          <Loader2 className="animate-spin inline mr-2" size={18} /> Loading job…
        </div>
      </PageLayout>
    );
  }

  if (!job) {
    return (
      <PageLayout>
        <div className="container mx-auto px-4 py-20 text-center">
          <SearchX size={52} className="mx-auto mb-4 text-primary" />
          <h1 className="text-2xl font-bold text-foreground mb-2">Job Not Found</h1>
          <p className="text-muted-foreground mb-6">This job listing may have been removed or expired.</p>
          <Link to="/jobs" className="text-sm font-semibold text-primary hover:underline">← Back to all jobs</Link>
        </div>
      </PageLayout>
    );
  }

  const similarJobs = liveJobs
    .filter((j) => j.id !== job.id && j.category === job.category)
    .slice(0, 4);


  const shareUrl = `https://jobsphere.net/jobs/${job.id}`;
  const shareTitle = `${job.title} job at ${job.company} | JobSphere`;
  const plainDescription = (job.description || "")
    .replace(/[#*>_`-]/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, 155);
  const shareDescription =
    plainDescription ||
    `${job.company} is hiring a ${job.title} in ${job.location}. Apply free on JobSphere.`;
  const shareImage = "https://jobsphere.net/og-job.jpg";

  return (
    <PageLayout>
      <Helmet prioritizeSeoTags>
        <title>{shareTitle}</title>
        <meta name="description" content={shareDescription} />
        <link rel="canonical" href={shareUrl} />
        <meta property="og:site_name" content="JobSphere" />
        <meta property="og:type" content="article" />
        <meta property="og:title" content={shareTitle} />
        <meta property="og:description" content={shareDescription} />
        <meta property="og:url" content={shareUrl} />
        <meta property="og:image" content={shareImage} />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={shareTitle} />
        <meta name="twitter:description" content={shareDescription} />
        <meta name="twitter:image" content={shareImage} />
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "JobPosting",
            title: job.title,
            description: shareDescription,
            hiringOrganization: { "@type": "Organization", name: job.company },
            jobLocation: {
              "@type": "Place",
              address: { "@type": "PostalAddress", addressLocality: job.location },
            },
            employmentType: job.type,
            directApply: false,
            url: shareUrl,
          })}
        </script>
      </Helmet>
      <section className="bg-gradient-to-br from-[hsl(var(--primary)/0.05)] via-background to-[hsl(var(--accent)/0.05)] py-8 md:py-12">
        <div className="container mx-auto px-4 md:px-8">
          <Link to="/jobs" className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground mb-6 transition-colors">
            <ArrowLeft size={16} /> Back to jobs
          </Link>
          <motion.div className="flex flex-col md:flex-row md:items-start gap-6" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <CompanyLogo name={job.company} size="lg" />
            <div className="flex-1 min-w-0">
              <div className="flex flex-wrap items-center gap-2 mb-2">
                {job.remote && <span className="text-[10px] font-bold uppercase px-2 py-0.5 rounded-md bg-primary text-highlight">Remote</span>}
                {job.urgent && <span className="text-[10px] font-bold uppercase px-2 py-0.5 rounded-md bg-primary text-highlight">Urgent</span>}
                {job.featured && <span className="text-[10px] font-bold uppercase px-2 py-0.5 rounded-md gradient-primary text-primary-foreground">Featured</span>}
              </div>
              <h1 className="text-2xl md:text-4xl font-bold font-display text-foreground mb-1">{job.title}</h1>
              <p className="text-lg text-muted-foreground">{job.company}</p>
              <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground mt-4">
                <span className="flex items-center gap-1.5"><MapPin size={16} />{job.location}</span>
                <span className="flex items-center gap-1.5"><Briefcase size={16} />{job.type}</span>
                <span className="flex items-center gap-1.5"><Clock size={16} />{job.posted}</span>
                <span className="flex items-center gap-1.5"><DollarSign size={16} />{job.salary}</span>
              </div>
            </div>
            <div className="flex flex-row md:flex-col gap-3 shrink-0">
              {job.applyUrl && (
                <a href={job.applyUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 gradient-primary text-primary-foreground font-semibold text-sm px-4 py-3 rounded-xl hover:opacity-90 transition-opacity">
                  <ExternalLink size={16} /> {isEmailApply(job.applyUrl) ? "Apply by Email" : "Apply Now"}
                </a>
              )}
              <button onClick={handleSave} className={`inline-flex items-center gap-2 font-medium text-sm px-4 py-3 rounded-xl transition-colors ${isSaved(job.id) ? 'bg-primary/10 text-primary' : 'bg-secondary text-secondary-foreground hover:bg-secondary/80'}`}>
                <Bookmark size={16} className={isSaved(job.id) ? 'fill-primary' : ''} /> {isSaved(job.id) ? 'Saved' : 'Save Job'}
              </button>
              <button onClick={handleShare} className="inline-flex items-center gap-2 bg-secondary text-secondary-foreground font-medium text-sm px-4 py-3 rounded-xl hover:bg-secondary/80 transition-colors">
                <Share2 size={16} /> Share
              </button>
            </div>
          </motion.div>
          <ScamNotice className="mt-6" />
        </div>
      </section>

      <section className="py-8 md:py-12">
        <div className="container mx-auto px-4 md:px-8">
          <div className="flex flex-col lg:flex-row gap-8">
            <div className="flex-1 space-y-8">
              <motion.div className="bg-card rounded-2xl border border-border p-6" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
                <h2 className="text-lg font-semibold text-foreground mb-4">Job Description</h2>
                <RichJobDescription text={job.description} />
              </motion.div>

              {job.requirements && job.requirements.length > 0 && (
                <motion.div className="bg-card rounded-2xl border border-border p-6" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }}>
                  <h2 className="text-lg font-semibold text-foreground mb-4">Requirements</h2>
                  <ul className="space-y-2">
                    {job.requirements.map((req, i) => (
                      <li key={i} className="flex items-start gap-2 text-sm text-muted-foreground">
                        <span className="w-1.5 h-1.5 rounded-full bg-primary mt-1.5 shrink-0" />{req}
                      </li>
                    ))}
                  </ul>
                </motion.div>
              )}

              {job.benefits && job.benefits.length > 0 && (
                <motion.div className="bg-card rounded-2xl border border-border p-6" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
                  <h2 className="text-lg font-semibold text-foreground mb-4">Benefits</h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {job.benefits.map((benefit, i) => (
                      <div key={i} className="flex items-center gap-2 text-sm text-muted-foreground bg-secondary/50 px-3 py-2 rounded-lg">
                        <Check size={14} className="text-accent shrink-0 mt-1" />{benefit}
                      </div>
                    ))}
                  </div>
                </motion.div>
              )}

              <motion.div className="bg-card rounded-2xl border border-border p-6" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 }}>
                <h2 className="text-lg font-semibold text-foreground mb-4 flex items-center gap-2"><Tag size={18} /> Skills & Tags</h2>
                <div className="flex flex-wrap gap-2">
                  {job.tags.map((tag) => (
                    <span key={tag} className="text-sm px-3 py-1.5 rounded-lg bg-secondary text-secondary-foreground font-medium">{tag}</span>
                  ))}
                </div>
              </motion.div>

              <motion.div className="bg-gradient-to-r from-[hsl(var(--primary)/0.1)] to-[hsl(var(--accent)/0.1)] rounded-2xl border border-primary/20 p-8 text-center" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
                <h3 className="text-xl font-bold text-foreground mb-2">Interested in this position?</h3>
                <p className="text-sm text-muted-foreground mb-4">Apply directly on the employer's site, save it for later, or explore more roles.</p>
                <div className="flex flex-wrap items-center justify-center gap-3">
                  {job.applyUrl && (
                    <a href={job.applyUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 gradient-primary text-primary-foreground font-semibold px-6 py-3 rounded-xl hover:opacity-90 transition-opacity">
                      <ExternalLink size={16} /> {isEmailApply(job.applyUrl) ? "Apply by Email" : "Apply Now"}
                    </a>
                  )}
                  <button onClick={handleSave} className={`inline-flex items-center gap-2 font-semibold px-6 py-3 rounded-xl transition-colors ${isSaved(job.id) ? 'bg-primary/10 text-primary' : 'bg-secondary text-secondary-foreground hover:bg-secondary/80'}`}>
                    <Bookmark size={16} className={isSaved(job.id) ? 'fill-primary' : ''} /> {isSaved(job.id) ? 'Saved' : 'Save Job'}
                  </button>
                  <Link to="/jobs" className="inline-flex items-center gap-2 bg-secondary text-secondary-foreground font-semibold px-6 py-3 rounded-xl hover:bg-secondary/80 transition-colors">
                    Browse More Jobs
                  </Link>
                </div>
                <ScamNotice className="mt-5" />
              </motion.div>
            </div>

            <aside className="lg:w-72 shrink-0 space-y-6">
              <div className="bg-card rounded-2xl border border-border p-5">
                <h3 className="text-sm font-semibold text-foreground mb-3 flex items-center gap-2"><Building2 size={16} /> About {job.company}</h3>
                <div className="space-y-3 text-sm text-muted-foreground">
                  <div className="flex justify-between"><span>Industry</span><span className="font-medium text-foreground">{job.category}</span></div>
                  <div className="flex justify-between"><span>Location</span><span className="font-medium text-foreground">{job.location}</span></div>
                  <div className="flex justify-between"><span>Job Type</span><span className="font-medium text-foreground">{job.type}</span></div>
                </div>
              </div>
              <AdsBanner variant="sidebar" adIndex={2} />
              {similarJobs.length > 0 && (
                <div className="bg-card rounded-2xl border border-border p-5">
                  <h3 className="text-sm font-semibold text-foreground mb-3">Similar Jobs</h3>
                  <div className="space-y-3">
                    {similarJobs.map((sj) => (
                      <Link key={sj.id} to={`/jobs/${sj.id}`} className="block p-3 rounded-xl hover:bg-secondary transition-colors group">
                        <div className="flex items-start gap-2">
                          <CompanyLogo name={sj.company} size="sm" />
                          <div className="min-w-0">
                            <p className="text-sm font-medium text-foreground group-hover:text-primary transition-colors truncate">{sj.title}</p>
                            <p className="text-xs text-muted-foreground">{sj.company}</p>
                            <p className="text-xs font-semibold text-foreground mt-1">{sj.salary}</p>
                          </div>
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              )}
              <AdsBanner variant="sidebar" adIndex={5} />
            </aside>
          </div>
        </div>
      </section>
    </PageLayout>
  );
};

export default JobDetail;
