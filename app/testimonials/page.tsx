import type { Metadata } from "next";
import { constructMetadata } from "@/lib/seo/metadata";
import { PageHeader } from "@/components/layout/page-header";
import { StaggerContainer, StaggerItem } from "@/components/animations/fade-in";
import { CTASection } from "@/components/sections/shared";
import { Card } from "@/components/ui/card";
import { cms } from "@/lib/cms";

export const metadata: Metadata = constructMetadata({
  title: "Testimonials",
  description:
    "A startup-focused section that explains the current journey, first-client availability, and the value of building trust through quality work and transparency.",
  canonical: "/testimonials",
});

export default async function TestimonialsPage() {
  const testimonials = await cms.getTestimonials();

  return (
    <>
      <PageHeader
        overline="Startup Journey"
        title="Growing together with new clients"
        description="This business is newly established and focused on building trust through quality work, transparency, and excellent customer service."
      />

      <section className="section-padding pt-0">
        <div className="container-narrow">
          <Card className="border-0 bg-surface-1 p-8 md:p-10">
            <p className="text-overline mb-3">First client focus</p>
            <h2 className="text-display-md mb-4">No reviews yet — and that is expected for a new business</h2>
            <p className="text-body text-muted-foreground">
              I am currently accepting my first clients and building trust through thoughtful delivery, transparent communication, and a commitment to lasting partnerships. My focus is on quality work, clear collaboration, and dependable service from the first conversation onward.
            </p>
          </Card>
        </div>
      </section>

      <CTASection />
    </>
  );
}
