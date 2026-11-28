import FaqSection from "@/components/landing/FaqSection";
import ContactSection from "@/components/landing/ContactSection";
import HeroSection from "@/components/landing/HeroSection";
import JournalSection from "@/components/landing/JournalSection";
import PartnersSection from "@/components/landing/PartnersSection";
import ProjectGallerySection from "@/components/landing/ProjectGallerySection";
import ServicesSection from "@/components/landing/ServicesSection";
import TestimonialSection from "@/components/landing/TestimonialSection";
import ValuesSection from "@/components/landing/ValuesSection";

export default function Home() {
  return (
    <main className="flex-1" id="main-content">
      <HeroSection />
      <PartnersSection />
      <ServicesSection />
      <ProjectGallerySection />
      <ValuesSection />
      <TestimonialSection />
      <FaqSection />
      <JournalSection />
      <ContactSection />
    </main>
  );
}
