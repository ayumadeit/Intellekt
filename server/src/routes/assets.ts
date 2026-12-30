import { Router } from 'express';
import { z } from 'zod';
import { findDemoAssetById, runAggregatedSearch } from '../services/searchService.js';
import { store } from '../db/store.js';
import { HttpError } from '../middleware/errorHandler.js';
import type { SearchFilters } from '../types/api.js';

export const assetsRouter = Router();

const searchQuerySchema = z.object({
  q: z.string().max(300).optional().default(''),
  type: z
    .enum(['all', 'photos', 'videos', 'illustrations', 'icons', 'fonts', '3d', 'textures'])
    .optional()
    .default('all'),
  orientation: z.enum(['all', 'landscape', 'portrait', 'square']).optional().default('all'),
  resolution: z.enum(['all', 'HD', 'Full HD', '2K', '4K']).optional().default('all'),
  color: z.string().max(20).optional(),
  license: z
    .enum(['all', 'free-commercial', 'attribution', 'personal', 'editorial'])
    .optional()
    .default('all'),
  provider: z
    .enum([
      'all',
      'superstash-demo',
      'wikimedia',
      'openverse',
      'aic',
      'met',
      'cleveland',
      'nasa',
      'iconify',
      'loc',
      'pexels',
      'pixabay',
      'unsplash',
    ])
    .optional()
    .default('all'),
  sort: z.enum(['relevance', 'popular', 'recent']).optional().default('relevance'),
  limit: z.coerce.number().int().min(1).max(60).optional().default(36),
  live: z.enum(['true', 'false']).optional().default('true'),
});

assetsRouter.get('/', async (req, res, next) => {
  try {
    const parsed = searchQuerySchema.parse(req.query);
    const filters: SearchFilters = {
      type: parsed.type,
      orientation: parsed.orientation,
      resolution: parsed.resolution,
      color: parsed.color ?? null,
      license: parsed.license,
      provider: parsed.provider,
      sort: parsed.sort,
    };

    const result = await runAggregatedSearch(
      parsed.q,
      filters,
      parsed.limit,
      parsed.live === 'true'
    );

    if (parsed.q.trim()) {
      store.addHistory(parsed.q.trim());
    }

    res.json({
      query: parsed.q,
      filters,
      ...result,
    });
  } catch (err) {
    next(err);
  }
});

assetsRouter.get('/:id', (req, res, next) => {
  const asset = findDemoAssetById(req.params.id);
  if (!asset) {
    return next(new HttpError(404, `Asset "${req.params.id}" not found in local demo store.`));
  }
  return res.json({ asset });
});
