import Header from "@/components/Header";
import Hero from "@/components/Hero";
import JobCategories from "@/components/JobCategories";
import FeaturedJobs from "@/components/FeaturedJobs";
import Features from "@/components/Features";
import Audience from "@/components/Audience";
import Newsletter from "@/components/Newsletter";
import CTASection from "@/components/CTASection";
import Footer from "@/components/Footer";
import Reveal from "@/components/motion/Reveal";
import VideoShowcase from "@/components/VideoShowcase";
import SiteChatbot from "@/components/SiteChatbot";


const Index = () => {
  return (
    <div className="min-h-screen">
      <Header />
      <main id="main-content" tabIndex={-1} className="outline-none">
      <Hero />
      <VideoShowcase />
      <JobCategories />
      <FeaturedJobs />
      <Reveal><Features /></Reveal>
      <Reveal><Audience /></Reveal>
      <Newsletter />
      <Reveal><CTASection /></Reveal>
      </main>
      <Footer />
      <SiteChatbot />
    </div>
  );
};


export default Index;
