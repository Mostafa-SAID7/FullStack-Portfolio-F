# Contributing

Thank you for your interest in contributing to this portfolio project.

## Getting Started

1. Fork the repository
2. Clone your fork: `git clone https://github.com/your-username/portfolio.git`
3. Install dependencies: `npm install`
4. Create a branch: `git checkout -b feat/your-feature`
5. Make your changes
6. Run type check: `npm run typecheck`
7. Build to verify: `npm run build`
8. Commit and push
9. Open a Pull Request

## Branch Naming

| Type | Pattern | Example |
|------|---------|---------|
| Feature | `feat/description` | `feat/add-dark-mode` |
| Fix | `fix/description` | `fix/sidebar-scroll` |
| Docs | `docs/description` | `docs/update-readme` |
| Refactor | `refactor/description` | `refactor/translations` |
| Perf | `perf/description` | `perf/lazy-load-images` |

## Commit Messages

Follow [Conventional Commits](https://www.conventionalcommits.org/):

```
feat: add contact form validation
fix: correct RTL sidebar positioning
perf: lazy load all route components
docs: update deployment guide
refactor: split translations into page files
style: fix card hover animation timing
```

## Code Style

- TypeScript strict mode — no `any` unless unavoidable
- Functional components only — no class components
- Use `cn()` from `@/lib/utils` for conditional classes
- Use `useTranslation()` for all user-facing strings — no hardcoded English
- Wrap pure display components with `React.memo`
- Add `loading="lazy"` to all `<img>` tags

## Adding a New Page

1. Create `src/pages/<name>/index.tsx`
2. Add `useSEO({ title, description, canonical })` at the top of the component
3. Add the route in `src/App.tsx` as a `React.lazy` import
4. Add translation keys to `src/translations/pages/<name>.en.ts` and `<name>.ar.ts`
5. Add the page to `public/sitemap.xml`

## Adding a Project

Edit `src/data/projects.ts` — add an entry to the `PROJECTS` array following the existing shape. Add screenshots to `public/projects/<slug>/`.

## Pull Request Checklist

- [ ] `npm run typecheck` passes with no errors
- [ ] `npm run build` succeeds
- [ ] New strings are translated in both EN and AR
- [ ] Images have `loading="lazy"` and alt text
- [ ] New components are wrapped with `React.memo` if they have no internal state changes
