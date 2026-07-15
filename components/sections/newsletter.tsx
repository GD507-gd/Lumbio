"use client";

import { useState } from "react";
import { toast } from "sonner";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

interface NewsletterProps {
  variant?: "default" | "footer" | "inline";
  className?: string;
}

export function Newsletter({ variant = "default", className }: NewsletterProps) {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setLoading(true);
    await new Promise((r) => setTimeout(r, 800));
    toast.success("Thanks for reaching out — I’ll keep you updated on new services and availability.");
    setEmail("");
    setLoading(false);
  };

  if (variant === "footer") {
    return (
      <form onSubmit={handleSubmit} className={cn("flex flex-col gap-3", className)}>
        <p className="text-overline">Updates</p>
        <p className="text-sm text-muted-foreground">
          Business tips, software ideas, and availability updates from the Philippines.
        </p>
        <div className="flex gap-2">
          <Input
            type="email"
            placeholder="you@company.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            aria-label="Email address"
            className="flex-1"
          />
          <Button type="submit" disabled={loading} aria-label="Subscribe">
            <ArrowRight className="h-4 w-4" />
          </Button>
        </div>
      </form>
    );
  }

  return (
    <section className={cn("section-padding", className)}>
      <div className="container-narrow text-center">
        <p className="text-overline mb-3">Stay connected</p>
        <h2 className="text-display-md mb-4">Practical insights for modern business tools</h2>
        <p className="text-body-lg text-muted-foreground mb-8">
          Follow along for software ideas, service updates, and project availability.
        </p>
        <form onSubmit={handleSubmit} className="mx-auto flex max-w-md gap-2">
          <Input
            type="email"
            placeholder="you@company.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            aria-label="Email address"
            className="flex-1"
          />
          <Button type="submit" disabled={loading} magnetic>
            Subscribe
          </Button>
        </form>
      </div>
    </section>
  );
}
