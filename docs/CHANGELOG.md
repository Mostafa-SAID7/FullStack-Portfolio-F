# Changelog

All notable changes to this project are documented here.

---

## [Unreleased]

---

## [1.4.0] — 2026-03-24

### Added
- PWA icons regenerated as proper PNG files (red "M" logo, 192×192 and 512×512)
- `apple-touch-icon.png` (180×180) for iOS home screen
- `favicon-32x32.png` and `favicon-16x16.png` PNG fallbacks
- `robots.txt` and `sitemap.xml` in `public/`
- `useSEO` hook — per-page dynamic title, description, OG, Twitter Card, canonical
- JSON-LD Person structured data in `index.html`
- Smartlook session analytics integration
- Full SEO meta tags: `og:url`, `og:site_name`, `og:locale`, `twitter:card`, `twitter:creator`
- Project detail pages get dynamic OG image from project screenshot

### Changed
- `index.html` — complete SEO overhaul with all required meta tags
- Workbox precache limit raised to 5MB to accommodate large project images

---

## [1.3.0] — 2026-03-24

### Added
- `React.lazy()` + `Suspense` for all 7 routes — skeleton fallback during load
- `React.memo` on all home sub-components: HeroSection, StatsSection, SkillsSection, ServicesSection, FeaturedProjects, ExperienceSection, ProfileSidebar, ChatWidget
- `React.memo` on card components: ProjectGridCard, ProjectListCard, ExperienceCard, ReferenceCard
- `loading="lazy"` on all `<img>` tags across the app
- Explicit `width`/`height` on avatar images

### Fixed
- Removed unused `ChevronLeft` import in project-detail
- Removed unused `getLocalized` in ChatWidget

---

## [1.2.0] — 2026-03-23

### Added
- PWA setup via `vite-plugin-pwa` and Workbox
- Web app manifest with icons, theme color, display mode
- Google Fonts runtime caching (CacheFirst, 1 year)
- Service worker auto-update on deploy

---

## [1.1.0] — 2026-03-23

### Added
- Split translations into per-page files under `src/translations/pages/`
- `SignatureSection` moved to `src/components/layout/` (was `src/components/ui/`)
- Animated 404 page with glitch text, floating orbs, path badge
- `App.tsx` wired to use the real `NotFoundPage` component

### Fixed
- Duplicate imports in `project-detail/index.tsx`
- `sonner.tsx` rewritten without `next-themes` dependency

---

## [1.0.0] — 2026-03-20

### Added
- Initial portfolio with Home, Projects, All Projects, Project Detail, Blog, Education, Contact pages
- Bilingual EN/AR support with RTL layout
- Dark / Light theme toggle
- Framer Motion animations throughout
- Profile sidebar with terminal card, social links
- Chat widget with auto-replies
- Project gallery with lightbox, wireframe, base design, sketch panels
- Blog with search, filter, sort, article modal
- Education timeline
- Contact form + map
