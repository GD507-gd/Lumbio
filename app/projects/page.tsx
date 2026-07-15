import type { Metadata } from "next";
import { constructMetadata } from "@/lib/seo/metadata";
import { PageHeader } from "@/components/layout/page-header";
import { CTASection } from "@/components/sections/shared";
import { cms } from "@/lib/cms";
import { ProjectsFilter } from "./projects-filter";

export const metadata: Metadata = constructMetadata({
  title: "Projects",
  description:
    "Browse a startup-friendly portfolio that is currently empty while highlighting the skills and capabilities used to deliver custom business software solutions.",
  canonical: "/projects",
});

export default async function ProjectsPage() {
  const projects = await cms.getProjects();

  return (
    <>
      <PageHeader
        overline="Projects"
        title="No active projects yet"
        description="Any completed work will be showcased here after it is finished and approved for portfolio use. Right now, the focus is on building the skills and experience needed to deliver strong results."
      />

      <section className="section-padding pt-0">
        <div className="container-wide">
          <ProjectsFilter projects={projects} />
        </div>
      </section>

      <CTASection />
    </>
  );
}
