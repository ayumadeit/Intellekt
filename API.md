# API Reference

Base URL (local development): `http://localhost:8787/api`

## Health & Providers

- **`GET /health`** — Service status, uptime in seconds, and active provider IDs.
- **`GET /providers`** — Lists all 12 registered providers and whether each is `active`, `demo`, or `unconfigured`.

## Assets

- **`GET /assets`** — Aggregated parallel search with round-robin mixing.
  - Query params: `q`, `type`, `orientation`, `resolution`, `color`, `license`, `provider`, `sort`, `limit` (`1..60`), `live` (`true|false`).
- **`GET /assets/:id`** — Lookup a specific local demo asset by ID.

## AI Prompt Parser

- **`POST /ai/parse`** — Body: `{ "prompt": "Minimal dark 3D glass sphere hero" }`
  - Returns structured `chips` (`subject`, `type`, `style`, `color`, `orientation`) and `inferredFilters`.

## Bookmarks

- **`GET /bookmarks`** — List saved asset IDs.
- **`POST /bookmarks`** — Body: `{ "assetId": "asset-01" }`
- **`DELETE /bookmarks/:assetId`** — Remove saved asset ID.

## Collections

- **`GET /collections`** — List all collections.
- **`GET /collections/:id`** — Get a single collection.
- **`POST /collections`** — Create a collection (`{ "name": "...", "description": "..." }`).
- **`PATCH /collections/:id`** — Rename or update description.
- **`DELETE /collections/:id`** — Delete a collection.
- **`POST /collections/:id/assets`** — Add `{ "assetId": "..." }` to collection.
- **`DELETE /collections/:id/assets/:assetId`** — Remove asset from collection.

## Search History

- **`GET /history`** — Retrieve recent search queries.
- **`POST /history`** — Append `{ "query": "..." }` to history.
- **`DELETE /history`** — Clear history.
