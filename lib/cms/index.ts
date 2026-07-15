import type { BlogPost, CaseStudy, FAQItem, JobListing, PricingPlan, Product, Project, Testimonial } from "@/types";
import {
  blogPosts,
  caseStudies,
  faqs,
  jobs,
  pricingPlans,
  products,
  projects,
  testimonials,
} from "@/data/content";

export interface CMSProvider {
  getPosts(options?: { tag?: string; sort?: "newest" | "oldest"; limit?: number }): Promise<BlogPost[]>;
  getPost(slug: string): Promise<BlogPost | null>;
  getFeaturedPosts(limit?: number): Promise<BlogPost[]>;
  getProducts(): Promise<Product[]>;
  getProjects(options?: { featured?: boolean }): Promise<Project[]>;
  getProject(slug: string): Promise<Project | null>;
  getCaseStudies(): Promise<CaseStudy[]>;
  getCaseStudy(slug: string): Promise<CaseStudy | null>;
  getTestimonials(): Promise<Testimonial[]>;
  getPricingPlans(): Promise<PricingPlan[]>;
  getFAQs(category?: string): Promise<FAQItem[]>;
  getJobs(): Promise<JobListing[]>;
  getAllTags(): Promise<string[]>;
}

class MockCMSProvider implements CMSProvider {
  async getPosts(options?: { tag?: string; sort?: "newest" | "oldest"; limit?: number }): Promise<BlogPost[]> {
    let posts = [...blogPosts];
    if (options?.tag) {
      posts = posts.filter((p) => p.tags.includes(options.tag!));
    }
    if (options?.sort === "oldest") {
      posts.sort((a, b) => new Date(a.publishedAt).getTime() - new Date(b.publishedAt).getTime());
    } else {
      posts.sort((a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime());
    }
    if (options?.limit) {
      posts = posts.slice(0, options.limit);
    }
    return posts;
  }

  async getPost(slug: string): Promise<BlogPost | null> {
    return blogPosts.find((p) => p.slug === slug) ?? null;
  }

  async getFeaturedPosts(limit = 2): Promise<BlogPost[]> {
    return blogPosts.filter((p) => p.featured).slice(0, limit);
  }

  async getProducts(): Promise<Product[]> {
    return products;
  }

  async getProjects(options?: { featured?: boolean }): Promise<Project[]> {
    if (options?.featured) return projects.filter((p) => p.featured);
    return projects;
  }

  async getProject(slug: string): Promise<Project | null> {
    return projects.find((p) => p.slug === slug) ?? null;
  }

  async getCaseStudies(): Promise<CaseStudy[]> {
    return caseStudies;
  }

  async getCaseStudy(slug: string): Promise<CaseStudy | null> {
    return caseStudies.find((c) => c.slug === slug) ?? null;
  }

  async getTestimonials(): Promise<Testimonial[]> {
    return testimonials;
  }

  async getPricingPlans(): Promise<PricingPlan[]> {
    return pricingPlans;
  }

  async getFAQs(category?: string): Promise<FAQItem[]> {
    if (category) return faqs.filter((f) => f.category === category);
    return faqs;
  }

  async getJobs(): Promise<JobListing[]> {
    return jobs;
  }

  async getAllTags(): Promise<string[]> {
    const tags = new Set<string>();
    blogPosts.forEach((p) => p.tags.forEach((t) => tags.add(t)));
    return Array.from(tags).sort();
  }
}

export const cms: CMSProvider = new MockCMSProvider();
