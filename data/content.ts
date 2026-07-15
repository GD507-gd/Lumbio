import type {
  BlogPost,
  CaseStudy,
  FAQItem,
  JobListing,
  PricingPlan,
  Product,
  Project,
  Service,
  Stat,
  TeamMember,
  Testimonial,
} from "@/types";

export const stats: Stat[] = [
  { label: "New business launch", value: 1 },
  { label: "Services offered", value: 12 },
  { label: "Startup focus", value: 100, suffix: "%" },
  { label: "First-client openings", value: 1 },
];

export const services: Service[] = [
  {
    id: "ux",
    title: "UI/UX Development",
    description:
      "Modern interfaces designed to make business tools simpler, clearer, and easier to use.",
    icon: "palette",
    features: [
      "Wireframes & flows",
      "Modern UI design",
      "Accessibility-ready layouts",
      "User-friendly experiences",
    ],
  },
  {
    id: "frontend",
    title: "Frontend Development",
    description:
      "Responsive web applications built with performance, clarity, and business usability in mind.",
    icon: "code",
    features: [
      "Responsive web interfaces",
      "Modern frameworks",
      "Fast-loading pages",
      "Clean component architecture",
    ],
  },
  {
    id: "backend",
    title: "Backend Development",
    description:
      "Secure and dependable backend systems for data handling, business rules, and integrations.",
    icon: "server",
    features: [
      "Secure APIs",
      "Database architecture",
      "Business logic",
      "System integrations",
    ],
  },
  {
    id: "systems",
    title: "Custom Business Systems",
    description:
      "Tailored software solutions for POS, ordering, payments, bookkeeping, cashier management, inventory, appointments, and automation.",
    icon: "compass",
    features: [
      "POS & ordering systems",
      "Payments & bookkeeping",
      "Inventory management",
      "Automation workflows",
    ],
  },
];

export const products: Product[] = [
  {
    id: "lumen",
    name: "Lumen",
    tagline: "Design collaboration, reimagined",
    description:
      "A real-time design platform that bridges the gap between creative vision and engineering reality.",
    image: "/images/products/lumen.jpg",
    category: "Design Tools",
    features: ["Live collaboration", "Version control", "Design tokens", "Figma sync"],
    href: "/products/lumen",
  },
  {
    id: "pulse",
    name: "Pulse",
    tagline: "Analytics that illuminate",
    description:
      "Privacy-first analytics with beautiful dashboards and actionable insights for product teams.",
    image: "/images/products/pulse.jpg",
    category: "Analytics",
    features: ["Real-time data", "Custom events", "Privacy compliant", "Team dashboards"],
    href: "/products/pulse",
  },
  {
    id: "atlas",
    name: "Atlas",
    tagline: "Your product's command center",
    description:
      "Unified project management that adapts to how your team actually works.",
    image: "/images/products/atlas.jpg",
    category: "Productivity",
    features: ["Kanban & timeline", "Integrations", "Automations", "Reporting"],
    href: "/products/atlas",
  },
];

export const projects: Project[] = [];

export const caseStudies: CaseStudy[] = [];

export const testimonials: Testimonial[] = [];

