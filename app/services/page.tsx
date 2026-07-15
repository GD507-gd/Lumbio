import type { Metadata } from "next";
import Link from "next/link";
import { constructMetadata } from "@/lib/seo/metadata";
import { PageHeader } from "@/components/layout/page-header";
import { FadeIn, StaggerContainer, StaggerItem } from "@/components/animations/fade-in";
import { SectionHeader, CTASection } from "@/components/sections/shared";
import { GlassCard } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { services } from "@/data/content";
import { ArrowRight, Check } from "lucide-react";

export const metadata: Metadata = constructMetadata({
  title: "Services",
  description:
    "UI/UX development, frontend development, backend development, and custom business software for POS, ordering, payments, bookkeeping, inventory, appointments, and automation.",
  canonical: "/services",
});

const serviceDetails: Record<
  string,
  { headline: string; body: string[]; deliverables: string[] }
> = {
  ux: {
    headline: "Interfaces built for clarity and usability",
    body: [
      "Every experience is shaped around the people who will use it, with a focus on clear navigation, intuitive flows, and business-focused design decisions.",
      "The goal is to make software feel approachable and efficient, whether the user is a customer, staff member, or business owner.",
    ],
    deliverables: [
      "Wireframes & user flows",
      "Interface design",
      "Responsive layouts",
      "User-friendly interaction design",
    ],
  },
  frontend: {
    headline: "Modern web experiences that work smoothly",
    body: [
      "Frontend development focuses on polished interfaces, strong performance, and dependable behavior across screens and devices.",
      "This helps businesses present their services clearly while making sure every interaction feels responsive and reliable.",
    ],
    deliverables: [
      "Responsive web pages",
      "Reusable components",
      "Fast-loading interfaces",
      "Accessible user experiences",
    ],
  },
  backend: {
    headline: "Secure systems behind every business flow",
    body: [
      "Backend development supports the logic, data, and integrations that keep business systems running smoothly behind the scenes.",
      "This includes secure APIs, structured data handling, and processes that make daily operations more dependable.",
    ],
    deliverables: [
      "API development",
      "Database structure",
      "Business logic implementation",
      "System integrations",
    ],
  },
  systems: {
    headline: "Tailored software for daily operations",
    body: [
      "Custom business systems are built around the specific needs of the business, from POS and ordering to payments, bookkeeping, cashier management, inventory, appointments, and automation.",
      "The focus is always on improving efficiency, reducing friction, and creating software that fits real workflows.",
    ],
    deliverables: [
      "POS & ordering systems",
      "Payments & bookkeeping workflows",
      "Inventory management tools",
      "Appointment and automation features",
    ],
  },
};

export default function ServicesPage() {
  return (
    <>
      <PageHeader
        overline="Services"
        title="Practical software solutions for growing businesses"
        description="From interface design to backend systems, each service is built to support real business workflows and long-term reliability."
      >
        <nav className="flex flex-wrap gap-2" aria-label="Service sections">
          {services.map((service) => (
            <Button key={service.id} asChild variant="outline" size="sm">
              <Link href={`#${service.id}`}>{service.title}</Link>
            </Button>
          ))}
        </nav>
      </PageHeader>

      {services.map((service, index) => {
        const details = serviceDetails[service.id];
        return (
          <section
            key={service.id}
            id={service.id}
            className={`section-padding scroll-mt-28 ${index % 2 === 1 ? "bg-surface-1" : ""}`}
          >
            <div className="container-wide">
              <div className="grid gap-12 lg:grid-cols-2 items-start">
                <FadeIn direction={index % 2 === 0 ? "left" : "right"}>
                  <p className="text-overline mb-3">{service.title}</p>
                  <h2 className="text-display-md mb-6">{details.headline}</h2>
                  <div className="space-y-4 text-body text-muted-foreground">
                    {details.body.map((paragraph) => (
                      <p key={paragraph.slice(0, 40)}>{paragraph}</p>
                    ))}
                  </div>
                  <Button asChild className="mt-8" magnetic>
                    <Link href="/contact">
                      Discuss {service.title.toLowerCase()}
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </Button>
                </FadeIn>
                <FadeIn direction={index % 2 === 0 ? "right" : "left"} delay={0.1}>
                  <GlassCard>
                    <p className="text-overline mb-4">What you receive</p>
                    <ul className="flex flex-col gap-3">
                      {details.deliverables.map((item) => (
                        <li key={item} className="flex items-start gap-3 text-sm">
                          <Check className="h-4 w-4 shrink-0 text-primary mt-0.5" />
                          {item}
                        </li>
                      ))}
                    </ul>
                    <div className="mt-8 pt-6 border-t border-border-subtle">
                      <p className="text-sm text-muted-foreground mb-3">Core capabilities</p>
                      <div className="flex flex-wrap gap-2">
                        {service.features.map((feature) => (
                          <span
                            key={feature}
                            className="rounded-full bg-muted px-3 py-1 text-xs font-medium"
                          >
                            {feature}
                          </span>
                        ))}
                      </div>
                    </div>
                  </GlassCard>
                </FadeIn>
              </div>
            </div>
          </section>
        );
      })}

      <section className="section-padding pt-0">
        <div className="container-wide">
          <SectionHeader
            overline="How I work"
            title="A clear, collaborative process"
            description="Every project is approached with care, transparency, and a focus on creating software that fits your business rather than forcing your business to fit the tool."
          />
          <StaggerContainer className="grid gap-6 md:grid-cols-3">
            {[
              {
                step: "01",
                title: "Discover",
                desc: "I learn about your business goals, current workflow, and the problems you want the software to solve.",
              },
              {
                step: "02",
                title: "Design & build",
                desc: "A clear plan is translated into a practical system with thoughtful interfaces and dependable functionality.",
              },
              {
                step: "03",
                title: "Launch & evolve",
                desc: "The solution is delivered with room for refinement, support, and future improvements as the business grows.",
              },
            ].map((item) => (
              <StaggerItem key={item.step}>
                <GlassCard className="h-full">
                  <p className="text-overline text-primary mb-3">{item.step}</p>
                  <h3 className="text-headline mb-3">{item.title}</h3>
                  <p className="text-sm text-muted-foreground">{item.desc}</p>
                </GlassCard>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      <CTASection />
    </>
  );
}
