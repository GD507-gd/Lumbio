import Link from "next/link";
import { ArrowUpRight, Mail } from "lucide-react";
import { footerNavigation } from "@/constants/navigation";
import { siteConfig } from "@/constants/site";
import { Newsletter } from "@/components/sections/newsletter";

export function Footer() {
  return (
    <footer className="border-t border-border-subtle bg-surface-1" role="contentinfo">
      <div className="container-wide section-padding pb-12">
        <div className="grid gap-12 lg:grid-cols-2">
          <div>
            <Link href="/" className="text-2xl font-semibold tracking-tight">
              {siteConfig.name}
            </Link>
            <p className="mt-4 max-w-sm text-body text-muted-foreground">
              {siteConfig.description}
            </p>
            <p className="mt-3 text-sm text-muted-foreground">Based in the Philippines and currently welcoming first clients.</p>
            <a
              href={`mailto:${siteConfig.email}`}
              className="mt-4 inline-flex items-center gap-2 text-sm text-primary hover:underline"
            >
              <Mail className="h-4 w-4" />
              {siteConfig.email}
            </a>
          </div>
          <Newsletter variant="footer" />
        </div>

        <div className="mt-16 grid grid-cols-2 gap-8 sm:grid-cols-4">
          {Object.entries(footerNavigation).map(([category, links]) => (
            <div key={category}>
              <h3 className="text-overline mb-4 capitalize">{category}</h3>
              <ul className="flex flex-col gap-2.5">
                {links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-border-subtle pt-8 sm:flex-row">
          <p className="text-caption">
            © {new Date().getFullYear()} {siteConfig.name}. All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            {Object.entries(siteConfig.social).map(([platform, url]) => (
              <a
                key={platform}
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-caption capitalize transition-colors hover:text-foreground"
                aria-label={`${siteConfig.name} on ${platform}`}
              >
                <span className="inline-flex items-center gap-1">
                  {platform}
                  <ArrowUpRight className="h-3 w-3" />
                </span>
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