export const pricingPlans: PricingPlan[] = [
  {
    id: "starter-website",
    name: "Starter Website",
    description: "A polished website for a new business or personal brand.",
    price: 8000,
    period: "project",
    features: [
      "Modern landing page",
      "Responsive design",
      "Basic contact form",
      "Fast turnaround",
    ],
    cta: "Request a quote",
  },
  {
    id: "business-website",
    name: "Business Website",
    description: "A more complete web presence with multiple sections and stronger conversion flow.",
    price: 18000,
    period: "project",
    features: [
      "Multi-page website",
      "Service pages",
      "SEO-friendly structure",
      "Optional CMS setup",
    ],
    highlighted: true,
    cta: "Book a consultation",
  },
  {
    id: "booking-system",
    name: "Booking System",
    description: "Appointment booking software with scheduling and client intake capabilities.",
    price: 18000,
    period: "project",
    features: [
      "Appointment scheduling",
      "Client details capture",
      "Email notification setup",
      "Calendar-ready workflow",
    ],
    cta: "Discuss your needs",
  },
  {
    id: "inventory-system",
    name: "Inventory System",
    description: "Inventory management tools for stores, warehouses, or operations-driven businesses.",
    price: 25000,
    period: "project",
    features: [
      "Stock tracking",
      "Product management",
      "Reports & summaries",
      "Simple admin controls",
    ],
    cta: "Discuss your needs",
  },
  {
    id: "ordering-system",
    name: "Ordering System",
    description: "Online or internal ordering flows built for transactions and business efficiency.",
    price: 30000,
    period: "project",
    features: [
      "Order capture",
      "Payment integration",
      "Order tracking",
      "Admin dashboard",
    ],
    cta: "Discuss your needs",
  },
  {
    id: "pos-system",
    name: "POS System",
    description: "Point-of-sale software for retail and service environments with transaction support.",
    price: 35000,
    period: "project",
    features: [
      "Sales transactions",
      "Product selection",
      "Receipt workflow",
      "User permissions",
    ],
    cta: "Discuss your needs",
  },
  {
    id: "business-management",
    name: "Business Management System",
    description: "A broader business platform covering operations, finance, and process automation.",
    price: 60000,
    period: "project",
    features: [
      "Multi-module workflows",
      "Custom dashboards",
      "Business automation",
      "Scalable architecture",
    ],
    cta: "Discuss your needs",
  },
  {
    id: "enterprise",
    name: "Enterprise Solutions",
    description: "Large-scale or highly customized systems tailored to complex business requirements.",
    price: 0,
    period: "project",
    features: [
      "Custom quote",
      "Advanced integrations",
      "Detailed planning",
      "Long-term support",
    ],
    cta: "Request a custom quote",
  },
];

export const team: TeamMember[] = [
  {
    id: "1",
    name: "Godwin Donue Laroco",
    role: "Developer / Founder",
    bio: "Software developer based in the Philippines focused on building modern, efficient business systems.",
    image: "/images/team/godwin.jpg",
  },
];

export const jobs: JobListing[] = [
  {
    id: "1",
    title: "Senior Product Designer",
    department: "Design",
    location: "San Francisco, CA",
    type: "full-time",
    description:
      "Lead design for flagship client projects. 5+ years experience with complex product ecosystems.",
  },
  {
    id: "2",
    title: "Frontend Engineer",
    department: "Engineering",
    location: "Remote",
    type: "remote",
    description:
      "Build performant, accessible interfaces with React and Next.js. Motion and 3D experience a plus.",
  },
  {
    id: "3",
    title: "Design Technologist",
    department: "Engineering",
    location: "San Francisco, CA",
    type: "full-time",
    description:
      "Bridge design and engineering with prototyping tools, design systems, and creative coding.",
  },
];

export const faqs: FAQItem[] = [
  {
    id: "1",
    question: "What types of projects does Lumbio take on?",
    answer:
      "We partner with ambitious teams on digital products — from early-stage MVPs to enterprise platform redesigns. Our sweet spot is teams who value craft and are ready to invest in quality.",
    category: "General",
  },
  {
    id: "2",
    question: "How long does a typical engagement last?",
    answer:
      "Most projects run 8–16 weeks depending on scope. We offer flexible engagement models including project-based, retainer, and embedded team arrangements.",
    category: "General",
  },
  {
    id: "3",
    question: "Do you work with startups or only enterprise clients?",
    answer:
      "Both. We've helped seed-stage startups define their first product and Fortune 500 companies modernize legacy platforms. What matters is alignment on quality and vision.",
    category: "General",
  },
  {
    id: "4",
    question: "What's included in your design process?",
    answer:
      "Every engagement includes discovery research, user testing, iterative design, and a comprehensive handoff with documentation. We also build design systems that scale with your product.",
    category: "Process",
  },
  {
    id: "5",
    question: "Can you work with our existing engineering team?",
    answer:
      "Absolutely. We frequently embed with in-house teams, providing design expertise while your engineers maintain codebase ownership. We adapt to your workflow.",
    category: "Process",
  },
  {
    id: "6",
    question: "How do you handle project pricing?",
    answer:
      "We offer transparent, fixed-price packages for defined scopes and custom quotes for larger engagements. All pricing is discussed upfront with no hidden fees.",
    category: "Pricing",
  },
  {
    id: "7",
    question: "What technologies do you specialize in?",
    answer:
      "Our engineering team works primarily with React, Next.js, TypeScript, and modern cloud infrastructure. We choose tools based on project needs, not preferences.",
    category: "Technical",
  },
  {
    id: "8",
    question: "Do you offer ongoing support after launch?",
    answer:
      "Yes. We provide post-launch support packages including monitoring, iteration sprints, and dedicated retainer arrangements for teams who want a long-term partner.",
    category: "Support",
  },
];

