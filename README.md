<div align="center">
  <img src="./public/assets/superstash-logo.jpg" alt="Superstash logo" width="120" />

  <h1>superstash<span style="color:#C6FF35">.</span></h1>

  <p><strong>Everything creative. One stash.</strong></p>

  <p>
    A minimal, Apple Liquid Glass × Nothing OS inspired creative asset discovery platform.<br />
    Search, preview, and organize stock photography, motion footage, 3D renders, illustrations, icons, fonts, and textures from one interface.
  </p>

  <p>
    <img src="https://img.shields.io/badge/React-19-080808?style=flat-square&logo=react&logoColor=C6FF35" alt="React 19" />
    <img src="https://img.shields.io/badge/TypeScript-5.7-080808?style=flat-square&logo=typescript&logoColor=C6FF35" alt="TypeScript" />
    <img src="https://img.shields.io/badge/Vite-6-080808?style=flat-square&logo=vite&logoColor=C6FF35" alt="Vite 6" />
    <img src="https://img.shields.io/badge/Tailwind_CSS-4-080808?style=flat-square&logo=tailwindcss&logoColor=C6FF35" alt="Tailwind CSS 4" />
    <img src="https://github.com/ayumadeit/Superstash/actions/workflows/ci.yml/badge.svg" alt="CI" />
  </p>
</div>

---

## Highlights

- **Apple Liquid Glass UI** — Floating frosted capsule navigation, translucent search bar, hairline specular borders, and soft atmospheric depth over both Obsidian Dark and Porcelain Light modes.
- **Nothing OS Precision** — Sparingly applied `DotGothic16` dot-matrix typography, live clock status pill, dotted telemetry widget row, and clean circular icon controls.
- **Fluid Ambient Helix Background** — Lightweight 60fps HTML5 Canvas (`AmbientHelixCanvas`) rendering a gently rotating 3D double-helix dot lattice and orbital geometry that adapts automatically to Dark / Light mode and respects `prefers-reduced-motion`.
- **Smart Search & Prompt Mode** — Filter by asset type, orientation, resolution, color palette, license, source provider, and sort order. Includes an expandable **“Describe what you imagine”** composer powered by a deterministic local keyword parser (`src/lib/queryParser.ts`) structured for future LLM API integration.
- **Asset Preview & Collections** — Spacious preview modal (full-screen on mobile) with spec sheet, color palette, attribution copy, inline collection picker, and full CRUD collections persisted via `localStorage`.
- **Provider-Ready Architecture** — Clean adapter catalog (`src/lib/providers.ts`) prepared for official API integrations with **Pexels**, **Pixabay**, **Openverse**, and **Unsplash** (no scraping, no fabricated licenses).

---

## Project Structure

```text
superstash/
├── public/
│   └── assets/               # Official logo & curated demo editorial visuals
├── src/
│   ├── components/
│   │   ├── AmbientHelixCanvas.tsx
│   │   ├── AssetCard.tsx
│   │   ├── AssetGrid.tsx
│   │   ├── AssetPreview.tsx
│   │   ├── CategoryNav.tsx
│   │   ├── CollectionCard.tsx
│   │   ├── FilterSidebar.tsx
│   │   ├── Footer.tsx
│   │   ├── Navbar.tsx
│   │   ├── SearchBar.tsx
│   │   └── SuperstashLogo.tsx
│   ├── data/
│   │   ├── categories.ts
│   │   ├── collections.ts
│   │   └── mockAssets.ts
│   ├── hooks/
│   │   ├── useBookmarks.ts
│   │   ├── useSearch.ts
│   │   └── useTheme.ts
│   ├── lib/
│   │   ├── providers.ts
│   │   ├── queryParser.ts
│   │   └── utils.ts
│   ├── pages/
│   │   ├── About.tsx
│   │   ├── Collections.tsx
│   │   ├── Home.tsx
│   │   └── SearchResults.tsx
│   ├── types/
│   │   └── asset.ts
│   ├── App.tsx
│   ├── index.css
│   └── main.tsx
├── index.html
├── package.json
├── tsconfig.json
└── vite.config.ts
```

---

## Getting Started

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

---

## Documentation & Contributing

- [ARCHITECTURE.md](./ARCHITECTURE.md) — Provider adapter, query parser, and design system overview.
- [API.md](./API.md) — REST endpoint reference for the Express backend.
- [DEPLOYMENT.md](./DEPLOYMENT.md) — Hosting guide for Vercel and Node API platforms.
- [CHANGELOG.md](./CHANGELOG.md) — Version history from MVP to 12 real providers.
- [CONTRIBUTING.md](./CONTRIBUTING.md) — Local workflow and commit conventions.
- [LICENSE](./LICENSE) — MIT License.

---

## Demonstration Data Notice

This build is a frontend MVP using clearly labeled local demonstration assets (`isDemo: true`) in `src/data/mockAssets.ts`. They do not represent live stock provider licenses, attribution claims, or external download links. Live integrations can be wired through `src/lib/providers.ts` using official provider APIs.

---

<p align="center">
  <strong>Go find something cool.</strong>
</p>
