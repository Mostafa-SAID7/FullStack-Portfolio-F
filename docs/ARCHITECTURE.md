# Architecture & Technical Reference

This document provides deep technical details about the structure, technology stack, design system, and data models of the portfolio application.

---

## 1. Project Structure

```
portfolio/
├── public/                        # Static assets served as-is
│   ├── attachments/               # Profile photo, signature image
│   ├── icons/                     # Skill icons (svg/png)
│   ├── projects/                  # Project screenshot images
│   ├── favicon.svg                # SVG favicon (primary)
│   ├── favicon-16x16.png          # PNG favicon fallback
│   ├── favicon-32x32.png          # PNG favicon fallback
│   ├── apple-touch-icon.png       # iOS home screen icon (180×180)
│   ├── pwa-192.png                # PWA icon
│   ├── pwa-512.png                # PWA icon + maskable
│   ├── robots.txt                 # Search engine crawl rules
│   └── sitemap.xml                # XML sitemap for SEO
│
├── src/
│   ├── components/
│   │   ├── layout/                # App-wide layout components
│   │   │   ├── Layout.tsx         # Root layout (Navbar + main + Footer)
│   │   │   ├── Navbar.tsx         # Top navigation bar
│   │   │   ├── Footer.tsx         # Site footer
│   │   │   ├── PageHeader.tsx     # Reusable page title block
│   │   │   └── SignatureSection.tsx # Author signature card
│   │   └── ui/                    # Radix-based UI primitives (shadcn/ui)
│   │
│   ├── data/                      # Static data (source of truth)
│   │   ├── personal.ts            # Name, bio, socials, stats
│   │   ├── projects.ts            # Projects array + features/changelog
│   │   ├── blog.ts                # Blog posts array
│   │   ├── experience.ts          # Work experience
│   │   ├── education.ts           # Education timeline
│   │   ├── skills.ts              # Skills list
│   │   ├── services.ts            # Services offered
│   │   └── index.ts               # Re-exports all data
│   │
│   ├── hooks/                     # Custom React hooks
│   │   ├── use-translation.ts     # i18n hook (t, getLocalized, isRTL)
│   │   ├── use-seo.ts             # Per-page SEO (title, meta, OG)
│   │   ├── use-typewriter.ts      # Typewriter animation hook
│   │   └── use-toast.ts           # Radix toast hook (future use)
│   │
│   ├── lib/
│   │   ├── utils.ts               # cn() utility (clsx + tailwind-merge)
│   │   └── i18n-utils.ts          # Localization helpers
│   │
│   ├── pages/
│   │   ├── home/                  # Home page
│   │   ├── projects/              # Projects overview page
│   │   ├── projects-all/          # All projects grid/list
│   │   ├── project-detail/        # Single project detail
│   │   ├── blog/                  # Blog listing
│   │   ├── education/             # Education timeline
│   │   ├── contact/               # Contact form + map
│   │   └── not-found.tsx          # 404 page
│   │
│   ├── translations/              # i18n translation files
│   │   ├── index.ts               # TranslationKeys type + i18n instance
│   │   ├── en.ts                  # English root (assembles page files)
│   │   ├── ar.ts                  # Arabic root (assembles page files)
│   │   └── pages/                 # Per-page translation files
│   │
│   ├── App.tsx                    # Root app — theme, lang, router, lazy pages
│   └── main.tsx                   # React DOM entry point
│
├── index.html                     # HTML shell with SEO meta + PWA tags
├── vite.config.ts                 # Vite + PWA + Tailwind config
├── tsconfig.json                  # TypeScript config
└── package.json
```

---

## 2. Technologies

### Core
| Technology | Version | Purpose |
|------------|---------|---------|
| React | 19.1.0 | UI framework |
| TypeScript | 5.9 | Type safety |
| Vite | 7.3 | Build tool & dev server |
| Tailwind CSS | v4 | Utility-first styling |
| Wouter | 3.9 | Lightweight client-side routing |

