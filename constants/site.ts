export const siteConfig = {
  name: "Lumbio",
  tagline: "Portfolio of Godwin Donue Laroco",
  description:
    "Lumbio is the portfolio website of Godwin Donue Laroco, a software developer based in the Philippines building practical business systems and digital experiences.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://laroco.dev",
  ogImage: "/og-default.jpg",
  creator: "Godwin Donue Laroco",
  email: "hello@laroco.dev",
  phone: "+63 917 123 4567",
  address: "Philippines",
  social: {
    linkedin: "https://www.linkedin.com/",
    github: "https://github.com/",
  },
} as const;

export type SiteConfig = typeof siteConfig;
