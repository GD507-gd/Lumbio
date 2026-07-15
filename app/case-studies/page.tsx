import type { Metadata } from "next";
import Link from "next/link";
import { constructMetadata } from "@/lib/seo/metadata";
import { PageHeader } from "@/components/layout/page-header";
import { StaggerContainer, StaggerItem } from "@/components/animations/fade-in";
import { CTASection } from "@/components/sections/shared";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { cms } from "@/lib/cms";
import { ArrowRight } from "lucide-react";

export const metadata: Metadata = constructMetadata({
  title: "Case Studies",
  description:
    "A startup-friendly overview of the custom software work and future client projects being shaped for growing businesses.",
  canonical: "/case-studies",
});

export default async function CaseStudiesPage() {
  const caseStudies = await cms.getCaseStudies();

  return (
    <>
      <PageHeader
        overline="Case Studies"
        title="Practical solutions, built with care"
        description="A growing view of how custom business software is planned, developed, and delivered for real-world operations."
      />

      <section className="section-padding pt-0">
        <div className="container-wide">
          <StaggerContainer className="grid gap-8">
            {caseStudies.map((study) => (
              <StaggerItem key={study.id}>
                <Card className="overflow-hidden border-0 bg-surface-1">
                  <div className="grid lg:grid-cols-2">
                    <div className="relative aspect-[16/10] lg:aspect-auto bg-gradient-to-br from-accent-blue/20 to-accent-purple/20">
                      <div className="absolute inset-0 flex items-center justify-center text-6xl font-light text-muted-foreground/20">
                        {study.client.charAt(0)}
                      </div>
                    </div>
                    <CardContent className="p-8 lg:p-10 flex flex-col justify-center">
                      <Badge variant="outline" className="w-fit mb-4">
                        {study.category}
                      </Badge>
                      <h2 className="text-display-md">{study.title}</h2>
                      <p className="text-sm text-muted-foreground mt-2">
                        {study.client} · {study.year}
                      </p>
                      <p className="text-body text-muted-foreground mt-4">{study.challenge}</p>
                      <div className="grid grid-cols-2 gap-4 mt-6">
                        {study.results.slice(0, 2).map((result) => (
                          <div key={result.label}>
                            <p className="text-display-md text-primary">{result.value}</p>
                            <p className="text-caption">{result.label}</p>
                          </div>
                        ))}
                      </div>
                      <Button asChild className="w-fit mt-8" magnetic>
                        <Link href={`/case-studies/${study.slug}`}>
                          Read case study
                          <ArrowRight className="h-4 w-4" />
                        </Link>
                      </Button>
                    </CardContent>
                  </div>
                </Card>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      <CTASection />
    </>
  );
}
