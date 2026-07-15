export interface NavItem {
  label: string;
  href: string;
  description?: string;
  children?: NavItem[];
}

export const mainNavigation: NavItem[] = [
  {
    label: "Work",
    href: "/portfolio",
    description: "Selected projects and case studies",
    children: [
      { label: "Portfolio", href: "/portfolio", description: "Visual gallery of our finest work" },
      { label: "Projects", href: "/projects", description: "Active and archived engagements" },
      { label: "Case Studies", href: "/case-studies", description: "Deep dives into our process" },
    ],
  },
  {
    label: "Services",
    href: "/services",
    description: "Practical software for modern businesses",
    children: [
      { label: "UI/UX Development", href: "/services#ux", description: "Clear interfaces for everyday business use" },
      { label: "Frontend Development", href: "/services#frontend", description: "Responsive web experiences" },
      { label: "Backend Development", href: "/services#backend", description: "Secure business systems" },
      { label: "Custom Systems", href: "/services#systems", description: "POS, ordering, payments, and automation" },
    ],
  },
  {
    label: "Products",
    href: "/products",
    description: "Tools and platforms we've built",
  },
  {
    label: "Company",
    href: "/about",
    description: "The story and focus behind the business",
    children: [
      { label: "About", href: "/about", description: "The founder and services" },
      { label: "Careers", href: "/careers", description: "Current focus and availability" },
      { label: "Startup Journey", href: "/testimonials", description: "First-client trust and growth" },
      { label: "Blog", href: "/blog", description: "Practical software insights" },
    ],
  },
  {
    label: "Pricing",
    href: "/pricing",
  },
];

export const footerNavigation = {
  work: [
    { label: "Portfolio", href: "/portfolio" },
    { label: "Projects", href: "/projects" },
    { label: "Case Studies", href: "/case-studies" },
  ],
  company: [
    { label: "About", href: "/about" },
    { label: "Careers", href: "/careers" },
    { label: "Blog", href: "/blog" },
    { label: "Contact", href: "/contact" },
  ],
  resources: [
    { label: "Services", href: "/services" },
    { label: "Products", href: "/products" },
    { label: "Pricing", href: "/pricing" },
    { label: "FAQ", href: "/faq" },
  ],
  legal: [
    { label: "Privacy Policy", href: "/privacy" },
    { label: "Terms of Service", href: "/terms" },
  ],
} as const;
