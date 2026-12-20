import PageLayout from "@/components/PageLayout";
import PageHero from "@/components/PageHero";
import Highlight from "@/components/motion/Highlight";
import AdsBanner from "@/components/AdsBanner";
import CountUp from "@/components/CountUp";
import { motion } from "framer-motion";
import { MapPin, Clock, Bookmark, Search, Briefcase, SlidersHorizontal, ArrowRight, SearchX, Check, X, WifiOff } from "lucide-react";
import EmptyState from "@/components/EmptyState";
import { isFresh } from "@/lib/jobData";
import CompanyLogo from "@/components/CompanyLogo";
import { useState, useMemo, useEffect } from "react";
import { useSearchParams, Link } from "react-router-dom";
import { useSavedJobs } from "@/contexts/SavedJobsContext";
import { useJobFeed, useJobCountries, PAGE_SIZE } from "@/hooks/useJobFeed";
import { popIn, stagger } from "@/lib/motion";

const jobTypes = ["All", "Full-time", "Part-time", "Contract", "Freelance", "Internship"];
const sortOptions = ["Most Recent", "Salary: High to Low", "Salary: Low to High"];
const skeletonTints = ["bg-tint", "bg-cream", "bg-tint-strong", "bg-secondary"];

/** Accepts "Part-time", "part-time", "internship" etc. from links and returns a known label. */
const parseType = (raw: string | null) =>
  jobTypes.find((t) => t.toLowerCase() === (raw ?? "").trim().toLowerCase()) ?? "All";

/** Saved-job ids use the same `sc-` prefix as the detail page and Saved Jobs page. */
const savedId = (id: string) => `sc-${id}`;

/** Sidebar option with a check that pops in when selected (as the filters do in the reference animation). */
const FilterOption = ({ label, active, onClick }: { label: string; active: boolean; onClick: () => void }) => (
  <button
    type="button"
    onClick={onClick}
    aria-pressed={active}
    className={`press flex w-full items-center gap-3 rounded-lg px-3 py-2 text-left text-sm ${
      active ? "bg-tint font-semibold text-foreground" : "text-muted-foreground hover:bg-secondary hover:text-foreground"
    }`}
  >
    <span className={`flex h-4 w-4 shrink-0 items-center justify-center rounded border transition-colors duration-200 ${active ? "border-primary bg-primary" : "border-border bg-card"}`}>
      <Check size={11} strokeWidth={3.5} className={`text-primary-foreground transition-transform duration-200 ${active ? "scale-100" : "scale-0"}`} />
    </span>
    {label}
  </button>
);

