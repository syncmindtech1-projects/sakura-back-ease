import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { careerTools as tools } from "@/lib/careerTools";

interface Props { onClose: () => void; }

const MegaMenuResources = ({ onClose }: Props) => (
  <motion.div
    initial={{ opacity: 0, y: 10, scale: 0.98 }}
    animate={{ opacity: 1, y: 0, scale: 1 }}
    exit={{ opacity: 0, y: 10, scale: 0.98 }}
    transition={{ duration: 0.25, ease: [0.23, 1, 0.32, 1] }}
    className="absolute top-full left-1/2 -translate-x-1/2 pt-3 z-50 w-[700px]"
  >
    <div className="bg-card rounded-2xl shadow-elevated border border-border overflow-hidden">
      <div className="px-6 py-4 border-b border-border bg-secondary/30 flex items-center justify-between">
        <div>
          <h3 className="text-sm font-bold text-foreground">Career Resources &amp; Tools</h3>
          <p className="text-xs text-muted-foreground mt-0.5">Everything you need to land your dream job</p>
        </div>
        <Link to="/career-resources" onClick={onClose} className="text-xs font-semibold text-primary hover:underline">
          View All →
        </Link>
      </div>

      <div className="p-4 grid grid-cols-3 gap-3">

        {tools.map((tool, i) => (
          <motion.div key={tool.label} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.04 }}>
            <Link to={tool.href} onClick={onClose}
              className="group block rounded-xl border border-border overflow-hidden hover:shadow-elevated transition-all duration-250 hover:-translate-y-1">
              <div className="relative h-24 overflow-hidden">
                <img src={tool.image} alt={tool.label} loading="lazy" width={640} height={512}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                {tool.tag && (
                  <span className="absolute top-2 left-2 text-xs font-bold px-2 py-0.5 rounded-full gradient-primary text-primary-foreground">{tool.tag}</span>
                )}
              </div>
              <div className="p-2.5">
                <h4 className="text-xs font-bold text-foreground group-hover:text-primary transition-colors">{tool.label}</h4>
                <p className="text-xs text-muted-foreground mt-0.5 line-clamp-1">{tool.desc}</p>
              </div>
            </Link>
          </motion.div>
        ))}
      </div>

    </div>
  </motion.div>
);

export default MegaMenuResources;
