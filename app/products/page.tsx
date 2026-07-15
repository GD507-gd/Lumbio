import type { Metadata } from "next";
import Link from "next/link";
import { constructMetadata } from "@/lib/seo/metadata";
import { PageHeader } from "@/components/layout/page-header";
import { FadeIn, StaggerContainer, StaggerItem } from "@/components/animations/fade-in";
import { CTASection } from "@/components/sections/shared";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { cms } from "@/lib/cms";
import { ArrowRight, Check } from "lucide-react";

export const metadata: Metadata = constructMetadata({
  title: "Products",
  description:
    "Software products and systems built to support business workflows, operations, and modern digital experiences.",
  canonical: "/products",
});

export default async function ProductsPage() {
  const products = await cms.getProducts();

  return (
    <>
      <PageHeader
        overline="Products"
        title="Tools built for practical business use"
        description="Software products and systems designed to simplify workflows, improve usability, and support daily operations."
      />

      <section className="section-padding pt-0">
        <div className="container-wide">
          <StaggerContainer className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {products.map((product) => (
              <StaggerItem key={product.id}>
                <Card className="group h-full overflow-hidden border-0 bg-surface-1">
                  <div className="relative aspect-[16/10] overflow-hidden bg-gradient-to-br from-accent-blue/20 to-accent-purple/20">
                    <div className="absolute inset-0 flex items-center justify-center text-5xl font-light text-muted-foreground/30 transition-transform duration-700 group-hover:scale-105">
                      {product.name.charAt(0)}
                    </div>
                  </div>
                  <CardContent className="p-6">
                    <Badge variant="outline" className="mb-3">
                      {product.category}
                    </Badge>
                    <h2 className="text-headline">{product.name}</h2>
                    <p className="text-sm text-primary mt-1">{product.tagline}</p>
                    <p className="text-sm text-muted-foreground mt-3">{product.description}</p>
                    <ul className="mt-5 flex flex-col gap-2">
                      {product.features.map((feature) => (
                        <li key={feature} className="flex items-center gap-2 text-sm">
                          <Check className="h-3.5 w-3.5 text-primary shrink-0" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                    <Button asChild variant="outline" className="w-full mt-6" magnetic>
                      <Link href={product.href}>
                        Learn more
                        <ArrowRight className="h-4 w-4" />
                      </Link>
                    </Button>
                  </CardContent>
                </Card>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      <section className="section-padding bg-surface-1">
        <div className="container-wide">
          <FadeIn className="max-w-2xl mx-auto text-center">
            <p className="text-overline mb-3">Built with purpose</p>
            <h2 className="text-display-md mb-4">Focused on reliable business workflows</h2>
            <p className="text-body text-muted-foreground">
              These tools are created to support everyday operations with clear functionality, dependable structure, and practical features that teams can use immediately.
            </p>
          </FadeIn>
        </div>
      </section>

      <CTASection />
    </>
  );
}
