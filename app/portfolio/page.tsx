import type { Metadata } from "next";
import Link from "next/link";
import { constructMetadata } from "@/lib/seo/metadata";
import { PageHeader } from "@/components/layout/page-header";
import { StaggerContainer, StaggerItem } from "@/components/animations/fade-in";
import { CTASection } from "@/components/sections/shared";
import { Badge } from "@/components/ui/badge";
import { cms } from "@/lib/cms";

export const metadata: Metadata = constructMetadata({
  title: "Portfolio",
  description:
    "A portfolio placeholder for a newly launched software business focused on custom websites, business systems, and startup-friendly solutions.",
  canonical: "/portfolio",
});

export default async function PortfolioPage() {
  const projects = await cms.getProjects();
  const capabilities = [
    "UI/UX design and product interfaces",
    "Frontend and backend development",
    "Custom POS, ordering, payments, and inventory systems",
    "Appointment booking, automation, and workflow solutions",
  ];

  return (
    <>
      <PageHeader
        overline="Portfolio"
        title="The portfolio is currently empty"
        description="Any completed work will be showcased here after it is finished and approved for portfolio use. There are no active projects to display yet."
      />

      <section className="section-padding pt-0">
        <div className="container-wide">
          {projects.length > 0 ? (
            <StaggerContainer className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {projects.map((project, index) => (
                <StaggerItem
                  key={project.id}
                  className={index === 0 ? "sm:col-span-2 sm:row-span-2" : ""}
                >
                  <Link
                    href={`/case-studies/${project.slug}`}
                    className="group relative block overflow-hidden rounded-2xl"
                  >
                    <div
                      className={`relative overflow-hidden bg-gradient-to-br from-accent-blue/25 to-accent-purple/25 ${
                        index === 0 ? "aspect-[16/10]" : "aspect-[4/3]"
                      }`}
                    >
                      <div className="absolute inset-0 flex items-center justify-center text-6xl font-light text-muted-foreground/20 transition-transform duration-700 group-hover:scale-105">
                        {project.client.charAt(0)}
                      </div>
                      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-80 transition-opacity duration-500 group-hover:opacity-90" />
                      <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                        <Badge variant="outline" className="mb-3 border-white/30 text-white bg-white/10">
                          {project.category}
                        </Badge>
                        <h2 className="text-headline text-white">{project.title}</h2>
                        <p className="text-sm text-white/70 mt-1">{project.client} · {project.year}</p>
                      </div>
                    </div>
                  </Link>
                </StaggerItem>
              ))}
            </StaggerContainer>
          ) : (
            <div className="rounded-3xl border border-border-subtle bg-surface-1 p-8 md:p-10">
              <p className="text-overline mb-3">Portfolio status</p>
              <h2 className="text-display-sm">No projects are active yet.</h2>
              <p className="text-body text-muted-foreground mt-4 max-w-2xl">
                Any completed work will be showcased here after it is finished and approved for portfolio use. For now, the focus is on building the right foundation and demonstrating the skills needed to deliver a project well.
              </p>
              <ul className="mt-8 grid gap-3 sm:grid-cols-2">
                {capabilities.map((capability) => (
                  <li key={capability} className="flex items-start gap-2 text-sm text-muted-foreground">
                    <span className="mt-2 h-1.5 w-1.5 rounded-full bg-primary" />
                    <span>{capability}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </section>

      <CTASection />
    </>
  );
}
