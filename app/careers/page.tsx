import type { Metadata } from "next";
import Link from "next/link";
import { constructMetadata } from "@/lib/seo/metadata";
import { PageHeader } from "@/components/layout/page-header";
import { FadeIn, StaggerContainer, StaggerItem } from "@/components/animations/fade-in";
import { CTASection } from "@/components/sections/shared";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { cms } from "@/lib/cms";
import { ArrowRight, MapPin } from "lucide-react";

export const metadata: Metadata = constructMetadata({
  title: "Careers",
  description:
    "Learn about the current focus of Godwin Donue Laroco’s growing software business and the kind of client partnerships being welcomed in the Philippines.",
  canonical: "/careers",
});

const perks = [
  "Competitive salary & equity",
  "Remote-first with SF studio",
  "Health, dental & vision",
  "Learning stipend ($2,000/yr)",
  "Flexible PTO",
  "Latest tools & hardware",
];

export default async function CareersPage() {
  const jobs = await cms.getJobs();

  return (
    <>
      <PageHeader
        overline="Careers"
        title="Building software with care and clarity"
        description="This growing business is focused on helping startups and small teams with practical systems, thoughtful interfaces, and dependable delivery."
      />

      <section className="section-padding pt-0">
        <div className="container-wide">
          <FadeIn className="mb-12 max-w-2xl">
            <p className="text-body-lg text-muted-foreground">
              The business is currently focused on early client partnerships and building long-term trust through clear communication, careful planning, and thoughtful execution.
            </p>
          </FadeIn>

          <StaggerContainer className="grid gap-6 mb-16">
            {jobs.map((job) => (
              <StaggerItem key={job.id}>
                <Card className="border-0 bg-surface-1 hover:shadow-md transition-shadow">
                  <CardContent className="p-6 md:p-8">
                    <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                      <div>
                        <div className="flex flex-wrap gap-2 mb-3">
                          <Badge variant="outline">{job.department}</Badge>
                          <Badge variant="secondary">{job.type}</Badge>
                        </div>
                        <h2 className="text-headline">{job.title}</h2>
                        <p className="flex items-center gap-1.5 text-caption mt-2">
                          <MapPin className="h-3.5 w-3.5" />
                          {job.location}
                        </p>
                        <p className="text-sm text-muted-foreground mt-3 max-w-xl">{job.description}</p>
                      </div>
                      <Button asChild variant="outline" magnetic className="shrink-0">
                        <Link href="/contact">
                          Apply now
                          <ArrowRight className="h-4 w-4" />
                        </Link>
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </StaggerItem>
            ))}
          </StaggerContainer>

          <FadeIn>
            <h2 className="text-overline mb-6">Why work with me</h2>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {perks.map((perk) => (
                <div key={perk} className="glass rounded-xl px-5 py-4 text-sm">
                  {perk}
                </div>
              ))}
            </div>
          </FadeIn>
        </div>
      </section>

      <CTASection />
    </>
  );
}
