export interface Author {
  name: string;
  role: string;
  avatar: string;
  bio?: string;
}

export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  coverImage: string;
  author: Author;
  publishedAt: string;
  updatedAt?: string;
  tags: string[];
  readingTime: number;
  featured?: boolean;
}

export interface Product {
  id: string;
  name: string;
  tagline: string;
  description: string;
  image: string;
  category: string;
  features: string[];
  href: string;
}

export interface Service {
  id: string;
  title: string;
  description: string;
  icon: string;
  features: string[];
}

export interface Project {
  id: string;
  slug: string;
  title: string;
  client: string;
  category: string;
  year: string;
  description: string;
  image: string;
  tags: string[];
  featured?: boolean;
}

export interface CaseStudy extends Project {
  challenge: string;
  solution: string;
  results: { label: string; value: string }[];
  gallery: string[];
  testimonial?: Testimonial;
}

export interface Testimonial {
  id: string;
  quote: string;
  author: string;
  role: string;
  company: string;
  avatar: string;
  rating?: number;
}

export interface PricingPlan {
  id: string;
  name: string;
  description: string;
  price: number;
  period: "month" | "project" | "year";
  features: string[];
  highlighted?: boolean;
  cta: string;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  bio: string;
  image: string;
  social?: { platform: string; url: string }[];
}

export interface JobListing {
  id: string;
  title: string;
  department: string;
  location: string;
  type: "full-time" | "contract" | "remote";
  description: string;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category: string;
}

export interface Stat {
  label: string;
  value: number;
  suffix?: string;
  prefix?: string;
}
