import type { Metadata } from "next";
import Link from "next/link";
import { constructMetadata, faqJsonLd } from "@/lib/seo/metadata";
import { PageHeader } from "@/components/layout/page-header";
import { FadeIn } from "@/components/animations/fade-in";
import { CTASection } from "@/components/sections/shared";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { cms } from "@/lib/cms";

export const metadata: Metadata = constructMetadata({
  title: "FAQ",
  description:
    "Frequently asked questions about Godwin Donue Laroco — services, pricing, scope, and custom software delivery for startups and growing businesses.",
  canonical: "/faq",
});

export default async function FAQPage() {
  const faqs = await cms.getFAQs();
  const categories = Array.from(new Set(faqs.map((f) => f.category)));

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(faqJsonLd(faqs)),
        }}
      />

      <PageHeader
        overline="FAQ"
        title="Questions we hear often"
        description="Everything you need to know about working with Godwin Donue Laroco — from project scope to post-launch support."
      />

      <section className="section-padding pt-0">
        <div className="container-narrow">
          {categories.map((category) => {
            const items = faqs.filter((f) => f.category === category);
            return (
              <FadeIn key={category} className="mb-12 last:mb-0">
                <h2 className="text-overline mb-6">{category}</h2>
                <Accordion type="single" collapsible className="w-full">
                  {items.map((faq) => (
                    <AccordionItem key={faq.id} value={faq.id}>
                      <AccordionTrigger>{faq.question}</AccordionTrigger>
                      <AccordionContent>{faq.answer}</AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              </FadeIn>
            );
          })}

          <FadeIn className="mt-16 text-center glass rounded-2xl p-8">
            <p className="text-headline mb-2">Still have questions?</p>
            <p className="text-muted-foreground mb-6">
              We&apos;re happy to walk through your specific situation on a call.
            </p>
            <Button asChild magnetic>
              <Link href="/contact">Get in touch</Link>
            </Button>
          </FadeIn>
        </div>
      </section>

      <CTASection />
    </>
  );
}
