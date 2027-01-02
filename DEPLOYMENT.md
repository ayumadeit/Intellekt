# Deployment Guide

**superstash.** splits cleanly into a static Vite frontend and a stateless/file-backed Node.js Express API.

## 1. Frontend (Vercel / Netlify / Cloudflare Pages)

- **Build command:** `npm run build`
- **Output directory:** `dist`
- **Environment variables:**
  - `VITE_API_URL` — Full URL of your deployed backend API (e.g. `https://api.yourdomain.com/api`).

## 2. Backend (`server/` on Render / Railway / Fly.io)

- **Root directory:** `server`
- **Build command:** `npm ci && npm run build`
- **Start command:** `npm start`
- **Environment variables:**
  - `NODE_ENV=production`
  - `PORT=8787` (or platform-assigned `PORT`)
  - `CORS_ORIGIN=https://your-frontend-domain.com`
  - `PEXELS_API_KEY` *(optional)*
  - `PIXABAY_API_KEY` *(optional)*
  - `UNSPLASH_ACCESS_KEY` *(optional)*

Alternatively, deploy using [`server/Dockerfile`](./server/Dockerfile).
