import type { Metadata } from "next";
import Link from "next/link";
import { constructMetadata } from "@/lib/seo/metadata";
import { PageHeader } from "@/components/layout/page-header";
import { FadeIn } from "@/components/animations/fade-in";
import { siteConfig } from "@/constants/site";
import { Mail, MapPin, Phone } from "lucide-react";
import { ContactForm } from "./contact-form";

export const metadata: Metadata = constructMetadata({
  title: "Contact",
  description:
    "Contact Godwin Donue Laroco in the Philippines to discuss UI/UX development, software systems, POS, ordering, payments, bookkeeping, inventory, booking, and business automation.",
  canonical: "/contact",
});

export default function ContactPage() {
  return (
    <>
      <PageHeader
        overline="Contact"
        title="Let's build a practical solution together"
        description="Share your project details and I’ll help you shape the right software approach for your business needs."
      />

      <section className="section-padding pt-0">
        <div className="container-wide">
          <div className="grid gap-12 lg:grid-cols-5">
            <FadeIn className="lg:col-span-3">
              <div className="glass rounded-3xl p-8 md:p-10">
                <ContactForm />
              </div>
            </FadeIn>

            <FadeIn delay={0.1} className="lg:col-span-2">
              <div className="space-y-8">
                <div>
                  <p className="text-overline mb-4">Direct contact</p>
                  <ul className="space-y-4">
                    <li>
                      <a
                        href={`mailto:${siteConfig.email}`}
                        className="flex items-center gap-3 text-muted-foreground hover:text-foreground transition-colors"
                      >
                        <Mail className="h-5 w-5 shrink-0" />
                        {siteConfig.email}
                      </a>
                    </li>
                    <li>
                      <a
                        href={`tel:${siteConfig.phone.replace(/\s/g, "")}`}
                        className="flex items-center gap-3 text-muted-foreground hover:text-foreground transition-colors"
                      >
                        <Phone className="h-5 w-5 shrink-0" />
                        {siteConfig.phone}
                      </a>
                    </li>
                    <li className="flex items-start gap-3 text-muted-foreground">
                      <MapPin className="h-5 w-5 shrink-0 mt-0.5" />
                      {siteConfig.address}
                    </li>
                  </ul>
                </div>

                <div>
                  <p className="text-overline mb-4">Office hours</p>
                  <p className="text-sm text-muted-foreground">
                    Monday – Friday, 9am – 6pm (Philippine time)
                  </p>
                </div>

                <div>
                  <p className="text-overline mb-4">Follow us</p>
                  <div className="flex flex-wrap gap-3">
                    {Object.entries(siteConfig.social).map(([platform, url]) => (
                      <Link
                        key={platform}
                        href={url}
                        className="text-sm text-muted-foreground hover:text-foreground capitalize transition-colors"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {platform}
                      </Link>
                    ))}
                  </div>
                </div>

                <div className="rounded-2xl gradient-mesh p-6 noise">
                  <p className="text-headline mb-2">Prefer a call?</p>
                  <p className="text-sm text-muted-foreground">
                    Start with a consultation to discuss your workflow, service needs, timeline, and budget.
                  </p>
                </div>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>
    </>
  );
}
