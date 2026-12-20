import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SiteChatbot from "@/components/SiteChatbot";
import { ReactNode } from "react";

const PageLayout = ({ children }: { children: ReactNode }) => (
  <div className="min-h-screen flex flex-col">
    <Header />
    <main id="main-content" tabIndex={-1} className="flex-1 outline-none">{children}</main>
    <Footer />
    <SiteChatbot />
  </div>
);

export default PageLayout;