### UI & Animation
| Technology | Version | Purpose |
|------------|---------|---------|
| Framer Motion | 11 | Page & component animations |
| Radix UI | various | Accessible headless UI primitives |
| Lucide React | 0.545 | Icon library |
| shadcn/ui | — | Pre-built component patterns on Radix |
| Sonner | 2.0 | Toast notifications (active) |
| Embla Carousel | 8.6 | Carousel/slider |
| Recharts | 2.15 | Charts (project analytics panels) |
| cmdk | 1.1 | Command palette |
| Vaul | 1.1 | Drawer component |

### Forms & Validation
| Technology | Version | Purpose |
|------------|---------|---------|
| React Hook Form | 7.71 | Form state management |
| Zod | 3.25 | Schema validation |
| @hookform/resolvers | 3.10 | RHF + Zod integration |

### PWA & Performance
| Technology | Version | Purpose |
|------------|---------|---------|
| vite-plugin-pwa | 1.2 | PWA manifest + service worker |
| workbox-window | 7.4 | Workbox SW client |
| React.lazy + Suspense | — | Route-level code splitting |
| React.memo | — | Component memoization |

---

## 3. Styles & Design System

### Stack
- **Tailwind CSS v4** — utility-first, configured via `@tailwindcss/vite` plugin
- **CSS custom properties** — all colors defined as HSL variables
- **tw-animate-css** — extended animation utilities
- **class-variance-authority (CVA)** — component variant management
- **clsx + tailwind-merge** — safe conditional class merging via `cn()`

### Color Palette
All colors are CSS variables defined in the global stylesheet:
| Variable | Usage |
|----------|-------|
| `--primary` | Brand red (`hsl(0 84% 47%)` = `#dc2626`) |
| `--background` | Page background |
| `--foreground` | Primary text |
| `--muted-foreground` | Secondary text |
| `--border` | Borders and dividers |
| `--secondary` | Card backgrounds, secondary surfaces |
| `--card` | Card background |
| `--primary-foreground` | Text on primary color |

Dark mode is applied via the `.dark` class on `<html>`.

### Component Patterns
**Glass Panel**
```css
.glass-panel {
  border: 1px solid hsl(var(--border));
  border-radius: 1rem;
  backdrop-filter: blur(8px);
}
```

**Card Hover**
```css
.card-hover {
  transition: transform 0.2s, box-shadow 0.2s;
}
.card-hover:hover {
  transform: translateY(-4px);
}
```

### RTL Support
When Arabic is active (`lang === 'ar'`):
- `document.documentElement.dir = 'rtl'`
- Components use `isRTL` from `useTranslation()` to conditionally apply `flex-row-reverse`, `text-right`, etc.
- Sidebar switches from `right` to `left` fixed positioning

---

## 4. Data Models (ERD)

This is a static site — all data is defined in TypeScript files under `src/data/`. There is no database.

```typescript
Project {
  id:              number
  slug:            string          // URL slug (/projects/:slug)
  title:           LocalizedString
  description:     LocalizedString
  longDescription: LocalizedString
  tech:            string[]
  techStack: { frontend: string[], backend: string[], devops: string[] }
  categories:      LocalizedString[]
  status:          LocalizedString
  year:            string
  phase:           LocalizedString
  type:            LocalizedString
  githubUrl:       string
  liveUrl:         string
  image:           string          // path relative to public/
  gallery:         string[]
  featured:        boolean
  badge?:          "Trending" | "Featured" | "Latest"
  likes:           number
  views:           number
  comments:        number
}

BlogPost {
  id:        number
  title:     LocalizedString
  excerpt:   LocalizedString
  content:   LocalizedString
  date:      string
  readTime:  string
  tags:      string[]
  source:    "Dev.to" | "Medium"
  sourceUrl: string
}

Experience {
  id:      number
  title:   LocalizedString
  company: LocalizedString
  period:  string
  tags:    string[]
  isNew:   boolean
}

Education {
  id:          number
  degree:      LocalizedString
  institution: LocalizedString
  year:        string
  description: LocalizedString
  skills:      LocalizedString
  icon:        "graduation-cap" | "book" | "code"
}

Reference {
  id:     number
  name:   LocalizedString
  title:  LocalizedString
  text:   LocalizedString
  avatar: string
}

Skill {
  name:    LocalizedString
  iconKey: string
}

Service {
  title:       LocalizedString
  description: LocalizedString
}

LocalizedString {
  en: string
  ar: string
}
```
