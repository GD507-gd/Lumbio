import type { Metadata } from "next";
import { constructMetadata } from "@/lib/seo/metadata";
import { PageHeader } from "@/components/layout/page-header";
import { Newsletter } from "@/components/sections/newsletter";
import { cms } from "@/lib/cms";
import { BlogIndex } from "./blog-index";

export const metadata: Metadata = constructMetadata({
  title: "Blog",
  description:
    "Practical insights on business software, workflow design, delivery, and modern systems from Godwin Donue Laroco.",
  canonical: "/blog",
});

export default async function BlogPage() {
  const [posts, tags] = await Promise.all([cms.getPosts(), cms.getAllTags()]);

  return (
    <>
      <PageHeader
        overline="Blog"
        title="Practical thinking for modern business tools"
        description="Thoughtful notes on software, workflow design, and building useful systems for startups and growing businesses."
      />

      <section className="section-padding pt-0">
        <div className="container-wide">
          <BlogIndex posts={posts} tags={tags} />
        </div>
      </section>

      <Newsletter />
    </>
  );
}
