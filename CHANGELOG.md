# Changelog

All notable changes to **superstash.** are documented in this file.

## [0.3.0] — 12 Real Asset Providers
- Added zero-key live provider adapters: **Wikimedia Commons**, **Art Institute of Chicago (CC0)**, **Cleveland Museum of Art (CC0)**, **The Met Open Access (CC0)**, **NASA Image Library**, **Iconify Open Icons (SVG)**, and **Library of Congress**.
- Added round-robin interleaving in `searchService.ts` so results blend all active sources evenly.
- Prevented transient upstream rate-limit (`429`) empties from polluting the in-memory search cache.

## [0.2.0] — Full-Stack Express Backend
- Added modular Node.js + Express + TypeScript backend under `server/`.
- Implemented atomic JSON file store for bookmarks, collections, and recent queries.
- Added sliding-window rate limiting, Zod validation, security headers, and typed `src/lib/apiClient.ts`.
- Wired frontend search and collections to live API status badges (`API LIVE` / `API SYNCED`).

## [0.1.0] — Liquid Glass × Nothing OS Frontend
- Built React 19 + TypeScript + Vite + Tailwind CSS 4 interface with Dark and Porcelain Light modes.
- Added floating Liquid Glass capsule navbar, 3D double-helix `AmbientHelixCanvas`, and Nothing OS dot-matrix widgets.
- Implemented search, filters, expandable prompt parser, preview modal, and `localStorage` collections.
