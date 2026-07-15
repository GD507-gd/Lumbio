import { HeroSection } from "@/components/sections/hero";
import { ScrollingHeadline } from "@/components/sections/scrolling-headline";
import {
  StatsSection,
  FeaturesGrid,
  ProjectsGrid,
  TestimonialsSection,
  LogoMarquee,
  CTASection,
} from "@/components/sections/shared";
import { TimelineSection } from "@/components/sections/timeline";
import { PricingPreview, HorizontalScrollSection } from "@/components/sections/pricing-preview";
import { Newsletter } from "@/components/sections/newsletter";
import { stats, services, projects, testimonials, clientLogos } from "@/data/content";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <LogoMarquee logos={clientLogos} />
      <ScrollingHeadline />
      <StatsSection stats={stats} />
      <FeaturesGrid services={services} />
      <ProjectsGrid projects={projects} limit={3} />
      <HorizontalScrollSection />
      <TimelineSection />
      <TestimonialsSection testimonials={testimonials} />
      <PricingPreview />
      <Newsletter />
      <CTASection />
    </>
  );
}
