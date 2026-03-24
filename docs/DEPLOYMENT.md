# Deployment

## Build

```bash
npm run build
```

Output: `dist/public/` — static files ready to serve from any CDN or static host.

---

## Netlify

1. Connect your GitHub repo to Netlify
2. Set build settings:
   - Build command: `npm run build`
   - Publish directory: `dist/public`
3. Deploy

For SPA routing, add a `public/_redirects` file:

```
/*  /index.html  200
```

---

## Vercel

1. Import the repo in Vercel
2. Framework preset: **Vite**
3. Build command: `npm run build`
4. Output directory: `dist/public`
5. Deploy

Vercel handles SPA routing automatically.

---

## GitHub Pages

1. Set `BASE_PATH` env variable to your repo name, e.g. `/portfolio`
2. Build: `BASE_PATH=/portfolio npm run build`
3. Deploy `dist/public/` to the `gh-pages` branch

Using `gh-pages` package:

```bash
npm install -D gh-pages
npx gh-pages -d dist/public
```

---

## Docker

```dockerfile
FROM node:20-alpine AS builder
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

FROM nginx:alpine
COPY --from=builder /app/dist/public /usr/share/nginx/html
COPY nginx.conf /etc/nginx/conf.d/default.conf
EXPOSE 80
```

`nginx.conf` for SPA routing:

```nginx
server {
  listen 80;
  root /usr/share/nginx/html;
  index index.html;
  location / {
    try_files $uri $uri/ /index.html;
  }
}
```

---

## Environment Variables

| Variable | Description |
|----------|-------------|
| `PORT` | Server port (default: 5173) |
| `BASE_PATH` | Base URL path for subdirectory deploys (default: `/`) |

---

## PWA Notes

- The service worker auto-updates on new deployments (`registerType: 'autoUpdate'`)
- Users get the new version on next page load after a background update
- Precaches all JS, CSS, HTML, and images up to 5MB per file
