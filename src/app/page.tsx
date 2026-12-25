import { AboutSection } from "@/components/sections/about-section";
import { CertificationsSection } from "@/components/sections/certifications-section";
import { ClientsSection } from "@/components/sections/clients-section";
import { CommitmentSection } from "@/components/sections/commitment-section";
import { ContactSection } from "@/components/sections/contact-section";
import { FacilitiesSection } from "@/components/sections/facilities-section";
import { HeroSection } from "@/components/sections/hero-section";
import { NewsSection } from "@/components/sections/news-section";
import { ProjectsSection } from "@/components/sections/projects-section";
import { ServicesSection } from "@/components/sections/services-section";
import { WhyChooseUsSection } from "@/components/sections/why-choose-us-section";
import { Footer } from "@/components/layout/footer";
import { Navbar } from "@/components/layout/navbar";
import { getVisibleNavigation } from "@/config/navigation";
import { siteConfig } from "@/config/site";
import { aboutContent } from "@/content/about";
import { certifications } from "@/content/certifications";
import { clients } from "@/content/clients";
import { commitmentContent } from "@/content/commitment";
import { contactInfo } from "@/content/contact";
import { facilities } from "@/content/facilities";
import { heroContent } from "@/content/hero";
import { newsItems } from "@/content/news";
import { projects } from "@/content/projects";
import { services } from "@/content/services";
import { strengths } from "@/content/why-choose-us";

const renderedSectionIds = new Set([
  "home",
  "about",
  "facilities",
  "services",
  "why-choose-us",
  "projects",
  "commitment",
  "clients",
  "certifications",
  "news",
  "contact",
]);

const visibleNavigation = getVisibleNavigation(renderedSectionIds);

export default function Home() {
  return (
    <>
      <Navbar companyName={siteConfig.companyName} items={visibleNavigation} />

      <main id="main-content" className="min-h-screen">
        <HeroSection
          companyName={siteConfig.companyName}
          content={heroContent}
          sectionIds={renderedSectionIds}
        />
        <AboutSection content={aboutContent} />
        <FacilitiesSection facilities={facilities} />
        <ServicesSection services={services} />
        <WhyChooseUsSection strengths={strengths} />
        <ProjectsSection projects={projects} />
        <CommitmentSection content={commitmentContent} />
        <ClientsSection clients={clients} />
        <CertificationsSection certifications={certifications} />
        <NewsSection items={newsItems} />
        <ContactSection contact={contactInfo} />
      </main>

      <Footer
        companyName={siteConfig.companyName}
        items={visibleNavigation}
        services={services}
        contact={contactInfo}
      />
    </>
  );
}
