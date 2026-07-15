import type { Metadata } from "next";
import { constructMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = constructMetadata({
  title: "About",
  description: "Learn about Godwin Donue Laroco, a software developer in the Philippines creating modern business systems for UI/UX, frontend, backend, POS, ordering, payments, bookkeeping, and automation.",
  canonical: "/about",
});

import Image from "next/image";
import { PageHeader } from "@/components/layout/page-header";
import { FadeIn, StaggerContainer, StaggerItem } from "@/components/animations/fade-in";
import { team, timeline, stats } from "@/data/content";
import { StatsSection } from "@/components/sections/shared";
import { TimelineSection } from "@/components/sections/timeline";
import { CTASection } from "@/components/sections/shared";

export default function AboutPage() {
  return (
    <>
      <PageHeader
        overline="About"
        title="Lumbio is the portfolio of Godwin Donue Laroco"
        description="Godwin Donue Laroco is a software developer based in the Philippines who creates modern business systems focused on clean UI/UX, dependable backend logic, and practical automation."
      />
      <section className="section-padding pt-0">
        <div className="container-wide">
          <div className="grid gap-12 lg:grid-cols-2 items-center">
            <FadeIn>
              <div className="overflow-hidden rounded-3xl border border-border-subtle bg-surface-1 p-2">
                <Image
                  src="/images/about/profile.jpg"
                  alt="Godwin Donue Laroco"
                  width={1200}
                  height={900}
                  className="aspect-[4/3] rounded-[1.25rem] object-cover"
                  priority
                />
              </div>
            </FadeIn>
            <FadeIn direction="right">
              <h2 className="text-display-md mb-6">Newly established and focused on long-term relationships</h2>
              <div className="space-y-4 text-body text-muted-foreground">
                <p>
                  I specialize in UI/UX development, frontend development, backend development, full stack development, and custom business systems for POS, ordering, payment, bookkeeping, cashier management, inventory, booking, and automation.
                </p>
                <p>
                  This business is newly established, and I am currently accepting my first clients. My focus is on building trust through clear communication, thoughtful planning, and reliable delivery.
                </p>
                <p>
                  Each project is shaped around the client&apos;s workflow so the final solution feels practical, modern, and easy to use.
                </p>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>
      <StatsSection stats={stats} />
      <section className="section-padding">
        <div className="container-wide">
          <FadeIn className="text-center mb-16">
            <p className="text-overline mb-3">Founder</p>
            <h2 className="text-display-md">The person behind the work</h2>
          </FadeIn>
          <StaggerContainer className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {team.map((member) => (
              <StaggerItem key={member.id}>
                <div className="text-center">
                  <div className="mx-auto mb-4 h-32 w-32 rounded-full bg-gradient-to-br from-accent-blue/20 to-accent-purple/20 flex items-center justify-center text-3xl font-light text-muted-foreground">
                    {member.name.charAt(0)}
                  </div>
                  <h3 className="text-headline">{member.name}</h3>
                  <p className="text-caption mt-1">{member.role}</p>
                  <p className="text-sm text-muted-foreground mt-3">{member.bio}</p>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>
      <TimelineSection />
      <CTASection />
    </>
  );
}
