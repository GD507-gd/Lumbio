"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useReducedMotion } from "@/hooks/use-reduced-motion";

const headlines = [
  "Build with purpose.",
  "Design for clarity.",
  "Launch with confidence.",
  "Grow with trust.",
];

export function ScrollingHeadline() {
  const containerRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion || !containerRef.current) return;

    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      const items = gsap.utils.toArray<HTMLElement>(".headline-item");
      items.forEach((item, i) => {
        if (i === 0) return;
        gsap.fromTo(
          item,
          { opacity: 0, y: 60, filter: "blur(10px)" },
          {
            opacity: 1,
            y: 0,
            filter: "blur(0px)",
            scrollTrigger: {
              trigger: item,
              start: "top 60%",
              end: "top 30%",
              scrub: 1,
            },
          }
        );
        if (i > 0) {
          gsap.to(items[i - 1], {
            opacity: 0.2,
            filter: "blur(4px)",
            scrollTrigger: {
              trigger: item,
              start: "top 60%",
              end: "top 30%",
              scrub: 1,
            },
          });
        }
      });
    }, containerRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section ref={containerRef} className="section-padding">
      <div className="container-wide">
        <p className="text-overline mb-12 text-center">Our philosophy</p>
        <div className="mx-auto max-w-4xl">
          {headlines.map((text, i) => (
            <p
              key={text}
              className="headline-item text-display-lg py-8 text-center transition-opacity"
              style={{ opacity: i === 0 ? 1 : reducedMotion ? 1 : 0.2 }}
            >
              {text}
            </p>
          ))}
        </div>
      </div>
    </section>
  );
}