const Jobs = () => {
  // The URL is the single source of truth, so header search, hero search and
  // menu links (?q=, ?type=, ?location=, ?country=, ?page=) all drive this page.
  const [searchParams, setSearchParams] = useSearchParams();
  const searchQuery = searchParams.get("q") ?? "";
  const location = searchParams.get("location") ?? "";
  const typeFilter = parseType(searchParams.get("type"));
  const country = searchParams.get("country") ?? (location ? "All" : "Uganda");
  const page = Math.max(1, parseInt(searchParams.get("page") ?? "1", 10) || 1);
  const [draftQuery, setDraftQuery] = useState(searchQuery);
  const [sortBy, setSortBy] = useState("Most Recent");
  const [showFilters, setShowFilters] = useState(false);
  const countries = useJobCountries();
  const countryOptions = useMemo(() => ["All", ...(country !== "All" && !countries.includes(country) ? [country] : []), ...countries], [countries, country]);
  const { jobs: pageJobs, total, loading, error, retry } = useJobFeed({ country, query: searchQuery, type: typeFilter, page, location });
  const { toggleSave, isSaved } = useSavedJobs();
  const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE));

  const updateParams = (patch: Record<string, string | null>, keepPage = false) => {
    const next = new URLSearchParams(searchParams);
    Object.entries(patch).forEach(([k, v]) => (v ? next.set(k, v) : next.delete(k)));
    if (!keepPage) next.delete("page");
    setSearchParams(next);
  };
  const setType = (t: string) => updateParams({ type: t === "All" ? null : t });
  const setCountry = (c: string) => updateParams({ country: c, location: null });
  const clearFilters = () => updateParams({ q: null, type: null, location: null, country: null });

  useEffect(() => { setDraftQuery(searchQuery); }, [searchQuery]);
  useEffect(() => { window.scrollTo({ top: 0, behavior: "smooth" }); }, [page]);
  // Removable chips for whatever is currently filtering the list.
  const activeFilters = [
    searchQuery && { key: "q", label: `“${searchQuery}”` },
    location && { key: "location", label: `Near ${location}` },
    typeFilter !== "All" && { key: "type", label: typeFilter },
    searchParams.has("country") && { key: "country", label: country === "All" ? "All countries" : country },
  ].filter(Boolean) as { key: string; label: string }[];
  const placeLabel = location ? `near “${location}”` : country === "All" ? "across all countries" : `in ${country}`;

  const filtered = useMemo(() => {
    const num = (v: string) => parseInt(v.replace(/\D/g, "") || "0");
    if (sortBy === "Salary: High to Low") return [...pageJobs].sort((a, b) => num(b.salary) - num(a.salary));
    if (sortBy === "Salary: Low to High") return [...pageJobs].sort((a, b) => num(a.salary) - num(b.salary));
    return pageJobs;
  }, [pageJobs, sortBy]);

  // Changing any filter re-keys the list, so the rows re-play their staggered entrance.
  const listKey = [country, searchQuery, typeFilter, page, location, sortBy].join("|");

  return (
    <PageLayout>
      <PageHero title={<>Browse All <Highlight>Jobs</Highlight></>} subtitle="Discover opportunities across every industry.">
        <form
          role="search"
          onSubmit={(e) => { e.preventDefault(); updateParams({ q: draftQuery.trim() || null }); }}
          className="flex max-w-2xl items-center gap-2 rounded-xl border border-border bg-card p-2 shadow-[0_12px_32px_-20px_hsl(var(--foreground)/0.3)] transition-shadow focus-within:border-primary/40 focus-within:shadow-[0_16px_40px_-18px_hsl(var(--primary)/0.4)]"
        >
          <Search size={18} className="ml-2 shrink-0 text-primary" />
          <input
            type="search"
            enterKeyHint="search"
            aria-label="Search jobs"
            placeholder="Job title, company, or keyword…"
            value={draftQuery}
            onChange={(e) => { setDraftQuery(e.target.value); if (!e.target.value && searchQuery) updateParams({ q: null }); }}
            className="w-full min-w-0 bg-transparent py-2 text-sm md:text-base text-foreground placeholder:text-muted-foreground outline-none"
          />
          <button type="submit" className="press inline-flex shrink-0 items-center gap-2 rounded-lg bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground hover:bg-primary/90">
            Find Job <ArrowRight size={16} />
          </button>
        </form>

        <div className="mt-4 flex items-center gap-2 overflow-x-auto pb-1 -mx-1 px-1">
          <label className="relative inline-flex shrink-0 items-center">
            <MapPin size={14} className="pointer-events-none absolute left-3 text-primary" aria-hidden />
            <span className="sr-only">Filter by country</span>
            <select
              value={country}
              onChange={(e) => setCountry(e.target.value)}
              className="press cursor-pointer appearance-none rounded-full border border-border bg-card py-1.5 pl-8 pr-8 text-xs font-semibold text-foreground outline-none hover:border-primary/40 focus:border-primary"
            >
              {countryOptions.map((c) => <option key={c} value={c}>{c === "All" ? "All countries" : c}</option>)}
            </select>
            <span aria-hidden className="pointer-events-none absolute right-3 text-xs text-muted-foreground">▾</span>
          </label>
          {jobTypes.map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => setType(t)}
              aria-pressed={typeFilter === t}
              className={`press shrink-0 rounded-full border px-3.5 py-1.5 text-xs font-semibold ${
                typeFilter === t ? "border-primary bg-primary text-primary-foreground" : "border-border bg-card text-muted-foreground hover:border-primary/40 hover:text-foreground"
              }`}
            >
              {t}
            </button>
          ))}
          <button
            type="button"
            onClick={() => setShowFilters(!showFilters)}
            aria-expanded={showFilters}
            className="press ml-auto inline-flex shrink-0 items-center gap-2 rounded-full border border-border bg-card px-3.5 py-1.5 text-xs font-semibold text-muted-foreground hover:text-foreground lg:hidden"
          >
            <SlidersHorizontal size={14} /> Filters
          </button>
        </div>
      </PageHero>

      <section className="py-8 md:py-12">
        <div className="container mx-auto px-4 md:px-8">
          <div className="flex flex-col lg:flex-row gap-8">
            <aside className={`lg:w-64 shrink-0 space-y-5 ${showFilters ? "block" : "hidden lg:block"}`}>
              <div className="rounded-xl border border-border bg-card p-4">
                <h2 className="mb-2 px-3 font-display text-sm font-semibold text-foreground">Job Type</h2>
                <div className="space-y-0.5">
                  {jobTypes.map((t) => <FilterOption key={t} label={t} active={typeFilter === t} onClick={() => setType(t)} />)}
                </div>
              </div>

              <div className="rounded-xl border border-border bg-card p-4">
                <h2 className="mb-2 px-3 font-display text-sm font-semibold text-foreground">Country</h2>
                <div className="space-y-0.5">
                  {countryOptions.map((l) => <FilterOption key={l} label={l} active={country === l && !location} onClick={() => setCountry(l)} />)}
                </div>
              </div>

              <AdsBanner variant="sidebar" adIndex={1} />
            </aside>

            <div className="min-w-0 flex-1">
              {activeFilters.length > 0 && (
                <div className="mb-4 flex flex-wrap items-center gap-2" aria-label="Active filters">
                  {activeFilters.map((f) => (
                    <span key={f.key} className="inline-flex items-center gap-1 rounded-full bg-tint py-1 pl-3 pr-1.5 text-xs font-semibold text-foreground">
                      {f.label}
                      <button type="button" onClick={() => updateParams({ [f.key]: null })} aria-label={`Remove filter ${f.label}`} className="press rounded-full p-1 text-muted-foreground hover:bg-card hover:text-foreground">
                        <X size={12} />
                      </button>
                    </span>
                  ))}
                  <button type="button" onClick={clearFilters} className="text-xs font-semibold text-primary hover:underline">Clear all</button>
                </div>
              )}

              <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                <p className="text-sm text-muted-foreground" aria-live="polite">
                  {loading ? (
                    "Loading live jobs…"
                  ) : (
                    <>
                      <span className="font-semibold text-foreground"><CountUp value={total} duration={600} /></span> jobs {placeLabel}
                    </>
                  )}
                </p>
                <div className="flex items-center gap-2">
                  <label htmlFor="sort" className="hidden text-xs text-muted-foreground sm:inline">Sort by:</label>
                  <select
                    id="sort"
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    className="rounded-lg border border-border bg-card px-3 py-1.5 text-sm text-foreground outline-none focus:border-primary"
                  >
                    {sortOptions.map((s) => <option key={s}>{s}</option>)}
                  </select>
                </div>
              </div>

              <div role="tablist" aria-label="Filter by country" className="mb-5 -mx-1 flex gap-2 overflow-x-auto px-1 pb-1 lg:hidden">
                {countryOptions.map((c) => (
                  <button
                    key={c}
                    role="tab"
                    aria-selected={country === c}
                    type="button"
                    onClick={() => setCountry(c)}
                    className={`press shrink-0 rounded-full border px-3.5 py-1.5 text-xs font-semibold ${
                      country === c ? "border-primary bg-primary text-primary-foreground" : "border-border text-muted-foreground hover:bg-secondary hover:text-foreground"
                    }`}
                  >
                    {c}
                  </button>
                ))}
              </div>

              {loading && (
                <div className="space-y-3" aria-busy="true" aria-label="Loading jobs">
                  {Array.from({ length: 6 }).map((_, i) => (
                    <div key={i} className={`h-[112px] animate-pulse rounded-xl ${skeletonTints[i % skeletonTints.length]}`} style={{ animationDelay: `${i * 90}ms` }} />
                  ))}
                </div>
              )}

              {!loading && error && (
                <EmptyState
                  icon={WifiOff}
                  title="We couldn’t load jobs"
                  description="Check your connection and try again."
                  action={<button onClick={retry} className="press rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground hover:bg-primary/90">Try again</button>}
                />
              )}

              {!loading && !error && (
                <motion.ul key={listKey} variants={stagger(0.045)} initial="hidden" animate="show" className="space-y-3">
                  {filtered.map((job) => {
                    const saved = isSaved(savedId(job.id));
                    return (
                      <motion.li key={job.id} variants={popIn}>
                        <article className="group relative flex flex-col gap-4 rounded-xl border border-border bg-card p-4 transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/50 hover:shadow-elevated sm:flex-row sm:items-center md:p-5">
                          <CompanyLogo name={job.employer} size="md" className="transition-transform duration-300 group-hover:scale-105" />

                          <div className="min-w-0 flex-1">
                            <div className="flex flex-wrap items-center gap-2">
                              <h2 className="font-display text-base font-semibold text-foreground transition-colors group-hover:text-primary">
                                {/* Stretched link: the whole row opens the job, while Save and Apply stay separate controls. */}
                                <Link to={`/jobs/sc-${job.id}`} className="after:absolute after:inset-0 after:content-[''] focus-visible:after:rounded-xl">
                                  {job.title}
                                </Link>
                              </h2>
                              <span className="rounded-md bg-tint px-2 py-0.5 text-xs font-semibold text-primary">{job.jobType}</span>
                              {job.remote && <span className="rounded-md bg-cream px-2 py-0.5 text-xs font-semibold text-foreground/80">Remote</span>}
                              {isFresh(job.postedAt) && <span className="rounded-md bg-primary px-2 py-0.5 text-xs font-semibold text-primary-foreground">New</span>}
                            </div>
                            <p className="mt-0.5 text-sm text-muted-foreground">{job.employer}</p>
                            <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-muted-foreground">
                              <span className="flex items-center gap-1"><MapPin size={12} />{job.location}</span>
                              <span className="flex items-center gap-1"><Clock size={12} />{job.timeAgo}</span>
                              <span className="flex items-center gap-1"><Briefcase size={12} />{job.salary}</span>
                            </div>
                            <p className="mt-2 hidden text-xs leading-relaxed text-muted-foreground line-clamp-2 md:block">{job.description}</p>
                          </div>

                          <div className="relative z-10 flex shrink-0 items-center gap-2 sm:flex-col sm:items-end">
                            <div className="flex items-center gap-2">
                              <button
                                type="button"
                                onClick={() => toggleSave(savedId(job.id), job.title)}
                                aria-label={saved ? "Remove from saved jobs" : "Save job"}
                                aria-pressed={saved}
                                className={`press rounded-lg p-2 ${saved ? "bg-tint text-primary" : "text-muted-foreground hover:bg-secondary hover:text-foreground"}`}
                              >
                                <Bookmark key={String(saved)} size={17} className={saved ? "fill-primary animate-pop" : ""} />
                              </button>
                              <a
                                href={job.urlLink}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="press inline-flex items-center gap-1.5 rounded-lg bg-tint px-4 py-2 text-sm font-semibold text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground"
                              >
                                Apply Now <ArrowRight size={14} className="transition-transform duration-200 group-hover:translate-x-0.5" />
                              </a>
                            </div>
                          </div>
                        </article>
                      </motion.li>
                    );
                  })}
                </motion.ul>
              )}

              {!loading && !error && totalPages > 1 && (
                <nav aria-label="Pagination" className="mt-8 flex items-center justify-center gap-2">
                  <button disabled={page <= 1} onClick={() => updateParams({ page: page - 1 > 1 ? String(page - 1) : null }, true)} className="press rounded-lg border border-border px-4 py-2 text-sm font-semibold hover:bg-secondary disabled:opacity-40">Previous</button>
                  <span className="px-2 text-sm text-muted-foreground">Page {page} of {totalPages}</span>
                  <button disabled={page >= totalPages} onClick={() => updateParams({ page: String(page + 1) }, true)} className="press rounded-lg border border-border px-4 py-2 text-sm font-semibold hover:bg-secondary disabled:opacity-40">Next</button>
                </nav>
              )}

              {!loading && !error && filtered.length === 0 && (
                <EmptyState
                  icon={SearchX}
                  title="No jobs found"
                  description="Try adjusting your filters or search terms."
                  action={<button onClick={clearFilters} className="press rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground hover:bg-primary/90">Clear all filters</button>}
                />
              )}

              <div className="mt-6">
                <AdsBanner variant="inline" adIndex={0} />
              </div>
            </div>
          </div>
        </div>
      </section>
    </PageLayout>
  );
};

export default Jobs;
