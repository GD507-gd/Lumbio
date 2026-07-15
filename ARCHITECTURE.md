# Lumbio — Architecture & Implementation Plan

## Vision

Lumbio is a premium digital product studio website inspired by Apple's design philosophy: clarity, restraint, depth, and motion that serves meaning. Original brand, no Apple assets.

**Positioning:** Craft luminous digital experiences — product design, engineering, and brand systems for ambitious teams.

---

## Tech Stack

| Layer | Choice | Rationale |
|-------|--------|-----------|
| Framework | Next.js 16 (App Router) | RSC, streaming, metadata API, image optimization |
| UI | React 19 + TypeScript | Strict typing, concurrent features |
| Styling | Tailwind CSS v4 | Design tokens via `@theme`, minimal runtime |
| Motion | Framer Motion + GSAP + Lenis | UI micro-interactions, scroll choreography, smooth scroll |
| 3D | React Three Fiber (hero only) | Cinematic hero, dynamically imported |
| Components | Radix + custom Shadcn-style | Accessible primitives, premium styling |
| Content | MDX + mock data layer | CMS-ready adapter pattern |
| Icons | Lucide React | Consistent, lightweight |
| Fonts | Inter + Newsreader (next/font) | Vercel-adjacent clarity + editorial display |
| Deploy | Vercel | Edge, ISR, analytics |

---

## Folder Structure

```
/app                    # App Router pages & layouts
/components
  /ui                   # Primitives (Button, Card, Input, …)
  /animations           # Motion wrappers, scroll triggers
  /layout               # Navbar, Footer, PageShell
  /sections             # Composable page sections
/hooks                  # useLenis, useMediaQuery, useReducedMotion
/lib
  /cms                  # CMS adapter interface + mock provider
  /seo                  # Metadata, JSON-LD, sitemap helpers
  utils.ts              # cn(), formatters
/data                   # Mock content (blog, products, team, …)
/types                  # Shared TypeScript interfaces
/constants              # Site config, nav, design tokens
/styles                 # Global CSS extensions
/public                 # Static assets, OG images
```

---

## Design System

### Color Palette (CSS custom properties)

- **Light:** `--surface-0` #FAFAFA, `--surface-1` #F5F5F7, `--text-primary` #1D1D1F
- **Dark:** `--surface-0` #000000, `--surface-1` #1D1D1F, `--text-primary` #F5F5F7
- **Neutrals:** graphite #424245, soft gray #86868B, border #D2D2D7
- **Accents:** blue #4A7CFF, purple #7C6FD4 (desaturated, never saturated)

### Typography Scale

`display-xl` → `caption` (fluid clamp sizes)

### Spacing

4px base grid: 1–32 scale mapped to Tailwind

### Effects

Glass morphism (`backdrop-blur` + translucent borders), soft layered shadows, 12–24px radius

---

## CMS Adapter Pattern

```typescript
interface CMSProvider {
  getPosts(): Promise<BlogPost[]>
  getPost(slug: string): Promise<BlogPost | null>
  getProducts(): Promise<Product[]>
  // … swappable for Sanity, Contentful, Notion, Supabase
}
```

Mock provider in `/data` implements the interface today.

---

## Animation Strategy

| Type | Tool | Notes |
|------|------|-------|
| Page transitions | Framer Motion `AnimatePresence` | Route-level wrapper |
| Scroll reveals | GSAP ScrollTrigger | Pinned sections, horizontal scroll |
| Smooth scroll | Lenis | Respects `prefers-reduced-motion` |
| Hero 3D | R3F | Dynamic import, no SSR |
| Micro-interactions | Framer Motion | Magnetic buttons, ripple, hover |
| Cursor | Custom hook | Disabled on touch / reduced motion |

---

## Performance Targets

- Dynamic imports for 3D, GSAP, heavy sections
- `next/image` with blur placeholders
- Font subsetting via `next/font`
- Route-level code splitting (automatic)
- Lighthouse 95+ goal

---

## Accessibility (WCAG AA)

- Semantic landmarks (`header`, `main`, `nav`, `footer`)
- Focus-visible rings on all interactive elements
- `prefers-reduced-motion` disables Lenis, GSAP, parallax
- Skip-to-content link
- ARIA on menus, modals, carousels
- Color contrast ≥ 4.5:1 body text

---

## SEO

- Per-page `generateMetadata`
- OpenGraph + Twitter cards
- JSON-LD (Organization, WebSite, Article, FAQ)
- `/sitemap.xml`, `/robots.txt`, `/feed.xml` (RSS)
- Canonical URLs via `metadataBase`

---

## Implementation Phases

1. ✅ Architecture (this document)
2. ✅ Folder structure + dependencies
3. Design system (`globals.css`, tokens, themes)
4. UI primitives + layout shell
5. Home page (cinematic, all sections)
6. Remaining pages (shared section patterns)
7. Animations layer (Lenis, GSAP, 3D hero)
8. Search, command palette, filtering
9. Performance pass (dynamic imports, image audit)
10. Accessibility audit
11. SEO (sitemap, robots, RSS, structured data)
12. Final polish (loading screen, back-to-top, progress bar)

---

## Page Inventory

| Route | Purpose |
|-------|---------|
| `/` | Cinematic landing |
| `/about` | Studio story, team, values |
| `/services` | Service offerings |
| `/products` | Product catalog |
| `/portfolio` | Work gallery |
| `/projects` | Project listings |
| `/case-studies` | Deep-dive case studies |
| `/case-studies/[slug]` | Individual case study |
| `/pricing` | Plans & comparison |
| `/testimonials` | Client stories |
| `/blog` | Articles index with filter/sort |
| `/blog/[slug]` | Article detail + comments UI |
| `/faq` | Accordion FAQ |
| `/contact` | Contact form |
| `/careers` | Open roles |
| `/privacy` | Privacy policy |
| `/terms` | Terms of service |
| `not-found` | Custom 404 |
