import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import PageLayout from "@/components/PageLayout";
import PageHero from "@/components/PageHero";
import Highlight from "@/components/motion/Highlight";
import TiltCard from "@/components/motion/TiltCard";
import { careerTools } from "@/lib/careerTools";
import { fadeUp, inViewOnce, stagger } from "@/lib/motion";
import { ArrowRight } from "lucide-react";

const CareerResources = () => (
  <PageLayout>
    <PageHero
      title={<>Career Resources &amp; <Highlight>Tools</Highlight></>}
      subtitle="Everything you need to land your next job: advice, a resume builder, interview practice, skills checks and learning paths."
    />
    <section className="py-10 md:py-14">
      <div className="container mx-auto px-4 md:px-8">
        <motion.div variants={stagger(0.07)} {...inViewOnce} className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {careerTools.map((tool) => (
            <motion.div key={tool.label} variants={fadeUp}>
              <TiltCard>
                <Link to={tool.href} className="group block overflow-hidden rounded-2xl border border-border bg-card shadow-card transition-shadow hover:shadow-elevated">
                  <div className="relative h-44 overflow-hidden">
                    <img src={tool.image} alt="" loading="lazy" width={640} height={512} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/45 to-transparent" />
                    {tool.tag && <span className="absolute left-3 top-3 rounded-full gradient-primary px-2.5 py-0.5 text-xs font-bold text-primary-foreground">{tool.tag}</span>}
                  </div>
                  <div className="p-5">
                    <h2 className="font-display text-lg font-semibold text-foreground group-hover:text-primary transition-colors">{tool.label}</h2>
                    <p className="mt-1 text-sm text-muted-foreground">{tool.desc}</p>
                    <span className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-primary">Open <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" /></span>
                  </div>
                </Link>
              </TiltCard>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  </PageLayout>
);

export default CareerResources;
