"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { TextReveal } from "@/components/animations/fade-in";
import { siteConfig } from "@/constants/site";

const HeroScene = dynamic(() => import("@/components/animations/hero-scene").then((m) => m.HeroScene), {
  ssr: false,
  loading: () => (
    <div className="absolute inset-0 gradient-mesh opacity-60" aria-hidden />
  ),
});

export function HeroSection() {
  return (
    <section className="relative min-h-[100dvh] flex items-center justify-center overflow-hidden noise">
      <HeroScene />
      <div className="absolute inset-0 gradient-mesh opacity-40" aria-hidden />

      <div className="container-wide relative z-10 pt-[var(--navbar-height)] text-center">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-overline mb-6"
        >
          Software Developer • Philippines
        </motion.p>

        <h1 className="text-display-xl mx-auto max-w-5xl">
          <TextReveal text="Software that helps businesses move faster." />
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="text-body-lg mx-auto mt-6 max-w-2xl text-muted-foreground"
        >
          {siteConfig.description}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1 }}
          className="mt-10 flex flex-wrap items-center justify-center gap-4"
        >
          <Button asChild size="lg" magnetic>
            <Link href="/portfolio">
              View our work
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
          <Button asChild variant="outline" size="lg">
            <Link href="/about">Our story</Link>
          </Button>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
        aria-hidden
      >
        <div className="flex flex-col items-center gap-2">
          <span className="text-caption">Scroll to explore</span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
            className="h-8 w-5 rounded-full border-2 border-muted-foreground/30 p-1"
          >
            <div className="h-1.5 w-1.5 mx-auto rounded-full bg-muted-foreground/50" />
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
