import type { Metadata } from "next";
import Link from "next/link";
import { constructMetadata } from "@/lib/seo/metadata";
import { PageHeader } from "@/components/layout/page-header";
import { FadeIn } from "@/components/animations/fade-in";
import { SectionHeader, CTASection } from "@/components/sections/shared";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { cms } from "@/lib/cms";
import { Check, X } from "lucide-react";

export const metadata: Metadata = constructMetadata({
  title: "Pricing",
  description:
    "Transparent startup-friendly pricing for website development, booking systems, ordering systems, POS systems, inventory systems, and business management software.",
  canonical: "/pricing",
});

const comparisonFeatures = [
  { name: "Discovery workshop", starter: true, growth: true, enterprise: true },
  { name: "UX audit & recommendations", starter: true, growth: true, enterprise: true },
  { name: "High-fidelity prototypes", starter: true, growth: true, enterprise: true },
  { name: "Design system foundations", starter: true, growth: true, enterprise: true },
  { name: "Full product design", starter: false, growth: true, enterprise: true },
  { name: "Frontend development", starter: false, growth: true, enterprise: true },
  { name: "Accessibility compliance", starter: false, growth: true, enterprise: true },
  { name: "Performance optimization", starter: false, growth: true, enterprise: true },
  { name: "Full-stack engineering", starter: false, growth: false, enterprise: true },
  { name: "Dedicated team", starter: false, growth: false, enterprise: true },
  { name: "Ongoing support", starter: false, growth: false, enterprise: true },
  { name: "SLA guarantees", starter: false, growth: false, enterprise: true },
];

function FeatureCell({ included }: { included: boolean }) {
  return included ? (
    <Check className="h-5 w-5 text-primary mx-auto" aria-label="Included" />
  ) : (
    <X className="h-5 w-5 text-muted-foreground/40 mx-auto" aria-label="Not included" />
  );
}

export default async function PricingPage() {
  const plans = await cms.getPricingPlans();

  return (
    <>
      <PageHeader
        overline="Pricing"
        title="Startup-friendly pricing for practical software"
        description="Each quote is shaped around your project's complexity, required features, integrations, timeline, and overall scope."
      />

      <section className="section-padding pt-0">
        <div className="container-wide">
          <div className="grid gap-6 md:grid-cols-3">
            {plans.map((plan, i) => (
              <FadeIn key={plan.id} delay={i * 0.1}>
                <Card
                  className={`relative h-full p-8 ${plan.highlighted ? "ring-2 ring-primary shadow-lg" : "border-0 bg-surface-1"}`}
                >
                  {plan.highlighted && (
                    <Badge className="absolute -top-3 left-1/2 -translate-x-1/2">Most popular</Badge>
                  )}
                  <h2 className="text-headline">{plan.name}</h2>
                  <p className="text-sm text-muted-foreground mt-2">{plan.description}</p>
                  <p className="text-display-md mt-6">
                    {plan.price > 0 ? `₱${plan.price.toLocaleString()}` : "Custom"}
                    {plan.price > 0 && <span className="text-caption">/{plan.period}</span>}
                  </p>
                  <ul className="mt-8 flex flex-col gap-3">
                    {plan.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-2 text-sm">
                        <Check className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <Button
                    asChild
                    className="w-full mt-8"
                    variant={plan.highlighted ? "default" : "outline"}
                    magnetic
                  >
                    <Link href="/contact">{plan.cta}</Link>
                  </Button>
                </Card>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding bg-surface-1">
        <div className="container-wide">
          <SectionHeader
            overline="Scope notes"
            title="A realistic starting point"
            description="Final pricing depends on the project's complexity, required features, integrations, timeline, and overall scope."
          />

          <Tabs defaultValue="table" className="max-w-4xl mx-auto">
            <TabsList className="mx-auto flex w-fit">
              <TabsTrigger value="table">Feature comparison</TabsTrigger>
              <TabsTrigger value="faq">Common questions</TabsTrigger>
            </TabsList>

            <TabsContent value="table">
              <div className="overflow-x-auto rounded-2xl border border-border-subtle bg-card">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-border-subtle">
                      <th className="p-4 text-left font-medium">Feature</th>
                      <th className="p-4 text-center font-medium">Starter</th>
                      <th className="p-4 text-center font-medium">Growth</th>
                      <th className="p-4 text-center font-medium">Enterprise</th>
                    </tr>
                  </thead>
                  <tbody>
                    {comparisonFeatures.map((row) => (
                      <tr key={row.name} className="border-b border-border-subtle last:border-0">
                        <td className="p-4 text-muted-foreground">{row.name}</td>
                        <td className="p-4"><FeatureCell included={row.starter} /></td>
                        <td className="p-4"><FeatureCell included={row.growth} /></td>
                        <td className="p-4"><FeatureCell included={row.enterprise} /></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </TabsContent>

            <TabsContent value="faq">
              <div className="space-y-6 max-w-2xl mx-auto">
                {[
                  {
                    q: "Can I customize a package?",
                    a: "Absolutely. Each package is a practical starting point, and the scope can be adjusted to fit your workflow, integrations, and growth plans.",
                  },
                  {
                    q: "Do you offer support after launch?",
                    a: "Yes. I can provide ongoing support for updates, refinements, and future improvements as your system grows.",
                  },
                  {
                    q: "What's the payment structure?",
                    a: "A typical project begins with a clear proposal and milestone-based discussion so the scope, budget, and timeline stay transparent.",
                  },
                ].map((item) => (
                  <div key={item.q}>
                    <h3 className="text-headline mb-2">{item.q}</h3>
                    <p className="text-muted-foreground">{item.a}</p>
                  </div>
                ))}
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </section>

      <CTASection />
    </>
  );
}
