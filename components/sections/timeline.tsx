"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { timeline } from "@/data/content";
import { FadeIn } from "@/components/animations/fade-in";
import { useReducedMotion } from "@/hooks/use-reduced-motion";
import { SectionHeader } from "@/components/sections/shared";

export function TimelineSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion || !containerRef.current) return;
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".timeline-line",
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: "none",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 60%",
            end: "bottom 40%",
            scrub: 1,
          },
        }
      );
    }, containerRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section ref={containerRef} className="section-padding">
      <div className="container-wide">
        <SectionHeader overline="Startup journey" title="A new business building with intention" />
        <div className="relative mx-auto max-w-2xl">
          <div className="timeline-line absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-border origin-top" />
          {timeline.map((item, i) => (
            <FadeIn key={item.year} delay={i * 0.1} className="relative mb-12 last:mb-0">
              <div className={`flex items-start gap-6 ${i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"} md:gap-12`}>
                <div className={`flex-1 ${i % 2 === 0 ? "md:text-right" : "md:text-left"} pl-10 md:pl-0`}>
                  <span className="text-overline text-primary">{item.year}</span>
                  <h3 className="text-headline mt-1">{item.title}</h3>
                  <p className="text-sm text-muted-foreground mt-2">{item.description}</p>
                </div>
                <div className="absolute left-2.5 md:left-1/2 md:-translate-x-1/2 h-3 w-3 rounded-full bg-primary ring-4 ring-background" />
                <div className="hidden md:block flex-1" />
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
