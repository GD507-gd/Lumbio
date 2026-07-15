import { type ReactNode } from "react";
import { FadeIn } from "@/components/animations/fade-in";
import { cn } from "@/lib/utils";

interface PageHeaderProps {
  overline?: string;
  title: string;
  description?: string;
  children?: ReactNode;
  className?: string;
}

export function PageHeader({ overline, title, description, children, className }: PageHeaderProps) {
  return (
    <section className={cn("section-padding pb-8 pt-[calc(var(--navbar-height)+4rem)]", className)}>
      <div className="container-wide">
        <FadeIn>
          {overline && <p className="text-overline mb-3">{overline}</p>}
          <h1 className="text-display-lg max-w-3xl">{title}</h1>
          {description && (
            <p className="text-body-lg text-muted-foreground mt-4 max-w-2xl">{description}</p>
          )}
          {children && <div className="mt-8">{children}</div>}
        </FadeIn>
      </div>
    </section>
  );
}
