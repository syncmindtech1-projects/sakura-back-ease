import PageLayout from "@/components/PageLayout";
import PageHero from "@/components/PageHero";
import Highlight from "@/components/motion/Highlight";
import AdsBanner from "@/components/AdsBanner";
import { motion } from "framer-motion";
import { Globe, Shield, Zap, Heart } from "lucide-react";

const milestones = [
  { year: "2025", event: "JobSphere launched as a free job board for East Africa" },
  { year: "2026", event: "Listings cover Uganda, Kenya, Tanzania, Rwanda, South Sudan, Ethiopia, Ghana and remote roles" },
];

const About = () => (
  <PageLayout>
    <PageHero
        title={<>About <Highlight>JobSphere</Highlight></>}
        subtitle={<>We believe everyone deserves access to quality job opportunities — whether you're coding software or wiring buildings. JobSphere is the all-in-one platform that gathers current openings from public job listings across every industry.</>}
      />

    {/* Values */}
    <section className="py-12 md:py-16">
      <div className="container mx-auto px-4 md:px-8">
        <h2 className="text-2xl md:text-3xl font-bold font-display text-foreground mb-8">Our Values</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { icon: Globe, title: "Inclusive Access", desc: "Jobs for every worker — white collar, blue collar, and everything in between." },
            { icon: Zap, title: "Real-time Curation", desc: "Listings are refreshed regularly and expired jobs removed." },
            { icon: Shield, title: "Trust & Safety", desc: "Verified employers. No scams. Data privacy first." },
            { icon: Heart, title: "Community First", desc: "Built by job seekers, for job seekers. Your feedback shapes our product." },
          ].map((item, i) => (
            <motion.div key={item.title} className="bg-card rounded-2xl border border-border p-6 hover:border-highlight hover:shadow-card transition-[border-color,box-shadow]" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 + i * 0.08 }}>
              <item.icon size={28} className="text-primary mb-3" />
              <h3 className="text-lg font-semibold font-display text-foreground mb-1">{item.title}</h3>
              <p className="text-sm text-muted-foreground">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>

    {/* Timeline */}
    <section className="py-12 md:py-16">
      <div className="container mx-auto px-4 md:px-8">
        <h2 className="text-2xl md:text-3xl font-bold font-display text-foreground mb-8">Our Journey</h2>
        <div className="max-w-2xl mx-auto space-y-0">
          {milestones.map((m, i) => (
            <motion.div key={m.year} className="flex gap-4" initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.3 + i * 0.1 }}>
              <div className="flex flex-col items-center">
                <div className="w-10 h-10 rounded-full gradient-primary flex items-center justify-center text-primary-foreground text-xs font-bold shrink-0">{m.year}</div>
                {i < milestones.length - 1 && <div className="w-0.5 h-full bg-border my-1" />}
              </div>
              <div className="pb-8">
                <p className="text-sm text-foreground font-medium">{m.event}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>

    <div className="pb-8">
      <AdsBanner variant="banner" adIndex={1} />
    </div>
  </PageLayout>
);

export default About;
