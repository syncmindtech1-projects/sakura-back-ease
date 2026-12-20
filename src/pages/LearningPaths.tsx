import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { ExternalLink, Info } from "lucide-react";
import PageLayout from "@/components/PageLayout";
import PageHero from "@/components/PageHero";
import Highlight from "@/components/motion/Highlight";
import TiltCard from "@/components/motion/TiltCard";
import { fadeUp, inViewOnce, stagger } from "@/lib/motion";

type Cost = "Free" | "Free + paid certificate" | "Paid" | "Varies";
type Topic = "Technology" | "Data & Cloud" | "Marketing & Design" | "Business & Finance" | "Career & General";

interface Resource {
  name: string;
  url: string;
  topic: Topic;
  cost: Cost;
  learn: string;
}

// Links go to each provider's own site. Prices and course lists change, so check the provider before you enrol.
const resources: Resource[] = [
  { name: "freeCodeCamp", url: "https://www.freecodecamp.org", topic: "Technology", cost: "Free", learn: "Web development, JavaScript, Python and more, with hands-on projects." },
  { name: "The Odin Project", url: "https://www.theodinproject.com", topic: "Technology", cost: "Free", learn: "A full-stack web development curriculum you can follow at your own pace." },
  { name: "Harvard CS50", url: "https://cs50.harvard.edu/x/", topic: "Technology", cost: "Free + paid certificate", learn: "Introductory computer science and programming, taught by Harvard." },
  { name: "Google Career Certificates", url: "https://grow.google/certificates/", topic: "Technology", cost: "Paid", learn: "Job-focused programmes such as IT support, data analytics, UX design and project management." },
  { name: "ALX Africa", url: "https://www.alxafrica.com", topic: "Technology", cost: "Varies", learn: "Tech and professional programmes built for learners in Africa. Check the site for current fees and intakes." },
  { name: "Moringa School", url: "https://moringaschool.com", topic: "Technology", cost: "Varies", learn: "Software, data and design bootcamps based in Kenya. Check the site for current fees." },
  { name: "Microsoft Learn", url: "https://learn.microsoft.com/training/", topic: "Data & Cloud", cost: "Free", learn: "Cloud, Azure, Power BI, data and productivity skills, with self-paced modules." },
  { name: "Kaggle Learn", url: "https://www.kaggle.com/learn", topic: "Data & Cloud", cost: "Free", learn: "Short, practical lessons in Python, SQL, machine learning and data visualisation." },
  { name: "AWS Skill Builder", url: "https://skillbuilder.aws", topic: "Data & Cloud", cost: "Varies", learn: "Cloud computing training from Amazon Web Services. It has free content and a paid subscription." },
  { name: "Google Digital Garage", url: "https://learndigital.withgoogle.com/digitalgarage", topic: "Marketing & Design", cost: "Free", learn: "Digital marketing, online business and career development basics." },
  { name: "HubSpot Academy", url: "https://academy.hubspot.com", topic: "Marketing & Design", cost: "Free", learn: "Inbound marketing, content, SEO, email and sales courses with certificates." },
  { name: "Google Skillshop", url: "https://skillshop.withgoogle.com", topic: "Marketing & Design", cost: "Free", learn: "Training for Google Ads, Analytics and other Google marketing tools." },
  { name: "Canva Design School", url: "https://www.canva.com/designschool/", topic: "Marketing & Design", cost: "Free", learn: "Graphic design, branding and social media content for beginners." },
  { name: "Khan Academy", url: "https://www.khanacademy.org", topic: "Business & Finance", cost: "Free", learn: "Economics, finance, accounting basics, maths and statistics." },
  { name: "Corporate Finance Institute", url: "https://corporatefinanceinstitute.com", topic: "Business & Finance", cost: "Varies", learn: "Financial modelling, accounting and valuation. It has free courses and paid programmes." },
  { name: "OpenLearn (Open University)", url: "https://www.open.edu/openlearn/", topic: "Business & Finance", cost: "Free", learn: "Free short courses in business, management, health, education and more." },
  { name: "Coursera", url: "https://www.coursera.org", topic: "Career & General", cost: "Free + paid certificate", learn: "University and company courses in almost every field. Many can be audited free; certificates cost extra." },
  { name: "edX", url: "https://www.edx.org", topic: "Career & General", cost: "Free + paid certificate", learn: "University courses and professional programmes. Many can be audited free; certificates cost extra." },
  { name: "Alison", url: "https://alison.com", topic: "Career & General", cost: "Free + paid certificate", learn: "Free diploma and certificate courses in business, IT, health, trades and languages." },
  { name: "Udemy", url: "https://www.udemy.com", topic: "Career & General", cost: "Paid", learn: "A large marketplace of paid courses on technical, business and creative skills." },
  { name: "LinkedIn Learning", url: "https://www.linkedin.com/learning/", topic: "Career & General", cost: "Paid", learn: "Business, technology and creative video courses, on a subscription." },
];

