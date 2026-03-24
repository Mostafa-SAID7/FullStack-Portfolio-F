# Styles & Design System

## Stack

- **Tailwind CSS v4** — utility-first, configured via `@tailwindcss/vite` plugin
- **CSS custom properties** — all colors defined as HSL variables
- **tw-animate-css** — extended animation utilities
- **class-variance-authority (CVA)** — component variant management
- **clsx + tailwind-merge** — safe conditional class merging via `cn()`

---

## Color Palette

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

---

## Typography

- **Font:** Inter (Google Fonts) — weights 400, 500, 600, 700
- **Headings:** `font-black` (900 weight) with `tracking-tight`
- **Body:** `text-sm` / `text-base` with `leading-relaxed`
- **Labels/badges:** `text-xs font-black tracking-widest uppercase`
- **Mono:** system monospace for terminal card

---

## Component Patterns

### Glass Panel
```css
.glass-panel {
  border: 1px solid hsl(var(--border));
  border-radius: 1rem;
  backdrop-filter: blur(8px);
}
```

### Card Hover
```css
.card-hover {
  transition: transform 0.2s, box-shadow 0.2s;
}
.card-hover:hover {
  transform: translateY(-4px);
}
```

### Dot Grid Background
Applied inline on cards:
```tsx
backgroundImage: `radial-gradient(circle, hsl(0 84% 47% / 0.45) 1.5px, transparent 1.5px)`,
backgroundSize: '16px 16px',
```

### Buttons
- `.btn-primary` — filled red, white text
- `.btn-outline` — transparent with border, hover fills

---

## Animations

All motion via **Framer Motion**:

| Pattern | Usage |
|---------|-------|
| `initial/animate` | Entry animations on page load |
| `whileInView` | Scroll-triggered reveals (`viewport: { once: true }`) |
| `whileHover` | Card lift, scale effects |
| `AnimatePresence` | Mount/unmount transitions (modals, chat, 404 orbs) |
| `motion.div` stagger | Section children staggered with `staggerChildren` |

---

## RTL Support

When Arabic is active (`lang === 'ar'`):
- `document.documentElement.dir = 'rtl'`
- Components use `isRTL` from `useTranslation()` to conditionally apply `flex-row-reverse`, `text-right`, etc.
- Sidebar switches from `right` to `left` fixed positioning

---

## Dark / Light Mode

Toggled via `ThemeContext` in `App.tsx`:
- Adds/removes `.dark` class on `<html>`
- All color variables have dark-mode overrides
- Inline styles use `isDark` ternary for dynamic values not expressible in Tailwind
