"use client";

import {
  Background,
  CertificationsSection,
  ContactSection,
  EducationSection,
  ExperienceSection,
  Footer,
  HeroSection,
  Navigation,
  OverviewSection,
  ProjectsSection,
  TechStackSection,
  TestimonialsSection,
} from "@/components/portfolio";

export default function Portfolio() {
  return (
    <div className="relative min-h-screen">
      <a
        href="#about"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-[hsl(var(--accent))] focus:px-4 focus:py-2 focus:text-sm focus:text-[hsl(var(--accent-foreground))]"
      >
        Skip to content
      </a>
      <Background />
      <Navigation />
      <main>
        <HeroSection />
        <div className="container-page space-y-24 pb-16 pt-8 md:space-y-28">
          <OverviewSection />
          <ExperienceSection />
          <ProjectsSection />
          <TechStackSection />
          <EducationSection />
          <TestimonialsSection />
          <CertificationsSection />
          <ContactSection />
        </div>
      </main>
      <Footer />
    </div>
  );
}
