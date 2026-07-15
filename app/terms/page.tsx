import type { Metadata } from "next";
import Link from "next/link";
import { constructMetadata } from "@/lib/seo/metadata";
import { PageHeader } from "@/components/layout/page-header";
import { FadeIn } from "@/components/animations/fade-in";
import { siteConfig } from "@/constants/site";

export const metadata: Metadata = constructMetadata({
  title: "Terms of Service",
  description: "Terms and conditions governing your use of Godwin Donue Laroco's website and services.",
  canonical: "/terms",
});

const sections = [
  {
    title: "Acceptance of terms",
    content: [
      "By accessing or using the Godwin Donue Laroco website and services, you agree to be bound by these Terms of Service. If you do not agree to these terms, please do not use our website or services.",
      "These terms apply to all visitors, users, and clients of the business. Separate agreements may govern specific project engagements and will take precedence over these general terms where applicable.",
    ],
  },
  {
    title: "Services",
    content: [
      "Godwin Donue Laroco provides software development services including UI/UX development, frontend development, backend development, full stack development, and custom business systems for POS, ordering, payments, bookkeeping, cashier management, inventory, appointments, and automation.",
      "Specific deliverables, timelines, and fees are defined in individual project agreements.",
    ],
  },
  {
    title: "Intellectual property",
    content: [
      "Upon full payment, clients receive ownership of custom deliverables created specifically for their project, as outlined in the project agreement. The business retains ownership of pre-existing tools, frameworks, and methodologies.",
      "Completed work may be showcased in a portfolio or marketing materials only when agreed in writing. Client confidential information will never be disclosed without explicit permission.",
    ],
  },
  {
    title: "Client responsibilities",
    content: [
      "Clients agree to provide timely feedback, necessary access to systems and stakeholders, and accurate project information. Delays in client responsiveness may affect project timelines.",
      "Clients are responsible for ensuring they have the rights to any materials, content, or assets provided for their project.",
    ],
  },
  {
    title: "Payment terms",
    content: [
      "Fees and payment schedules are specified in individual project agreements. Unless otherwise stated, invoices are due within 30 days of receipt.",
      "Late payments may incur interest at a rate of 1.5% per month. The business reserves the right to pause work on overdue accounts after providing written notice.",
    ],
  },
  {
    title: "Limitation of liability",
    content: [
      "The business's total liability for any claim arising from its services shall not exceed the fees paid by the client for the specific project giving rise to the claim.",
      "The business is not liable for indirect, incidental, special, or consequential damages, including lost profits or data, even if advised of the possibility of such damages.",
    ],
  },
  {
    title: "Governing law",
    content: [
      "These terms are governed by the laws of the Philippines, without regard to conflict of law principles. Any disputes shall be resolved in the appropriate courts of the Philippines.",
      "If any provision of these terms is found unenforceable, the remaining provisions will continue in full force and effect.",
    ],
  },
];

export default function TermsPage() {
  return (
    <>
      <PageHeader
        overline="Legal"
        title="Terms of Service"
        description="Last updated: January 1, 2026"
      />

      <section className="section-padding pt-0">
        <div className="container-narrow">
          <FadeIn className="mb-12">
            <p className="text-body-lg text-muted-foreground">
              These Terms of Service (&ldquo;Terms&rdquo;) govern your use of the {siteConfig.name} website
              and the services we provide. Please read them carefully before engaging with the business.
            </p>
          </FadeIn>

          <div className="space-y-12">
            {sections.map((section, index) => (
              <FadeIn key={section.title} delay={index * 0.05}>
                <h2 className="text-headline mb-4">{section.title}</h2>
                <div className="space-y-4 text-muted-foreground">
                  {section.content.map((paragraph) => (
                    <p key={paragraph.slice(0, 40)}>{paragraph}</p>
                  ))}
                </div>
              </FadeIn>
            ))}
          </div>

          <FadeIn className="mt-16 pt-8 border-t border-border-subtle">
            <h2 className="text-headline mb-4">Questions</h2>
            <p className="text-muted-foreground">
              For questions about these terms, contact us at{" "}
              <a href={`mailto:${siteConfig.email}`} className="text-primary hover:underline">
                {siteConfig.email}
              </a>
              . See also our{" "}
              <Link href="/privacy" className="text-primary hover:underline">
                Privacy Policy
              </Link>
              .
            </p>
          </FadeIn>
        </div>
      </section>
    </>
  );
}
