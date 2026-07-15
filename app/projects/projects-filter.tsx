"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { StaggerContainer, StaggerItem } from "@/components/animations/fade-in";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import type { Project } from "@/types";
import { cn } from "@/lib/utils";

interface ProjectsFilterProps {
  projects: Project[];
}

export function ProjectsFilter({ projects }: ProjectsFilterProps) {
  const categories = useMemo(
    () => ["All", ...Array.from(new Set(projects.map((p) => p.category))).sort()],
    [projects]
  );

  const [activeCategory, setActiveCategory] = useState("All");

  const filtered =
    activeCategory === "All"
      ? projects
      : projects.filter((p) => p.category === activeCategory);

  return (
    <>
      <div className="flex flex-wrap gap-2 mb-12" role="group" aria-label="Filter by category">
        {categories.map((category) => (
          <Button
            key={category}
            variant={activeCategory === category ? "default" : "outline"}
            size="sm"
            onClick={() => setActiveCategory(category)}
            aria-pressed={activeCategory === category}
          >
            {category}
          </Button>
        ))}
      </div>

      {projects.length === 0 ? (
        <div className="rounded-3xl border border-border-subtle bg-surface-1 p-8 md:p-10">
          <p className="text-overline mb-3">Portfolio status</p>
          <h3 className="text-headline">No projects are available to show yet.</h3>
          <p className="text-body text-muted-foreground mt-4 max-w-2xl">
            Any completed work will be shared here after it is finished and approved for portfolio use. For now, I’m focusing on the skills and process needed to deliver high-quality solutions.
          </p>
          <ul className="mt-6 grid gap-3 sm:grid-cols-2">
            {[
              "UI/UX design and product thinking",
              "Frontend and backend development",
              "Custom business systems for POS, ordering, payments, inventory, and booking",
              "Automation and workflow support for growing businesses",
            ].map((skill) => (
              <li key={skill} className="flex items-start gap-2 text-sm text-muted-foreground">
                <span className="mt-2 h-1.5 w-1.5 rounded-full bg-primary" />
                <span>{skill}</span>
              </li>
            ))}
          </ul>
        </div>
      ) : (
        <StaggerContainer className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((project) => (
            <StaggerItem key={project.id}>
              <Link href={`/case-studies/${project.slug}`} className="group block h-full">
                <Card className={cn("h-full overflow-hidden border-0 bg-surface-1 transition-transform duration-300 group-hover:scale-[1.01]")}>
                  <div className="relative aspect-[4/3] overflow-hidden bg-gradient-to-br from-accent-blue/20 to-accent-purple/20">
                    <div className="absolute inset-0 flex items-center justify-center text-4xl font-light text-muted-foreground/30">
                      {project.client.charAt(0)}
                    </div>
                  </div>
                  <CardContent className="p-5">
                    <div className="flex items-center justify-between mb-2">
                      <Badge variant="outline">{project.category}</Badge>
                      <span className="text-caption">{project.year}</span>
                    </div>
                    <h3 className="text-headline group-hover:text-primary transition-colors">{project.title}</h3>
                    <p className="text-sm text-muted-foreground mt-1">{project.client}</p>
                    <p className="text-sm text-muted-foreground mt-2 line-clamp-2">{project.description}</p>
                    <div className="flex flex-wrap gap-1.5 mt-4">
                      {project.tags.map((tag) => (
                        <span key={tag} className="rounded-full bg-muted px-2 py-0.5 text-xs text-muted-foreground">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </Link>
            </StaggerItem>
          ))}
        </StaggerContainer>
      )}

      {projects.length > 0 && filtered.length === 0 && (
        <p className="text-center text-muted-foreground py-12">No projects match this category.</p>
      )}
    </>
  );
}
