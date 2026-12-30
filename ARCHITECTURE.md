# Architecture

**superstash.** is structured as a modular React + TypeScript frontend prepared for pluggable stock-asset APIs and LLM-assisted query parsing.

## Layers

1. **Types (`src/types/asset.ts`)** — Shared domain contracts for assets, collections, filters, parsed prompt chips, and provider identifiers.
2. **Providers (`src/lib/providers.ts`)** — Defines `AssetProviderAdapter` so future integrations (Pexels, Pixabay, Openverse, Unsplash) implement a single `search()` interface while keeping demo entries clearly tagged `isDemo: true`.
3. **Query Parser (`src/lib/queryParser.ts`)** — Deterministic keyword-based parser that extracts `subject`, `type`, `style`, `color`, and `orientation` chips. Replace `parseNaturalPrompt` with an API call to upgrade to live LLM parsing without changing UI components.
4. **State & Persistence (`src/hooks/`)** — All user state (`bookmarks`, `collections`, `recentQueries`, `theme`) persists in `localStorage` with safe JSON fallbacks.
5. **Design System (`src/index.css`)** — Defines Apple Liquid Glass utilities (`.liquid-glass`, `.liquid-glass-subtle`, `.liquid-glass-dark`), Nothing OS dot-matrix font helpers (`.font-nothing`), and high-contrast `html.light` mode overrides.
