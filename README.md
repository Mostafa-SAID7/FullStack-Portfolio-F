# Mostafa Samir Said — Portfolio

> Full Stack Developer portfolio built with React 19, TypeScript, Vite, and Tailwind CSS v4. Features bilingual support (EN/AR), PWA, dark/light mode, animated UI, and per-page SEO.

![React](https://img.shields.io/badge/React-19-61DAFB?logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5.9-3178C6?logo=typescript)
![Vite](https://img.shields.io/badge/Vite-7-646CFF?logo=vite)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-v4-06B6D4?logo=tailwindcss)
![PWA](https://img.shields.io/badge/PWA-ready-5A0FC8)

---

## Features

**Core Integrations & UI**
- Full bilingual support (English / Arabic) with RTL layout automatically applied
- Dark / Light theme toggle with persisted React context and CSS Variables
- Animated UI components powered by Framer Motion
- Lazy-loaded routes (`React.lazy` + `Suspense`) with skeleton fallbacks
- Mobile responsive, dynamic grid/list views, and masonry layouts

**SEO & Performance**
- PWA ready — installable, offline-capable, caching via Workbox service worker
- Per-page dynamic SEO (`<title>`, meta descriptions, open graph arrays)
- Built-in JSON-LD structured data mapping (Person schema)
- `React.memo` and `useMemo` utilized for expensive lists, filters, and cards
- `loading="lazy"` enforced on all image components

---

## Project Setup

### Prerequisites
- Node.js 18+ (LTS recommended)
- npm 9+

### Installation & Development
```bash
# Clone the repository
git clone https://github.com/Mostafa-SAID7/portfolio.git
cd portfolio

# Install dependencies
npm install

# Start dev server with HMR 
npm run dev

# http://localhost:5173
```

### Customizing Content
All application data acts as a CMS and is completely driven by TypeScript objects located in `src/data/`:
- `personal.ts` — Profile bio, metrics, and social links
- `projects.ts` — Portfolio projects, features, gallery links
- `blog.ts` — Blog posts and external references
- `experience.ts`, `education.ts`, `skills.ts` — Resumé data and timelines

---

## Deployment Configuration

### Building for Production
```bash
npm run build
```
Generates the production-ready optimized build output to `dist/public/`

### Hosting Guidelines
**Netlify / Vercel**
This project requires SPA routing rules to prevent 404s on refresh:
- **Netlify**: Ensure `dist/public/_redirects` has `/* /index.html 200`
- **Vercel**: Select "Vite" as the preset and leave route matching default

**Docker (Nginx)**
```dockerfile
FROM node:20-alpine AS builder
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

FROM nginx:alpine
COPY --from=builder /app/dist/public /usr/share/nginx/html
# Include SPA routing in your default.conf (try_files $uri $uri/ /index.html;)
EXPOSE 80
```

---

## Technical Architecture
For detailed information regarding the application folder structure, the precise technology stack breakdown, component patterns, styles framework, and data ERD, please review our centralized [Architecture Reference](docs/ARCHITECTURE.md).

---

## License
MIT © Mostafa Samir Said
