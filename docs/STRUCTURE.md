# Project Structure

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
│   │   └── ui/                    # Radix-based UI primitives
│   │       ├── skeleton.tsx       # Loading skeleton
│   │       ├── toast.tsx          # Radix toast (future use)
│   │       ├── toaster.tsx        # Radix toaster (future use)
│   │       ├── sonner.tsx         # Sonner toast wrapper (active)
│   │       ├── lightbox.tsx       # CV lightbox modal
│   │       ├── tab-nav.tsx        # Tab navigation
│   │       ├── FilterToolbar.tsx  # Search + filter + sort bar
│   │       ├── pagination.tsx     # Pagination component
│   │       └── ...                # Other shadcn/ui components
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
│   │   │   ├── index.tsx
│   │   │   └── components/
│   │   │       ├── HeroSection.tsx
│   │   │       ├── StatsSection.tsx
│   │   │       ├── SkillsSection.tsx
│   │   │       ├── ServicesSection.tsx
│   │   │       ├── FeaturedProjects.tsx
│   │   │       ├── ExperienceSection.tsx
│   │   │       ├── ProfileSidebar.tsx
│   │   │       └── ChatWidget.tsx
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
│   │       ├── home.en.ts / home.ar.ts
│   │       ├── projects.en.ts / projects.ar.ts
│   │       ├── blog.en.ts / blog.ar.ts
│   │       ├── education.en.ts / education.ar.ts
│   │       ├── contact.en.ts / contact.ar.ts
│   │       ├── footer.en.ts / footer.ar.ts
│   │       ├── nav.en.ts / nav.ar.ts
│   │       ├── common.en.ts / common.ar.ts
│   │       └── shared.en.ts / shared.ar.ts
│   │
│   ├── types/                     # TypeScript type declarations
│   │   └── framer-motion.d.ts
│   │
│   ├── App.tsx                    # Root app — theme, lang, router, lazy pages
│   └── main.tsx                   # React DOM entry point
│
├── index.html                     # HTML shell with SEO meta + PWA tags
├── vite.config.ts                 # Vite + PWA + Tailwind config
├── tsconfig.json                  # TypeScript config
├── package.json
└── docs/                          # Project documentation
```
