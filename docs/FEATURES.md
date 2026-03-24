# Features

## Internationalization (i18n)
- Full bilingual support: English and Arabic
- RTL layout automatically applied when Arabic is active
- Language toggle persists across navigation
- All UI text, data labels, and page content translated
- Per-page translation files under `src/translations/pages/`

## Theme
- Dark / Light mode toggle
- Theme persists via React context
- CSS variables drive all colors — single source of truth in Tailwind config

## Pages

### Home
- Animated hero with typewriter effect cycling through job titles
- Stats counter section (years, projects, commits, clients)
- Skills grid with icon images
- Services cards with hover animations
- Featured projects (2 cards) with live demo links
- Experience timeline preview
- Fixed profile sidebar (desktop) with social links, terminal card, action buttons
- Chat widget — simulated conversation with auto-replies

### Projects
- Featured projects grid (3 cards)
- Brands ticker marquee
- Work history section with expandable modal
- References section with expandable modal
- Signature section

### All Projects (`/projects/all`)
- Grid and list view toggle
- Search, tag filter, sort (newest/oldest/trending)
- Animated project cards with badge, phase, status
- Pagination

### Project Detail (`/projects/:slug`)
- Full project page with gallery (production screenshots, wireframe, base design, sketch panels)
- Image lightbox
- Like, share (Twitter, LinkedIn, Facebook, WhatsApp, copy link)
- Views and comments count
- Features, Changelog, Updates modals
- Related projects
- Comments section
- Project sidebar (tech stack, links, metadata)

### Blog
- Featured post hero
- Grid / list view toggle
- Search, tag filter, sort
- Article modal with full content
- External link to original source (Dev.to / Medium)
- Pagination

### Education
- Animated vertical timeline
- Degree, institution, year, description, key skills per entry
- RTL-aware layout

### Contact
- Contact form with validation
- Interactive map component
- Signature section

### 404
- Glitch text animation
- Floating orbs background
- Current path display
- Navigation buttons (Home, Back, Projects)
- `noIndex` SEO — excluded from search engines

## SEO
- Per-page dynamic `<title>`, `<meta description>`, `og:*`, `twitter:*`
- `useSEO` hook updates all meta tags on route change
- JSON-LD Person structured data
- `canonical` link per page
- `robots.txt` and `sitemap.xml` in `public/`
- Project detail pages get dynamic OG image from project screenshot

## PWA
- Web app manifest with name, icons, theme color
- Service worker via Workbox (auto-update)
- Precaches all JS, CSS, HTML, images
- Google Fonts cached (CacheFirst, 1 year)
- Installable on desktop and mobile
- Offline-capable

## Performance
- All 7 routes lazy-loaded (`React.lazy` + `Suspense`)
- Skeleton fallback during route load
- `React.memo` on all home sub-components and card components
- `loading="lazy"` on all `<img>` tags
- `useMemo` for filtered/sorted lists in Blog and Projects All
- Code-split chunks per route in production build

## Analytics
- Smartlook session recording and heatmaps (EU region)
