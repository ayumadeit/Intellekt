# superstash. Backend API

Modular **Node.js + Express + TypeScript** backend for **superstash.** with:

- Persistent local JSON store (`server/data/store.json`) with atomic writes
- Parallel stock provider adapters (`demo`, `openverse`, `pexels`, `pixabay`, `unsplash`)
- In-memory TTL search caching and sliding-window rate limiting
- Zod request validation and structured error responses
- Deterministic natural-language prompt parser (`POST /api/ai/parse`)

## Quick Start

```bash
cd server
cp .env.example .env
npm install
npm run dev
```

API runs at **`http://localhost:8787`**.

## Endpoints

| Method | Path | Description |
| --- | --- | --- |
| `GET` | `/api/health` | Service status, uptime, and active providers |
| `GET` | `/api/providers` | Configured vs unconfigured provider catalog |
| `GET` | `/api/assets?q=&type=&orientation=&resolution=&color=&license=&provider=&sort=&limit=&live=` | Aggregated search across enabled providers |
| `GET` | `/api/assets/:id` | Single asset lookup |
| `POST` | `/api/ai/parse` | Parse natural-language prompt into structured filter chips |
| `GET` / `POST` / `DELETE` | `/api/bookmarks` | Persistent bookmarks CRUD |
| `GET` / `POST` / `PATCH` / `DELETE` | `/api/collections` | Persistent collections CRUD + `/:id/assets` |
| `GET` / `POST` / `DELETE` | `/api/history` | Recent search history |
