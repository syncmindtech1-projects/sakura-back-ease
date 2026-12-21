import { Link } from "react-router-dom";
import Reveal from "@/components/motion/Reveal";

const footerLinks = {
  "For Job Seekers": [
    { label: "Browse Jobs", href: "/jobs" },
    { label: "Remote Jobs", href: "/remote-jobs" },
    { label: "Career Advice", href: "/career-advice" },
    { label: "Resume Builder", href: "/resume-builder" },
    { label: "Job Alerts", href: "/job-alerts" },
    { label: "Saved Jobs", href: "/saved-jobs" },
  ],
  "For Employers": [
    { label: "Post a Job", href: "/post-job" },
    { label: "Create Account", href: "/auth?mode=register" },
    { label: "Contact Sales", href: "/contact" },
  ],
  Categories: [
    { label: "Technology", href: "/categories/technology" },
    { label: "Healthcare", href: "/categories/healthcare" },
    { label: "Construction", href: "/categories/construction" },
    { label: "Finance", href: "/categories/finance" },
    { label: "Manufacturing", href: "/categories/manufacturing" },
  ],
  Company: [
    { label: "Blog", href: "/blog" },
    { label: "About Us", href: "/about" },
    { label: "Contact", href: "/contact" },
    { label: "Reviews", href: "/reviews" },
    { label: "Learning Resources", href: "/learning-paths" },
  ],
};

const Footer = () => {
  return (
    <footer className="text-background" style={{ background: "linear-gradient(90deg, #071D38 0%, #102A4C 50%, #071D38 100%)" }}>
      <div>
      <div className="container mx-auto px-4 md:px-8 py-10">
        <Reveal>
        <div className="grid grid-cols-2 md:grid-cols-5 gap-6 md:gap-8">
          <div className="col-span-2 md:col-span-1">
            <Link to="/" className="flex items-center gap-2 mb-3">
              <div className="w-9 h-9 rounded-xl bg-highlight flex items-center justify-center text-highlight-foreground font-bold text-lg font-display">J</div>
              <span className="text-xl font-bold font-display text-background">Job<span className="text-highlight">Sphere</span></span>
            </Link>
            <p className="text-sm text-background/75 leading-relaxed">
              Uganda's #1 free job platform curating opportunities across East Africa — Uganda, Kenya, Tanzania, Rwanda, South Sudan, Ethiopia & Ghana. 100% free to browse.
            </p>
          </div>
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h2 className="text-sm font-semibold text-highlight mb-3 font-display">{title}</h2>
              <ul className="space-y-1.5">
                {links.map((link) => (
                  <li key={link.label}>
                    <Link to={link.href} className="inline-block text-sm text-background/75 transition-all duration-200 hover:translate-x-1 hover:text-background">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        </Reveal>

        <div className="border-t border-background/10 mt-8 pt-5 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="text-center md:text-left">
            <p className="text-sm text-background/70">© {new Date().getFullYear()} JobSphere. All rights reserved.</p>
            <p className="text-sm text-background/70 mt-1">JobSphere is not responsible for payments asked for by third-party sites. If someone claiming to represent JobSphere is requesting a payment from you, please <Link to="/contact" className="underline hover:text-background">let us know</Link>.</p>
          </div>
          <nav aria-label="Legal" className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
            <Link to="/privacy-policy" className="text-sm text-background/70 hover:text-background/70 transition-colors">Privacy Policy</Link>
            <Link to="/terms-of-service" className="text-sm text-background/70 hover:text-background/70 transition-colors">Terms of Service</Link>
            <Link to="/disclaimer" className="text-sm text-background/70 hover:text-background/70 transition-colors">Disclaimer</Link>
          </nav>
        </div>

      </div>
      </div>
    </footer>
  );
};

export default Footer;
