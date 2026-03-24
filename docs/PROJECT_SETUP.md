# Project Setup

## Prerequisites

- Node.js 18+ (LTS recommended)
- npm 9+

## Installation

```bash
# Clone the repository
git clone https://github.com/Mostafa-SAID7/portfolio.git
cd portfolio

# Install dependencies
npm install
```

## Development

```bash
npm run dev
```

Opens at `http://localhost:5173`. Hot module replacement is enabled.

## Environment Variables

| Variable | Default | Description |
|----------|---------|-------------|
| `PORT` | `5173` | Dev/preview server port |
| `BASE_PATH` | `/` | Base URL path (useful for subdirectory deploys) |

No `.env` file is required for local development.

## Available Scripts

```bash
npm run dev          # Start dev server with HMR
npm run build        # Production build → dist/public/
npm run serve        # Preview production build locally
npm run typecheck    # Run TypeScript type checking (no emit)
```

## Customizing Content

All personal data lives in `src/data/`:

| File | What to edit |
|------|-------------|
| `src/data/personal.ts` | Name, bio, email, socials, stats |
| `src/data/projects.ts` | Projects, features, changelog |
| `src/data/blog.ts` | Blog posts |
| `src/data/experience.ts` | Work history |
| `src/data/education.ts` | Education timeline |
| `src/data/skills.ts` | Skills + icon keys |
| `src/data/services.ts` | Services offered |

## Replacing Icons & Images

| Asset | Path |
|-------|------|
| Profile photo | `public/attachments/profile.jpg` |
| Signature image | `public/attachments/signature.png` |
| Skill icons | `public/icons/*.png` |
| Project screenshots | `public/projects/<slug>/*.png` |
| PWA icons | `public/pwa-192.png`, `public/pwa-512.png` |
| Favicon | `public/favicon.svg` |

## Regenerating PWA Icons

If you update the favicon design, regenerate PNG icons:

```bash
# Requires sharp (already in devDependencies)
node gen-icons.mjs
```

Or replace `public/pwa-192.png`, `public/pwa-512.png`, and `public/apple-touch-icon.png` directly with your own 192×192, 512×512, and 180×180 PNG files.

## Adding Translations

1. Add keys to `src/translations/pages/<page>.en.ts` and `<page>.ar.ts`
2. Add the key type to `src/translations/index.ts` (`TranslationKeys`)
3. Use in components: `const { t } = useTranslation(); t('page.key')`
