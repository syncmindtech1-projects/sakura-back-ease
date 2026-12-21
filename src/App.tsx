import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { MotionConfig, motion } from "framer-motion";
import { BrowserRouter, Route, Routes, useLocation } from "react-router-dom";
import { lazy, Suspense, type ReactNode } from "react";
import RouteTransition from "./components/RouteTransition";
import ScrollUI from "./components/ScrollUI";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { SavedJobsProvider } from "@/contexts/SavedJobsContext";
import { AuthProvider } from "@/hooks/useAuth";
import Index from "./pages/Index";
const Jobs = lazy(() => import("./pages/Jobs"));
const JobDetail = lazy(() => import("./pages/JobDetail"));
const Categories = lazy(() => import("./pages/Categories"));
const Companies = lazy(() => import("./pages/Companies"));
const RemoteJobs = lazy(() => import("./pages/RemoteJobs"));
const CareerAdvice = lazy(() => import("./pages/CareerAdvice"));
const CareerResources = lazy(() => import("./pages/CareerResources"));
const ResumeBuilder = lazy(() => import("./pages/ResumeBuilder"));
const JobAlerts = lazy(() => import("./pages/JobAlerts"));
const About = lazy(() => import("./pages/About"));
const Contact = lazy(() => import("./pages/Contact"));
const Reviews = lazy(() => import("./pages/Reviews"));
const InterviewPrep = lazy(() => import("./pages/InterviewPrep"));
const SkillsAssessment = lazy(() => import("./pages/SkillsAssessment"));
const LearningPaths = lazy(() => import("./pages/LearningPaths"));
const PostJob = lazy(() => import("./pages/PostJob"));
const SavedJobs = lazy(() => import("./pages/SavedJobs"));
const Auth = lazy(() => import("./pages/Auth"));
const Notifications = lazy(() => import("./pages/Notifications"));
const NotFound = lazy(() => import("./pages/NotFound"));
const Admin = lazy(() => import("./pages/Admin"));
const AdminLogin = lazy(() => import("./pages/AdminLogin"));
const AuthCallback = lazy(() => import("./pages/AuthCallback"));
const PrivacyPolicy = lazy(() => import("./pages/PrivacyPolicy"));
const TermsOfService = lazy(() => import("./pages/TermsOfService"));
const Disclaimer = lazy(() => import("./pages/Disclaimer"));
const Blog = lazy(() => import("./pages/Blog"));
const BlogPost = lazy(() => import("./pages/BlogPost"));
import RouteSeo from "./seo/RouteSeo";

const queryClient = new QueryClient();

/** Fades each new page in. Opacity only, so fixed elements (menu, chat button) never shift. */
const PageFade = ({ children }: { children: ReactNode }) => {
  const { pathname } = useLocation();
  return (
    <motion.div key={pathname} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.28, ease: "easeOut" }}>
      {children}
    </motion.div>
  );
};

const PageLoading = () => (
  <div role="status" className="min-h-screen flex items-center justify-center">
    <span className="h-8 w-8 animate-spin rounded-full border-2 border-primary border-t-transparent" />
    <span className="sr-only">Loading page</span>
  </div>
);

const App = () => (
  <QueryClientProvider client={queryClient}>
    <MotionConfig reducedMotion="user">
    <TooltipProvider>
      <BrowserRouter>
        <AuthProvider>
          <SavedJobsProvider>
            <Toaster />
            <Sonner />
            <RouteTransition />
            <ScrollUI />
            <RouteSeo />
            <PageFade>
            {/* Shown while a lazy page downloads; without it, navigating blanks the whole app. */}
            <Suspense fallback={<PageLoading />}>
            <Routes>
              <Route path="/" element={<Index />} />
              <Route path="/jobs" element={<Jobs />} />
              <Route path="/jobs/:id" element={<JobDetail />} />
              <Route path="/categories" element={<Categories />} />
              <Route path="/categories/:category" element={<Categories />} />
              <Route path="/companies" element={<Companies />} />
              <Route path="/remote-jobs" element={<RemoteJobs />} />
              <Route path="/career-resources" element={<CareerResources />} />
              <Route path="/career-advice" element={<CareerAdvice />} />
              <Route path="/resume-builder" element={<ResumeBuilder />} />
              <Route path="/job-alerts" element={<JobAlerts />} />
              <Route path="/about" element={<About />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/reviews" element={<Reviews />} />
              <Route path="/interview-prep" element={<InterviewPrep />} />
              <Route path="/skills-assessment" element={<SkillsAssessment />} />
              <Route path="/learning-paths" element={<LearningPaths />} />
              <Route path="/post-job" element={<PostJob />} />
              <Route path="/saved-jobs" element={<SavedJobs />} />
              <Route path="/auth" element={<Auth />} />
              <Route path="/auth/callback" element={<AuthCallback />} />
              <Route path="/privacy-policy" element={<PrivacyPolicy />} />
              <Route path="/terms-of-service" element={<TermsOfService />} />
              <Route path="/disclaimer" element={<Disclaimer />} />
              <Route path="/blog" element={<Blog />} />
              <Route path="/blog/:slug" element={<BlogPost />} />
              <Route path="/notifications" element={<Notifications />} />
              <Route path="/admin-login" element={<AdminLogin />} />
              <Route path="/admin" element={<Admin />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
            </Suspense>
            </PageFade>
          </SavedJobsProvider>
        </AuthProvider>
      </BrowserRouter>
    </TooltipProvider>
    </MotionConfig>
  </QueryClientProvider>
);

export default App;
