import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { constructMetadata } from "@/lib/seo/metadata";
import { PageHeader } from "@/components/layout/page-header";
import { FadeIn, StaggerContainer, StaggerItem } from "@/components/animations/fade-in";
import { CTASection } from "@/components/sections/shared";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { cms } from "@/lib/cms";
import { ArrowLeft } from "lucide-react";

interface CaseStudyPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const caseStudies = await cms.getCaseStudies();
  return caseStudies.map((study) => ({ slug: study.slug }));
}

export async function generateMetadata({ params }: CaseStudyPageProps): Promise<Metadata> {
  const { slug } = await params;
  const study = await cms.getCaseStudy(slug);

  if (!study) {
    return constructMetadata({ title: "Case Study Not Found", noIndex: true });
  }

  return constructMetadata({
    title: `${study.title} Case Study`,
    description: study.description,
    canonical: `/case-studies/${slug}`,
    image: study.image,
  });
}

export default async function CaseStudyPage({ params }: CaseStudyPageProps) {
  const { slug } = await params;
  const study = await cms.getCaseStudy(slug);

  if (!study) notFound();

  return (
    <>
      <PageHeader
        overline={study.category}
        title={study.title}
        description={study.description}
      >
        <div className="flex flex-wrap items-center gap-3">
          <Badge variant="outline">{study.client}</Badge>
          <span className="text-caption">{study.year}</span>
          <Button asChild variant="ghost" size="sm">
            <Link href="/case-studies">
              <ArrowLeft className="h-4 w-4" />
              All case studies
            </Link>
          </Button>
        </div>
      </PageHeader>

      <section className="section-padding pt-0">
        <div className="container-wide">
          <div className="grid gap-12 lg:grid-cols-2">
            <FadeIn>
              <h2 className="text-overline mb-3">The challenge</h2>
              <p className="text-body-lg text-muted-foreground">{study.challenge}</p>
            </FadeIn>
            <FadeIn delay={0.1}>
              <h2 className="text-overline mb-3">Our solution</h2>
              <p className="text-body-lg text-muted-foreground">{study.solution}</p>
            </FadeIn>
          </div>
        </div>
      </section>

      <section className="section-padding bg-surface-1">
        <div className="container-wide">
          <FadeIn className="text-center mb-12">
            <p className="text-overline mb-3">Results</p>
            <h2 className="text-display-md">Impact that compounds</h2>
          </FadeIn>
          <StaggerContainer className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {study.results.map((result) => (
              <StaggerItem key={result.label}>
                <Card className="text-center p-6 border-0">
                  <p className="text-display-md text-primary">{result.value}</p>
                  <p className="text-caption mt-2">{result.label}</p>
                </Card>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-wide">
          <FadeIn className="mb-12">
            <p className="text-overline mb-3">Gallery</p>
            <h2 className="text-display-md">Selected screens</h2>
          </FadeIn>
          <StaggerContainer className="grid gap-4 md:grid-cols-3">
            {study.gallery.map((_, index) => (
              <StaggerItem key={index}>
                <div className="aspect-[4/3] rounded-2xl bg-gradient-to-br from-accent-blue/20 to-accent-purple/20 flex items-center justify-center text-muted-foreground/30 text-2xl font-light">
                  {index + 1}
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {study.testimonial && (
        <section className="section-padding bg-surface-1">
          <div className="container-narrow">
            <FadeIn>
              <Card className="p-8 md:p-12 border-0 text-center">
                <div className="flex justify-center gap-1 mb-6">
                  {Array.from({ length: study.testimonial.rating ?? 5 }).map((_, i) => (
                    <span key={i} className="text-primary">★</span>
                  ))}
                </div>
                <blockquote className="text-display-md font-serif italic">
                  &ldquo;{study.testimonial.quote}&rdquo;
                </blockquote>
                <div className="mt-8">
                  <p className="text-headline">{study.testimonial.author}</p>
                  <p className="text-caption">
                    {study.testimonial.role}, {study.testimonial.company}
                  </p>
                </div>
              </Card>
            </FadeIn>
          </div>
        </section>
      )}

      <div className="container-wide pb-8">
        <div className="flex flex-wrap gap-2">
          {study.tags.map((tag) => (
            <Badge key={tag} variant="secondary">{tag}</Badge>
          ))}
        </div>
      </div>

      <CTASection />
    </>
  );
}
