import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { constructMetadata, articleJsonLd } from "@/lib/seo/metadata";
import { PageHeader } from "@/components/layout/page-header";
import { FadeIn } from "@/components/animations/fade-in";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { cms } from "@/lib/cms";
import { ArrowLeft } from "lucide-react";
import { BlogComments } from "./blog-comments";

interface BlogPostPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const posts = await cms.getPosts();
  return posts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: BlogPostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = await cms.getPost(slug);

  if (!post) {
    return constructMetadata({ title: "Article Not Found", noIndex: true });
  }

  return constructMetadata({
    title: post.title,
    description: post.excerpt,
    canonical: `/blog/${slug}`,
    type: "article",
    publishedTime: post.publishedAt,
    authors: [post.author.name],
    tags: post.tags,
    image: post.coverImage,
  });
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const post = await cms.getPost(slug);

  if (!post) notFound();

  const paragraphs = post.content.split("\n\n").filter(Boolean);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd(post)) }}
      />

      <PageHeader overline="Blog" title={post.title} description={post.excerpt}>
        <div className="flex flex-wrap items-center gap-4">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-full bg-gradient-to-br from-accent-blue/30 to-accent-purple/30 flex items-center justify-center text-sm font-medium">
              {post.author.name.charAt(0)}
            </div>
            <div>
              <p className="text-sm font-medium">{post.author.name}</p>
              <p className="text-caption">{post.author.role}</p>
            </div>
          </div>
          <span className="text-caption">
            {new Date(post.publishedAt).toLocaleDateString("en-US", {
              month: "long",
              day: "numeric",
              year: "numeric",
            })}
            {" · "}
            {post.readingTime} min read
          </span>
          <Button asChild variant="ghost" size="sm">
            <Link href="/blog">
              <ArrowLeft className="h-4 w-4" />
              All articles
            </Link>
          </Button>
        </div>
        <div className="flex flex-wrap gap-2 mt-4">
          {post.tags.map((tag) => (
            <Badge key={tag} variant="outline">{tag}</Badge>
          ))}
        </div>
      </PageHeader>

      <article className="section-padding pt-0">
        <div className="container-narrow">
          <FadeIn>
            <div className="aspect-[21/9] rounded-3xl bg-gradient-to-br from-accent-blue/20 to-accent-purple/20 mb-12 flex items-center justify-center text-muted-foreground/30 text-4xl font-light">
              {post.title.charAt(0)}
            </div>
          </FadeIn>

          <FadeIn delay={0.1}>
            <div className="prose prose-lg max-w-none space-y-6">
              {paragraphs.map((paragraph) => (
                <p key={paragraph.slice(0, 50)} className="text-body-lg text-muted-foreground leading-relaxed">
                  {paragraph}
                </p>
              ))}
            </div>
          </FadeIn>

          <BlogComments />
        </div>
      </article>
    </>
  );
}
