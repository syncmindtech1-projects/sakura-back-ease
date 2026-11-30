// Shared per-page SEO config: used by <RouteSeo> at runtime and by the build-time prerender plugin.
export const SITE_URL = "https://www.jobsphere.net";

export interface RouteSeoEntry {
  path: string;
  title: string;
  description: string;
  heading: string;
  body: string;
}

const C = "Uganda, Kenya, Tanzania, Rwanda, South Sudan, Ethiopia and Ghana";

export const ROUTE_SEO: RouteSeoEntry[] = [
  { path: "/", title: "JobSphere — Free & Remote Jobs in East Africa", description: `Search current and remote jobs in ${C}. Apply free, post jobs free and get hired faster with JobSphere.`, heading: "Find your next job in East Africa", body: `JobSphere is a free job board listing current vacancies and remote jobs across ${C}. Browse jobs by country and category, save listings, and apply directly to employers.` },
  { path: "/jobs", title: "Latest Jobs in Uganda, Kenya & East Africa | JobSphere", description: `Browse the newest job vacancies in ${C}, updated daily. Filter by country, job type and keyword.`, heading: "Latest jobs", body: `Current vacancies from employers in ${C}, refreshed every day. Filter by country, full-time, part-time, contract, freelance and internship roles.` },
  { path: "/remote-jobs", title: "Remote Jobs for Africans | JobSphere", description: "Find remote and work-from-home jobs open to candidates in Africa, updated daily on JobSphere.", heading: "Remote jobs", body: "Remote and work-from-home roles open to candidates based in Africa, covering technology, customer support, marketing, finance and more." },
  { path: "/categories", title: "Job Categories — Browse by Industry | JobSphere", description: "Explore jobs by industry: NGO, technology, finance, healthcare, education, engineering, sales and more across East Africa.", heading: "Browse jobs by category", body: "Explore vacancies grouped by industry, including NGO and development, technology, finance and accounting, healthcare, education, engineering, and sales." },
  { path: "/career-advice", title: "Career Advice for Job Seekers in Africa | JobSphere", description: "Practical career advice on CVs, interviews, salary negotiation and growing your career in East Africa.", heading: "Career advice", body: "Practical guidance for job seekers: writing a strong CV, preparing for interviews, negotiating salary and planning your career growth." },
  { path: "/resume-builder", title: "Free Resume Builder — Create a CV Online | JobSphere", description: "Build a professional CV for free and download it as a PDF. Designed for job seekers in East Africa.", heading: "Free resume builder", body: "Create a clean, professional CV in minutes. Add your experience, education and skills, then download a print-ready PDF for free." },
  { path: "/interview-prep", title: "Interview Preparation Guide | JobSphere", description: "Prepare for job interviews with common questions, sample answers and tips for East African employers.", heading: "Interview preparation", body: "Common interview questions, sample answers and practical tips to help you prepare and perform confidently." },
  { path: "/skills-assessment", title: "Free Skills Assessment | JobSphere", description: "Test your skills and discover roles that match your strengths with JobSphere's free skills assessment.", heading: "Skills assessment", body: "Answer short questions to understand your strengths and find job categories that suit your skills." },
  { path: "/learning-paths", title: "Learning Paths to Grow Your Career | JobSphere", description: "Step-by-step learning paths for in-demand careers in technology, data, marketing and more.", heading: "Learning paths", body: "Structured learning paths for in-demand careers, with recommended skills and free resources to get started." },
  { path: "/job-alerts", title: "Job Alerts — Get New Jobs First | JobSphere", description: "Sign up for job alerts and be notified when new jobs matching your interests are posted.", heading: "Job alerts", body: "Get notified about new vacancies matching your interests so you can apply early." },
  { path: "/post-job", title: "Post a Job for Free | JobSphere", description: `Employers can post job vacancies for free and reach candidates in ${C}.`, heading: "Post a job for free", body: "Submit your vacancy and reach qualified candidates across East Africa. Every listing is reviewed by our team before it goes live." },
  { path: "/reviews", title: "Reviews from Job Seekers | JobSphere", description: "Read what job seekers and employers in Uganda and Kenya say about JobSphere.", heading: "Reviews", body: "Feedback from job seekers and employers who use JobSphere to find work and hire talent." },
  { path: "/blog", title: "JobSphere Blog — East African Job Market Insights", description: "Articles on the East African job market, hiring trends, CV tips and career growth from the JobSphere Team.", heading: "JobSphere blog", body: "Insights on hiring trends, in-demand skills, CV writing and career growth in East Africa, written by the JobSphere Team." },
  { path: "/about", title: "About JobSphere", description: "JobSphere is a free job board helping people in East Africa find current and remote jobs. Learn about our mission.", heading: "About JobSphere", body: "JobSphere helps job seekers in East Africa find current vacancies and remote work for free, and helps employers reach qualified candidates. Based in Kagoma, Kampala, Uganda." },
  { path: "/contact", title: "Contact JobSphere", description: "Contact the JobSphere team in Kampala, Uganda by email or phone for support, partnerships and job postings.", heading: "Contact us", body: "Reach the JobSphere team at syncmindtech1@gmail.com or 0757330656. Office: Kagoma, Kampala, Uganda." },
  { path: "/privacy-policy", title: "Privacy Policy | JobSphere", description: "How JobSphere collects, uses and protects your data, including cookies, Google AdSense and third-party advertising.", heading: "Privacy policy", body: "This policy explains what information JobSphere collects, how it is used, and how cookies, Google AdSense and third-party advertising partners operate on this site." },
  { path: "/terms-of-service", title: "Terms of Use | JobSphere", description: "The terms and conditions for using JobSphere, the free job board for East Africa.", heading: "Terms of use", body: "The rules and conditions that apply when you use JobSphere to search for jobs, apply to employers or post vacancies." },
  { path: "/disclaimer", title: "Disclaimer | JobSphere", description: "Important information about job listings, third-party links and the accuracy of content on JobSphere.", heading: "Disclaimer", body: "Job listings are provided for information. Always verify vacancies with the employer and never pay to apply for a job." },
];

export const findRouteSeo = (path: string) =>
  ROUTE_SEO.find((r) => r.path === (path.replace(/\/+$/, "") || "/"));
