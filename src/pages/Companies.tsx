import PageLayout from "@/components/PageLayout";
import PageHero from "@/components/PageHero";
import Highlight from "@/components/motion/Highlight";
import AdsBanner from "@/components/AdsBanner";
import { motion } from "framer-motion";
import { topCompanies } from "@/lib/jobData";
import { ArrowRight, Search, MapPin } from "lucide-react";
import { Link } from "react-router-dom";
import { useState } from "react";

const companyDetails = [
  { ...topCompanies[0], location: "Kampala, Uganda", description: "Technology and software engineering company." },
  { ...topCompanies[1], location: "Kampala, Uganda", description: "Public hospital and medical training centre." },
  { ...topCompanies[2], location: "Kampala, Uganda", description: "Electricity distribution company." },
  { ...topCompanies[3], location: "Nairobi, Kenya", description: "Telecommunications and mobile money provider." },
  { ...topCompanies[4], location: "Kampala, Uganda", description: "Banking and financial services." },
  { ...topCompanies[5], location: "Nairobi, Kenya", description: "Logistics and express delivery." },
];

const Companies = () => {
  const [search, setSearch] = useState("");
  const filtered = companyDetails.filter((c) =>
    c.name.toLowerCase().includes(search.toLowerCase()) || c.industry.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <PageLayout>
      <PageHero
        title={<>Top <Highlight>Companies</Highlight></>}
        subtitle={<>Discover employers hiring <Highlight>now</Highlight></>}
      >
        <div className="max-w-md">
            <div className="flex items-center gap-3 px-4 py-3 rounded-xl bg-card border border-border">
              <Search size={18} className="text-muted-foreground" />
              <input aria-label="Search companies..." type="text" placeholder="Search companies..." value={search} onChange={(e) => setSearch(e.target.value)} className="bg-transparent w-full text-sm text-foreground placeholder:text-muted-foreground outline-none" />
            </div>
          </div>
      </PageHero>

      <section className="py-8 md:py-12">
        <div className="container mx-auto px-4 md:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((c, i) => (
              <motion.div key={c.name} className="group bg-card rounded-2xl border border-border p-6 hover:shadow-elevated hover:border-primary/20 transition-all" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.06 }}>
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-16 h-16 rounded-2xl bg-secondary flex items-center justify-center text-3xl">{c.logo}</div>
                  <div>
                    <h2 className="text-lg font-semibold text-foreground group-hover:text-primary transition-colors">{c.name}</h2>
                    <p className="text-sm text-muted-foreground">{c.industry}</p>
                  </div>
                </div>
                <p className="text-sm text-muted-foreground mb-4 leading-relaxed">{c.description}</p>
                <div className="flex flex-wrap gap-3 text-xs text-muted-foreground mb-4">
                  <span className="flex items-center gap-1"><MapPin size={12} />{c.location}</span>
                </div>
                <div className="flex items-center justify-between pt-4 border-t border-border">
                  <Link to={`/jobs?q=${encodeURIComponent(c.name.split(" ")[0])}`} className="text-sm font-semibold bg-highlight text-highlight-foreground rounded-lg px-3 py-1.5 hover:opacity-90 transition-opacity">Search jobs</Link>
                  <ArrowRight size={16} className="text-muted-foreground group-hover:text-primary group-hover:translate-x-1 transition-all" />
                </div>
              </motion.div>
            ))}
          </div>
          <div className="mt-8">
            <AdsBanner variant="banner" adIndex={1} />
          </div>
        </div>
      </section>
    </PageLayout>
  );
};

export default Companies;
