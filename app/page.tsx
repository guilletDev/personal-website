import { Toaster } from "sonner";
import { Navigation } from "@/components/landing/navigation";
import { HeroSection } from "@/components/landing/hero-section";
import { ServicesSection } from "@/components/landing/services-section";
import { ProjectsSection } from "@/components/landing/projects-section";
import { PlansSection } from "@/components/landing/plans-section";
import { ProcessSection } from "@/components/landing/process-section";
import { AboutSection } from "@/components/landing/about-section";
import { XoraSection } from "@/components/landing/xora-section";
import { FaqSection } from "@/components/landing/faq-section";
import { ContactSection } from "@/components/landing/contact-section";
import { FooterSection } from "@/components/landing/footer-section";
import { LanguageProvider } from "@/components/landing/i18n/language-context";

export default function Home() {
  return (
    <main className="relative min-h-screen overflow-x-hidden">
      <LanguageProvider>
      <Navigation />
      <HeroSection />
      <ServicesSection />
      <ProjectsSection />
      <PlansSection />
      <ProcessSection />
      <AboutSection />
      <XoraSection />
      <FaqSection />
      <ContactSection />
      <FooterSection />
      </LanguageProvider>
      <Toaster
        position="top-center"
        toastOptions={{
          style: {
            background: "#141416",
            color: "#f1f5f9",
            border: "1px solid rgba(255, 255, 255, 0.08)",
          },
        }}
      />
    </main>
  );
}