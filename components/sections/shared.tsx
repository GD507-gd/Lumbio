"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { FadeIn, StaggerContainer, StaggerItem } from "@/components/animations/fade-in";
import { AnimatedCounter } from "@/components/animations/animated-counter";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { GlassCard } from "@/components/ui/card";
import type { Project, Service, Stat, Testimonial } from "@/types";
import { cn } from "@/lib/utils";

export function SectionHeader({
  overline,
  title,
  description,
  className,
  align = "center",
}: {
  overline?: string;
  title: string;
  description?: string;
  className?: string;
  align?: "center" | "left";
}) {
  return (
    <FadeIn className={cn(align === "center" && "text-center", "mb-16", className)}>
      {overline && <p className="text-overline mb-3">{overline}</p>}
      <h2 className="text-display-md">{title}</h2>
      {description && (
        <p className={cn("text-body-lg text-muted-foreground mt-4", align === "center" && "mx-auto max-w-2xl")}>
          {description}
        </p>
      )}
    </FadeIn>
  );
}

export function StatsSection({ stats }: { stats: Stat[] }) {
  return (
    <section className="section-padding border-y border-border-subtle bg-surface-1">
      <div className="container-wide">
        <StaggerContainer className="grid grid-cols-2 gap-8 lg:grid-cols-4">
          {stats.map((stat) => (
            <StaggerItem key={stat.label} className="text-center">
              <p className="text-display-md text-primary">
                <AnimatedCounter
                  value={stat.value}
                  prefix={stat.prefix}
                  suffix={stat.suffix}
                />
              </p>
              <p className="text-caption mt-2">{stat.label}</p>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}

export function FeaturesGrid({ services }: { services: Service[] }) {
  return (
    <section className="section-padding">
      <div className="container-wide">
        <SectionHeader
          overline="Capabilities"
          title="Reliable systems for growing businesses"
          description="From clean interfaces to secure backend workflows, each solution is shaped around your operations and long-term goals."
        />
        <StaggerContainer className="grid gap-6 md:grid-cols-2">
          {services.map((service) => (
            <StaggerItem key={service.id}>
              <GlassCard className="group h-full hover:scale-[1.01] transition-transform duration-500">
                <p className="text-overline mb-3">{service.title}</p>
                <p className="text-body text-muted-foreground mb-6">{service.description}</p>
                <ul className="flex flex-col gap-2">
                  {service.features.map((f) => (
                    <li key={f} className="flex items-center gap-2 text-sm">
                      <span className="h-1 w-1 rounded-full bg-primary" />
                      {f}
                    </li>
                  ))}
                </ul>
              </GlassCard>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}

export function ProjectsGrid({ projects, limit }: { projects: Project[]; limit?: number }) {
  const items = limit ? projects.slice(0, limit) : projects;
  const capabilities = [
    "UI/UX design and interfaces",
    "Frontend and backend development",
    "Custom POS, ordering, payment, and inventory systems",
    "Appointment booking, automation, and workflow tools",
  ];

  return (
    <section className="section-padding">
      <div className="container-wide">
        <SectionHeader
          overline="Capabilities"
          title="No active projects yet — but the skills are ready"
          description="Any completed work will be showcased here after it is finished and approved for portfolio use. For now, I’m highlighting the practical skills I bring to a project."
        />
        {items.length > 0 ? (
          <StaggerContainer className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {items.map((project) => (
              <StaggerItem key={project.id}>
                <Link href={`/case-studies/${project.slug}`} className="group block">
                  <Card className="overflow-hidden border-0 bg-surface-1">
                    <div className="relative aspect-[4/3] overflow-hidden bg-gradient-to-br from-accent-blue/20 to-accent-purple/20">
                      <div className="absolute inset-0 flex items-center justify-center text-4xl font-light text-muted-foreground/30 transition-transform duration-700 group-hover:scale-105">
                        {project.client.charAt(0)}
                      </div>
                    </div>
                    <CardContent className="p-5">
                      <div className="flex items-center justify-between mb-2">
                        <Badge variant="outline">{project.category}</Badge>
                        <span className="text-caption">{project.year}</span>
                      </div>
                      <h3 className="text-headline group-hover:text-primary transition-colors">{project.title}</h3>
                      <p className="text-sm text-muted-foreground mt-2 line-clamp-2">{project.description}</p>
                    </CardContent>
                  </Card>
                </Link>
              </StaggerItem>
            ))}
          </StaggerContainer>
        ) : (
          <FadeIn>
            <Card className="mx-auto max-w-4xl border-0 bg-card p-8 md:p-10">
              <p className="text-overline mb-3">Portfolio status</p>
              <h3 className="text-headline">There are no active projects to display yet.</h3>
              <p className="text-body text-muted-foreground mt-4">
                Any completed work will be showcased here after it is reviewed and added to the portfolio. In the meantime, these are the capabilities I bring to a project.
              </p>
              <ul className="mt-6 grid gap-3 text-left sm:grid-cols-2">
                {capabilities.map((capability) => (
                  <li key={capability} className="flex items-start gap-2 text-sm text-muted-foreground">
                    <span className="mt-2 h-1.5 w-1.5 rounded-full bg-primary" />
                    <span>{capability}</span>
                  </li>
                ))}
              </ul>
            </Card>
          </FadeIn>
        )}
        <FadeIn className="mt-12 text-center">
          <Button asChild variant="outline" magnetic>
            <Link href="/portfolio">
              View portfolio
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </FadeIn>
      </div>
    </section>
  );
}

export function TestimonialsSection({ testimonials, limit = 3 }: { testimonials: Testimonial[]; limit?: number }) {
  const items = testimonials.slice(0, limit);

  return (
    <section className="section-padding bg-surface-1">
      <div className="container-wide">
        <SectionHeader
          overline="Startup Journey"
          title="Growing together with new clients"
          description="This business is newly established and focused on building trust through quality work, transparency, and dependable service."
        />
        {items.length > 0 ? (
          <StaggerContainer className="grid gap-6 md:grid-cols-3">
            {items.map((t) => (
              <StaggerItem key={t.id}>
                <Card className="h-full border-0 bg-card p-6">
                  <div className="flex gap-1 mb-4">
                    {Array.from({ length: t.rating ?? 5 }).map((_, i) => (
                      <span key={i} className="text-primary text-sm">★</span>
                    ))}
                  </div>
                  <blockquote className="text-body mb-6">&ldquo;{t.quote}&rdquo;</blockquote>
                  <div className="flex items-center gap-3 mt-auto">
                    <div className="h-10 w-10 rounded-full bg-gradient-to-br from-accent-blue/30 to-accent-purple/30 flex items-center justify-center text-sm font-medium">
                      {t.author.charAt(0)}
                    </div>
                    <div>
                      <p className="text-sm font-medium">{t.author}</p>
                      <p className="text-caption">{t.role}, {t.company}</p>
                    </div>
                  </div>
                </Card>
              </StaggerItem>
            ))}
          </StaggerContainer>
        ) : (
          <FadeIn>
            <Card className="mx-auto max-w-3xl border-0 bg-card p-8 text-center md:p-10">
              <p className="text-overline mb-3">First client focus</p>
              <h3 className="text-headline">No reviews yet — and that is expected for a new business</h3>
              <p className="text-body text-muted-foreground mt-4">
                I am currently accepting my first clients and building trust through thoughtful delivery, clear communication, and a commitment to lasting partnerships.
              </p>
            </Card>
          </FadeIn>
        )}
      </div>
    </section>
  );
}

export function LogoMarquee({ logos }: { logos: string[] }) {
  const doubled = [...logos, ...logos];
  return (
    <section className="py-12 border-y border-border-subtle overflow-hidden">
      <div className="flex animate-marquee whitespace-nowrap">
        {doubled.map((logo, i) => (
          <span
            key={`${logo}-${i}`}
            className="mx-8 text-2xl font-light text-muted-foreground/40 tracking-wide"
          >
            {logo}
          </span>
        ))}
      </div>
    </section>
  );
}

export function CTASection() {
  return (
    <section className="section-padding">
      <FadeIn>
        <div className="container-wide">
          <div className="relative overflow-hidden rounded-3xl gradient-mesh p-12 md:p-20 text-center noise">
            <h2 className="text-display-md mb-4">Ready to build your next business system?</h2>
            <p className="text-body-lg text-muted-foreground mx-auto max-w-xl mb-8">
              Share your goals and I&apos;ll help you shape a practical solution with a clear scope, timeline, and next step.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Button asChild size="lg" magnetic>
                <Link href="/contact">
                  Start a conversation
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg">
                <Link href="/pricing">View pricing</Link>
              </Button>
            </div>
          </div>
        </div>
      </FadeIn>
    </section>
  );
}