const topics = ["All", ...Array.from(new Set(resources.map((r) => r.topic)))] as ("All" | Topic)[];
const costs = ["Any cost", "Free", "Paid"] as const;

const costStyle: Record<Cost, string> = {
  Free: "bg-primary/10 text-primary",
  "Free + paid certificate": "bg-[hsl(158_55%_42%/0.15)] text-[hsl(162_62%_22%)]",
  Paid: "bg-amber-100 text-amber-900",
  Varies: "bg-secondary text-secondary-foreground",
};

const LearningPaths = () => {
  const [topic, setTopic] = useState<"All" | Topic>("All");
  const [cost, setCost] = useState<(typeof costs)[number]>("Any cost");

  const shown = useMemo(
    () =>
      resources.filter((r) => {
        if (topic !== "All" && r.topic !== topic) return false;
        if (cost === "Free") return r.cost === "Free" || r.cost === "Free + paid certificate";
        if (cost === "Paid") return r.cost === "Paid" || r.cost === "Free + paid certificate" || r.cost === "Varies";
        return true;
      }),
    [topic, cost],
  );

  const chip = (on: boolean) =>
    `press rounded-full border px-4 py-1.5 text-sm font-medium transition-colors ${
      on ? "border-primary bg-primary text-primary-foreground" : "border-border bg-card text-foreground hover:bg-tint"
    }`;

  return (
    <PageLayout>
      <PageHero
        title={<>Learning <Highlight>Resources</Highlight></>}
        subtitle="Places to learn the skills employers ask for. Some courses are free, some are paid. Pick a topic and head to the provider."
      >
        <div className="space-y-3">
          <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by topic">
            {topics.map((t) => (
              <button key={t} onClick={() => setTopic(t)} aria-pressed={topic === t} className={chip(topic === t)}>{t}</button>
            ))}
          </div>
          <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by cost">
            {costs.map((c) => (
              <button key={c} onClick={() => setCost(c)} aria-pressed={cost === c} className={chip(cost === c)}>{c}</button>
            ))}
          </div>
        </div>
      </PageHero>

      <section className="py-10 md:py-14">
        <div className="container mx-auto px-4 md:px-8">
          <div role="note" className="mb-8 flex items-start gap-3 rounded-xl border border-border bg-tint px-4 py-3 text-sm text-foreground/80">
            <Info size={18} className="mt-0.5 shrink-0 text-primary" aria-hidden />
            <p className="leading-relaxed">
              These are third-party websites. JobSphere isn't affiliated with them and doesn't earn from your enrolment.
              Course lists and prices change, so check the provider's site before you sign up or pay.
            </p>
          </div>

          <motion.div key={`${topic}-${cost}`} variants={stagger(0.04)} {...inViewOnce} className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {shown.map((r) => (
              <motion.div key={r.name} variants={fadeUp}>
                <TiltCard>
                  <a
                    href={r.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex h-full flex-col rounded-2xl border border-border bg-card p-5 shadow-card transition-shadow hover:shadow-elevated"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <h2 className="font-display text-lg font-semibold text-foreground transition-colors group-hover:text-primary">{r.name}</h2>
                      <ExternalLink size={16} className="mt-1 shrink-0 text-muted-foreground transition-colors group-hover:text-primary" aria-hidden />
                    </div>
                    <div className="mt-2 flex flex-wrap gap-2">
                      <span className="rounded-full bg-secondary px-2.5 py-0.5 text-xs font-medium text-secondary-foreground">{r.topic}</span>
                      <span className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${costStyle[r.cost]}`}>{r.cost}</span>
                    </div>
                    <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">{r.learn}</p>
                    <span className="mt-4 text-sm font-semibold text-primary">Visit {r.name} →</span>
                  </a>
                </TiltCard>
              </motion.div>
            ))}
          </motion.div>

          {shown.length === 0 && <p className="py-12 text-center text-muted-foreground">No resources match those filters.</p>}
        </div>
      </section>
    </PageLayout>
  );
};

export default LearningPaths;
