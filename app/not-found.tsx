import Link from "next/link";
import { ArrowLeft, Home } from "lucide-react";
import { Button } from "@/components/ui/button";
import { constructMetadata } from "@/lib/seo/metadata";

export const metadata = constructMetadata({
  title: "Page Not Found",
  description: "The page you're looking for doesn't exist.",
  noIndex: true,
});

export default function NotFound() {
  return (
    <section className="flex min-h-[80vh] items-center justify-center section-padding">
      <div className="container-narrow text-center">
        <p className="text-display-xl text-muted-foreground/20 font-light">404</p>
        <h1 className="text-display-md mt-4">This page doesn&apos;t exist</h1>
        <p className="text-body-lg text-muted-foreground mt-4 max-w-md mx-auto">
          The page you&apos;re looking for may have been moved, deleted, or never existed in the first place.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <Button asChild magnetic>
            <Link href="/">
              <Home className="h-4 w-4" />
              Back to home
            </Link>
          </Button>
          <Button asChild variant="outline">
            <Link href="/contact">
              <ArrowLeft className="h-4 w-4" />
              Contact us
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
