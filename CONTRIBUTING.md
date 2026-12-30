# Contributing to superstash.

Thanks for your interest in improving **superstash.**!

## Local Setup

```bash
npm install
npm run dev
```

## Checks Before Submitting

```bash
npm run build
```

This runs both `tsc -b` (strict TypeScript check) and `vite build`.

## Conventions

- Keep components small, typed, and reusable under `src/components/`.
- Use semantic Tailwind tokens and existing `.liquid-glass*` utilities from `src/index.css`.
- Always verify both **Dark Mode** and **Light Mode** contrast for UI edits.
- Use Conventional Commits (`feat:`, `fix:`, `docs:`, `chore:`, `refactor:`).
- Do **not** commit API keys, secrets, or scraped asset datasets.
