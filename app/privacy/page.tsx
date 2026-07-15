import type { Metadata } from "next";
import Link from "next/link";
import { constructMetadata } from "@/lib/seo/metadata";
import { PageHeader } from "@/components/layout/page-header";
import { FadeIn } from "@/components/animations/fade-in";
import { siteConfig } from "@/constants/site";

export const metadata: Metadata = constructMetadata({
  title: "Privacy Policy",
  description: "How Godwin Donue Laroco collects, uses, and protects your personal information.",
  canonical: "/privacy",
});

const sections = [
  {
    title: "Information we collect",
    content: [
      "We collect information you provide directly — such as your name, email address, company name, and project details when you submit our contact form or subscribe to our newsletter.",
      "We automatically collect certain technical information when you visit our website, including your IP address, browser type, device information, and pages viewed. This data helps us understand how visitors use our site and improve the experience.",
    ],
  },
  {
    title: "How we use your information",
    content: [
      "We use the information we collect to respond to your inquiries, deliver our services, send newsletter updates (with your consent), and improve our website and offerings.",
      "We do not sell your personal information to third parties. We may share data with service providers who assist in operating our website and conducting our business, subject to confidentiality agreements.",
    ],
  },
  {
    title: "Cookies and analytics",
    content: [
      "Our website uses essential cookies to ensure proper functionality. We may use privacy-respecting analytics tools to understand aggregate traffic patterns without tracking individual users across sites.",
      "You can control cookie preferences through your browser settings. Disabling certain cookies may affect website functionality.",
    ],
  },
  {
    title: "Data retention and security",
    content: [
      "We retain personal information only as long as necessary to fulfill the purposes outlined in this policy, unless a longer retention period is required by law.",
      "We implement appropriate technical and organizational measures to protect your data against unauthorized access, alteration, disclosure, or destruction.",
    ],
  },
  {
    title: "Your rights",
    content: [
      "Depending on your location, you may have the right to access, correct, delete, or port your personal data, and to withdraw consent for marketing communications at any time.",
      "To exercise these rights, contact us at the email address below. We will respond to your request within 30 days.",
    ],
  },
  {
    title: "Changes to this policy",
    content: [
      "We may update this privacy policy from time to time. We will notify you of material changes by posting the updated policy on this page with a revised effective date.",
      "Your continued use of our website after changes are posted constitutes acceptance of the updated policy.",
    ],
  },
];

export default function PrivacyPage() {
  return (
    <>
      <PageHeader
        overline="Legal"
        title="Privacy Policy"
        description="Last updated: January 1, 2026"
      />

      <section className="section-padding pt-0">
        <div className="container-narrow">
          <FadeIn className="mb-12">
            <p className="text-body-lg text-muted-foreground">
              {siteConfig.name} (&ldquo;we,&rdquo; &ldquo;us,&rdquo; or &ldquo;our&rdquo;) respects your privacy.
              This policy describes how we handle personal information collected through{" "}
              <Link href={siteConfig.url} className="text-primary hover:underline">
                {siteConfig.url.replace("https://", "")}
              </Link>{" "}
              and related communications.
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
            <h2 className="text-headline mb-4">Contact us</h2>
            <p className="text-muted-foreground">
              Questions about this privacy policy? Email us at{" "}
              <a href={`mailto:${siteConfig.email}`} className="text-primary hover:underline">
                {siteConfig.email}
              </a>
              .
            </p>
          </FadeIn>
        </div>
      </section>
    </>
  );
}