export const blogPosts: BlogPost[] = [
  {
    slug: "the-art-of-restraint",
    title: "The Art of Restraint in Product Design",
    excerpt:
      "Why the most powerful designs are often the ones that remove rather than add — and how to practice intentional subtraction.",
    content: `
Design is often misunderstood as decoration — the act of making things beautiful. But the designers who create work that endures understand a deeper truth: the most impactful design decisions are removals, not additions.

When we began redesigning Meridian Finance's banking experience, our first sprint wasn't about new features. It was about auditing every screen, every interaction, every word of copy — and asking a single question: does this earn its place?

We removed 34% of the original interface. Navigation items consolidated from twelve to five. Onboarding steps dropped from nine to three. The result wasn't a simpler app — it was a more capable one. Users reported feeling more in control, not less.

This principle of restraint extends beyond UI. In our design systems work, we establish constraints early: limited color palettes, defined spacing scales, restricted type sizes. These boundaries don't limit creativity — they channel it.

The teams we admire most — whether building hardware or software — share this discipline. They understand that every element on screen competes for attention, and that the user's cognitive budget is finite.

Practicing restraint requires confidence. It means trusting that whitespace communicates luxury, that a single well-crafted animation conveys more than a page of transitions, and that saying no to a feature request might be the most valuable design decision you make.

At Lumbio, restraint isn't a style choice. It's a philosophy that shapes every engagement, every prototype, every line of code.
    `.trim(),
    coverImage: "/images/blog/restraint.jpg",
    author: {
      name: "Yuki Tanaka",
      role: "Design Director",
      avatar: "/images/team/yuki.jpg",
    },
    publishedAt: "2025-11-12",
    tags: ["Design", "Philosophy", "Process"],
    readingTime: 6,
    featured: true,
  },
  {
    slug: "performance-as-craft",
    title: "Performance Is a Design Decision",
    excerpt:
      "Speed isn't just an engineering metric — it's a fundamental part of how users perceive quality and trust.",
    content: `
When a page takes four seconds to load, users don't think "this server needs optimization." They think "this company doesn't care about me."

Performance is perception. A 100ms delay in response time can reduce conversion by 7%. A site that loads in under two seconds feels premium; one that takes five feels broken — regardless of how beautiful the design is.

At Lumbio, performance reviews happen alongside design critiques. We measure Largest Contentful Paint the way we measure type hierarchy. We treat Cumulative Layout Shift as seriously as color contrast.

Our engineering standards include aggressive code splitting, image optimization with next/image, font subsetting, and prefetching strategies that make navigation feel instantaneous. But the cultural shift matters more than the tooling: every team member, designer included, understands that a gorgeous interface that stutters has failed.

We recently launched Solace Health's telehealth platform with a Lighthouse performance score of 98 and a First Contentful Paint under 0.8 seconds. Patients in rural areas with limited bandwidth could access care without friction. That's not engineering heroics — it's design empathy made measurable.

The best product teams treat performance budgets like design budgets: allocated, tracked, and defended. Because in the end, the fastest experience is the one that respects someone's time.
    `.trim(),
    coverImage: "/images/blog/performance.jpg",
    author: {
      name: "Lucas Bergström",
      role: "Head of Engineering",
      avatar: "/images/team/lucas.jpg",
    },
    publishedAt: "2025-10-28",
    tags: ["Engineering", "Performance", "UX"],
    readingTime: 5,
    featured: true,
  },
  {
    slug: "building-design-systems-that-scale",
    title: "Building Design Systems That Actually Scale",
    excerpt:
      "Most design systems fail not from lack of components, but from lack of governance and adoption strategy.",
    content: `
Every growing product team eventually faces the design system question. The conversation usually starts with "we need consistency" and ends with a Figma library that nobody uses.

After building design systems for dozens of clients, we've identified the pattern: systems fail at the organizational layer, not the component layer.

The technical work — tokens, components, documentation — is the easy part. The hard part is getting thirty engineers and twelve designers to actually use the system when deadlines loom and shortcuts tempt.

Our approach starts with adoption, not architecture. We embed with teams for the first month, pair on real features using the system, and iterate based on friction points. We measure success by pull requests that reference system components, not by the number of variants in a Figma file.

Governance is equally critical. We establish a small design system council with representatives from design, engineering, and product. They meet biweekly to review proposals, deprecate unused patterns, and maintain a public changelog.

The result? Teams ship faster, not slower. New designers onboard in days instead of weeks. Brand consistency becomes automatic rather than enforced.

A design system isn't a deliverable — it's infrastructure. Treat it with the same seriousness you'd treat your database schema, and it will compound in value for years.
    `.trim(),
    coverImage: "/images/blog/design-systems.jpg",
    author: {
      name: "Amara Okafor",
      role: "Founder & Creative Director",
      avatar: "/images/team/amara.jpg",
    },
    publishedAt: "2025-09-15",
    tags: ["Design Systems", "Process", "Scale"],
    readingTime: 7,
  },
  {
    slug: "accessibility-beyond-compliance",
    title: "Accessibility Beyond Compliance",
    excerpt:
      "WCAG conformance is the floor, not the ceiling. True accessibility means designing for human diversity in all its forms.",
    content: `
Accessibility is often treated as a checkbox — an audit before launch, a few ARIA labels, a contrast ratio fix. This compliance-first mindset produces products that pass tests but fail people.

True accessibility starts in research. When we designed Solace Health's patient portal, we conducted sessions with users who had motor impairments, low vision, and cognitive differences. Their feedback reshaped fundamental flows — not as accommodations, but as improvements for everyone.

Keyboard navigation isn't a feature; it's a first-class interaction model. Screen reader support isn't an afterthought; it's part of the design critique process. Reduced motion preferences inform our animation strategy from day one.

We follow WCAG 2.1 AA as a baseline, then push further. We test with VoiceOver, NVDA, and TalkBack. We verify focus management in modals, ensure form errors are announced properly, and design touch targets that work for every hand.

The business case is clear: 1.3 billion people worldwide live with significant disability. Accessible products reach more users, rank better in search, and face lower legal risk. But the moral case is simpler — if your product isn't usable by everyone, it isn't finished.

Accessibility isn't a department or a phase. It's a value that inflects every decision, from color selection to animation timing to content structure.
    `.trim(),
    coverImage: "/images/blog/accessibility.jpg",
    author: {
      name: "Yuki Tanaka",
      role: "Design Director",
      avatar: "/images/team/yuki.jpg",
    },
    publishedAt: "2025-08-22",
    tags: ["Accessibility", "Inclusive Design", "WCAG"],
    readingTime: 6,
  },
];

export const timeline = [
  {
    year: "2026",
    title: "Startup journey begins",
    description: "This year marks the launch of a focused portfolio built around practical software, clear communication, and dependable delivery.",
  },
  {
    year: "2026",
    title: "First client work",
    description: "I am preparing to take on early projects that improve operations through custom websites, business systems, and automation.",
  },
];

export const clientLogos = [
  "Meridian", "Solace", "Verdant", "Nexus", "Orbit", "Forge",
  "Axiom", "Helix", "Prism", "Catalyst", "Ember", "Flux",
];
