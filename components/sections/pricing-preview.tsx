"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Link from "next/link";
import { pricingPlans } from "@/data/content";
import { FadeIn } from "@/components/animations/fade-in";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { useReducedMotion } from "@/hooks/use-reduced-motion";
import { SectionHeader } from "@/components/sections/shared";

export function PricingPreview() {
  return (
    <section className="section-padding bg-surface-1">
      <div className="container-wide">
        <SectionHeader
          overline="Pricing"
          title="Realistic startup pricing"
          description="Simple service tiers for websites, booking systems, ordering tools, POS software, inventory systems, and more."
        />
        <div className="grid gap-6 md:grid-cols-3">
          {pricingPlans.map((plan, i) => (
            <FadeIn key={plan.id} delay={i * 0.1}>
              <Card className={`relative h-full p-6 ${plan.highlighted ? "ring-2 ring-primary shadow-lg" : "border-0"}`}>
                {plan.highlighted && (
                  <Badge className="absolute -top-3 left-1/2 -translate-x-1/2">Most popular</Badge>
                )}
                <h3 className="text-headline">{plan.name}</h3>
                <p className="text-sm text-muted-foreground mt-2">{plan.description}</p>
                <p className="text-display-md mt-6">
                  {plan.price > 0 ? `₱${plan.price.toLocaleString()}` : "Custom"}
                  {plan.price > 0 && <span className="text-caption">/{plan.period}</span>}
                </p>
                <ul className="mt-6 flex flex-col gap-2">
                  {plan.features.slice(0, 4).map((f) => (
                    <li key={f} className="flex items-center gap-2 text-sm">
                      <span className="text-primary">✓</span>
                      {f}
                    </li>
                  ))}
                </ul>
                <Button asChild className="w-full mt-8" variant={plan.highlighted ? "default" : "outline"}>
                  <Link href="/pricing">{plan.cta}</Link>
                </Button>
              </Card>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}

export function HorizontalScrollSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion || !containerRef.current) return;
    gsap.registerPlugin(ScrollTrigger);

    const panels = gsap.utils.toArray<HTMLElement>(".h-scroll-panel");
    const ctx = gsap.context(() => {
      gsap.to(panels, {
        xPercent: -100 * (panels.length - 1),
        ease: "none",
        scrollTrigger: {
          trigger: containerRef.current,
          pin: true,
          scrub: 1,
          snap: 1 / (panels.length - 1),
          end: () => `+=${(containerRef.current?.offsetWidth ?? 0) * (panels.length - 1)}`,
        },
      });
    }, containerRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  const panels = [
    { title: "Understand", desc: "I start by learning your business goals, current workflow, and the problems you want the software to solve." },
    { title: "Shape", desc: "The solution is mapped into practical features, clean interfaces, and a realistic delivery plan." },
    { title: "Build", desc: "The system is developed with attention to reliability, usability, and future growth." },
    { title: "Launch", desc: "The finished product is delivered with support, refinement options, and a clear path forward." },
  ];

  if (reducedMotion) {
    return (
      <section className="section-padding">
        <div className="container-wide grid gap-6 md:grid-cols-2">
          {panels.map((p) => (
            <div key={p.title} className="glass rounded-2xl p-8">
              <h3 className="text-display-md">{p.title}</h3>
              <p className="text-muted-foreground mt-4">{p.desc}</p>
            </div>
          ))}
        </div>
      </section>
    );
  }

  return (
    <section ref={containerRef} className="relative h-screen overflow-hidden">
      <div className="absolute top-12 left-0 right-0 z-10 text-center">
        <p className="text-overline">My process</p>
      </div>
      <div className="flex h-full">
        {panels.map((panel) => (
          <div
            key={panel.title}
            className="h-scroll-panel flex h-full min-w-full items-center justify-center px-8"
          >
            <div className="max-w-lg text-center">
              <h3 className="text-display-lg">{panel.title}</h3>
              <p className="text-body-lg text-muted-foreground mt-6">{panel.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
