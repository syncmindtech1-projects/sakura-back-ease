import { motion, useMotionValue, useScroll, useSpring, useTransform } from "framer-motion";
import { Search, MapPin, Briefcase, Users, BadgeCheck, LayoutGrid } from "lucide-react";
import { useMemo, useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useLiveJobs, useLiveJobStats } from "@/hooks/useLiveJobs";
import CountUp from "@/components/CountUp";
import Highlight from "@/components/motion/Highlight";
import Magnetic from "@/components/motion/Magnetic";
import { useFinePointer } from "@/hooks/useFinePointer";
import { ease, fadeUp, popIn, stagger } from "@/lib/motion";
import heroPhoto from "@/assets/hero-handshake.webp";

const popularSearches = ["Software Engineer", "Nurse", "Driver", "Accountant", "Remote", "Customer Care"];

const Hero = () => {
  const { totalJobs, countries } = useLiveJobStats();
  // Show "6+" once we cover six or more countries, so the figure stays true as coverage grows.
  const countryValue = Math.min(countries, 6);
  const countrySuffix = countries >= 6 ? "+" : "";
  const { jobs, loading } = useLiveJobs();
  const [query, setQuery] = useState("");
  const [location, setLocation] = useState("");
  const [active, setActive] = useState(0);
  const navigate = useNavigate();
  const fine = useFinePointer();
  const sectionRef = useRef<HTMLElement>(null);

  // Parallax: the illustration and blobs drift at different speeds on scroll, and follow the mouse a little.
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start start", "end start"] });
  const artScrollY = useTransform(scrollYProgress, [0, 1], [0, 60]);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const artX = useSpring(useTransform(mx, [-1, 1], [-10, 10]), { stiffness: 70, damping: 18 });
  const artY = useSpring(useTransform(my, [-1, 1], [-6, 6]), { stiffness: 70, damping: 18 });
  const onPointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (!fine || e.pointerType !== "mouse" || !sectionRef.current) return;
    const r = sectionRef.current.getBoundingClientRect();
    mx.set(((e.clientX - r.left) / r.width - 0.5) * 2);
    my.set(((e.clientY - r.top) / r.height - 0.5) * 2);
  };

  const handleSearch = (e?: React.FormEvent) => {
    e?.preventDefault();
    const params = new URLSearchParams();
    if (query.trim()) params.set("q", query.trim());
    if (location.trim()) params.set("location", location.trim());
    navigate(`/jobs?${params.toString()}`);
  };

  // Real numbers from the live feed (not hardcoded).
  const stats = useMemo(
    () => [
      { icon: Briefcase, label: "Live jobs", value: jobs.length, suffix: "+", fixed: false },
      { icon: Users, label: "Countries covered", value: countryValue, suffix: countrySuffix, fixed: true },
      { icon: LayoutGrid, label: "Industries hiring", value: new Set(jobs.map((j) => j.category)).size, suffix: "+", fixed: false },
      { icon: BadgeCheck, label: "Free for job seekers", value: 100, suffix: "%", fixed: true },
    ],
    [jobs, countryValue, countrySuffix],
  );

  return (
    <section ref={sectionRef} onPointerMove={onPointerMove} className="relative isolate overflow-hidden bg-cream">
      {/* Photo fills the right side; the left side is covered by a pale overlay so the copy stays readable */}
      <motion.div aria-hidden style={{ y: fine ? artScrollY : 0 }} className="absolute inset-x-0 -bottom-10 -top-4 lg:left-[40%]">
        {/* Wall colour of the original photo, so the cut-out looks like the full picture */}
        <div className="absolute inset-0 bg-[#F3F7F7]" />
        {/* Light orange banner behind the chair (same tone as the underline under "Africa") */}
        <div className="absolute bottom-0 left-[12%] top-[9%] w-[56%] rounded-t-[999px] bg-highlight/40" />
        {/* Orange shape behind the person (desktop only, so mobile text stays readable) */}
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute right-[4%] top-[8%] hidden h-[82%] w-[64%] fill-highlight lg:block">
          <path d="M30 10C46 -4 82 2 93 28C105 54 93 85 66 95C40 105 12 91 8 63C4 40 14 23 30 10Z" />
        </svg>
        <motion.img
          src={heroPhoto}
          alt=""
          width={3919}
          height={5878}
          fetchPriority="high"
          initial={{ scale: 1.12, opacity: 0 }}
          animate={{ scale: 1.04, opacity: 1 }}
          transition={{ duration: 1.4, ease }}
          style={{ x: fine ? artX : 0, y: fine ? artY : 0 }}
          className="relative h-full w-full select-none object-cover object-[50%_26%]"
        />
      </motion.div>
      <div aria-hidden className="absolute inset-0 bg-gradient-to-r from-cream via-cream/90 to-cream/40 lg:from-cream lg:from-[38%] lg:via-cream/85 lg:via-[48%] lg:to-transparent lg:to-[72%]" />
      <div aria-hidden className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-cream/60 to-transparent" />

      <div className="relative container mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-[55fr_45fr] gap-10 lg:gap-12 items-center pt-12 pb-10 md:pt-16 lg:pt-24 lg:pb-16">
          {/* LEFT */}
          <motion.div variants={stagger(0.09)} initial="hidden" animate="show" className="max-w-2xl">
            <motion.div variants={fadeUp} className="inline-flex items-center gap-2 rounded-full border border-border bg-card/80 px-3 py-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-primary animate-pulse" />
              <span className="text-xs font-medium uppercase tracking-wide text-foreground/70">Africa's free job platform</span>
            </motion.div>

            <motion.h1 variants={fadeUp} className="mt-5 font-display text-[43px] md:text-[57px] lg:text-[61px] font-semibold leading-[1.06] tracking-tight text-foreground">
              Discover verified jobs <Highlight><span className="text-highlight">across Africa.</span></Highlight>
            </motion.h1>

            <motion.p variants={fadeUp} className="mt-5 max-w-xl text-base md:text-lg leading-relaxed text-muted-foreground">
              JobSphere is a free index of {totalJobs.toLocaleString()}+ open roles across {countryValue}{countrySuffix} countries — Uganda, Kenya,
              Tanzania, Rwanda, South Sudan, Ethiopia and Ghana — plus remote roles worldwide. No paywalls, no noise.
            </motion.p>

            {/* Search */}
            <motion.form
              variants={fadeUp}
              onSubmit={handleSearch}
              role="search"
              className="mt-8 flex flex-col md:flex-row md:items-center rounded-[28px] md:rounded-full border border-border bg-card p-2 shadow-[0_12px_32px_-18px_hsl(var(--foreground)/0.25)] transition-shadow focus-within:shadow-[0_16px_40px_-16px_hsl(var(--primary)/0.35)] focus-within:border-primary/40"
            >
              <label className="flex flex-1 items-center gap-3 pl-5 pr-4 py-3 md:border-r border-border">
                <Search size={18} className="shrink-0 text-primary" />
                <input
                  type="text"
                  aria-label="Job title or keyword"
                  placeholder="Job title or keyword"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  className="w-full min-w-0 bg-transparent text-sm md:text-base text-foreground placeholder:text-muted-foreground outline-none"
                />
              </label>
              <label className="flex flex-1 items-center gap-3 px-5 py-3 border-t md:border-t-0 border-border">
                <MapPin size={18} className="shrink-0 text-primary" />
                <input
                  type="text"
                  aria-label="City or country"
                  placeholder="City or country"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  className="w-full min-w-0 bg-transparent text-sm md:text-base text-foreground placeholder:text-muted-foreground outline-none"
                />
              </label>
              <Magnetic className="mt-2 w-full md:mt-0 md:w-auto">
                <button
                  type="submit"
                  className="press w-full rounded-full bg-primary px-8 py-3.5 text-sm font-semibold text-primary-foreground hover:bg-primary/90 md:w-auto"
                >
                  Find Job
                </button>
              </Magnetic>
            </motion.form>

            <motion.div variants={fadeUp} className="relative mt-5">
              {/* orange glow behind the row so the frosted glass has something to blur */}
              <span aria-hidden className="pointer-events-none absolute -left-4 top-1/2 h-20 w-72 -translate-y-1/2 rounded-full bg-[#FF9500]/10 blur-2xl" />
              {/* One row: scrolls sideways on narrow screens instead of wrapping */}
              <div className="relative flex flex-wrap items-center gap-x-1.5 gap-y-2 lg:flex-nowrap">
                {popularSearches.map((s) => (
                  <Link
                    key={s}
                    to={`/jobs?q=${encodeURIComponent(s)}`}
                    className="press inline-flex shrink-0 items-center whitespace-nowrap rounded-full border border-[#FF9500]/40 bg-[#FF9500]/12 px-3.5 py-1.5 text-sm font-medium text-primary shadow-[0_6px_18px_-12px_hsl(35_100%_40%/0.25)] backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 hover:border-[#FF9500]/70 hover:bg-[#FF9500]/28"
                  >
                    {s}
                  </Link>
                ))}
              </div>
            </motion.div>
          </motion.div>

        </div>

        {/* Stat cards */}
        <motion.ul
          variants={stagger(0.08, 0.35)}
          initial="hidden"
          animate="show"
          className="relative grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4 pb-12 md:pb-16"
        >
          {stats.map((s, i) => {
            const on = active === i;
            return (
              <motion.li
                key={s.label}
                variants={popIn}
                onMouseEnter={() => setActive(i)}
                onFocus={() => setActive(i)}
                tabIndex={0}
                className={`flex items-center gap-3 md:gap-4 rounded-full border py-3 pl-3 pr-5 md:py-3.5 md:pl-3.5 md:pr-7 outline-none backdrop-blur-md transition-all duration-300 ${
                  on
                    ? "border-primary bg-primary text-primary-foreground shadow-[0_14px_30px_-14px_hsl(var(--primary)/0.6)] -translate-y-0.5"
                    : "border-white/70 bg-white/60 text-foreground shadow-[0_8px_24px_-14px_hsl(var(--foreground)/0.2)]"
                }`}
              >
                <span className={`flex h-14 w-14 md:h-16 md:w-16 shrink-0 items-center justify-center rounded-full transition-colors duration-300 ${on ? "bg-white/15" : "bg-tint"}`}>
                  <s.icon size={34} className={on ? "text-primary-foreground" : "text-highlight"} />
                </span>
                <div className="flex min-w-0 flex-col">
                  <span className="order-1 block text-xl md:text-2xl font-semibold leading-none tracking-tight">
                    {loading && !s.fixed ? <span className="inline-block h-6 w-14 animate-pulse rounded bg-muted-foreground/25" /> : <CountUp value={s.value} suffix={s.suffix} />}
                  </span>
                  <span className={`order-2 block mt-1.5 truncate text-xs md:text-sm ${on ? "text-primary-foreground/80" : "text-muted-foreground"}`}>
                    {s.label}
                  </span>
                </div>
              </motion.li>
            );
          })}
        </motion.ul>
      </div>
    </section>
  );
};

export default Hero;
