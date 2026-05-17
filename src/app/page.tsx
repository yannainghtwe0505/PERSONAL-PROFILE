import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { SocialSidebar } from "@/components/layout/social-sidebar";
import { LoadingScreen } from "@/components/features/loading-screen";
import { CursorGlow } from "@/components/features/cursor-glow";
import { HeroSection } from "@/components/sections/hero";
import { AboutSection } from "@/components/sections/about";
import { CertificationsSection } from "@/components/sections/certifications";
import { ProjectsSection } from "@/components/sections/projects";
import { ServicesSection } from "@/components/sections/services";
import { CoursesSection } from "@/components/sections/courses";
import { TechStackSection } from "@/components/sections/tech-stack";
import { JourneySection } from "@/components/sections/journey";
import { TrustSection } from "@/components/sections/trust";
import { BlogPreviewSection } from "@/components/sections/blog-preview";
import { ContactSection } from "@/components/sections/contact";

export default function HomePage() {
  return (
    <>
      <LoadingScreen />
      <CursorGlow />
      <Navbar />
      <SocialSidebar />
      <main>
        <HeroSection />
        <AboutSection />
        <CertificationsSection />
        <ProjectsSection />
        <ServicesSection />
        <CoursesSection />
        <TechStackSection />
        <JourneySection />
        <TrustSection />
        <BlogPreviewSection />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}
