import { Router } from 'express';
import { z } from 'zod';
import { store } from '../db/store.js';
import { HttpError } from '../middleware/errorHandler.js';

export const collectionsRouter = Router();

const createCollectionSchema = z.object({
  name: z.string().min(1).max(80),
  description: z.string().max(240).optional().default(''),
});

const updateCollectionSchema = z.object({
  name: z.string().min(1).max(80).optional(),
  description: z.string().max(240).optional(),
});

const addAssetSchema = z.object({
  assetId: z.string().min(1).max(120),
});

collectionsRouter.get('/', (_req, res) => {
  res.json({ collections: store.getCollections() });
});

collectionsRouter.get('/:id', (req, res, next) => {
  const col = store.getCollection(req.params.id);
  if (!col) return next(new HttpError(404, 'Collection not found.'));
  return res.json({ collection: col });
});

collectionsRouter.post('/', (req, res, next) => {
  try {
    const { name, description } = createCollectionSchema.parse(req.body);
    const collection = store.createCollection(name, description);
    res.status(201).json({ collection });
  } catch (err) {
    next(err);
  }
});

collectionsRouter.patch('/:id', (req, res, next) => {
  try {
    const patch = updateCollectionSchema.parse(req.body);
    const updated = store.updateCollection(req.params.id, patch);
    if (!updated) return next(new HttpError(404, 'Collection not found.'));
    res.json({ collection: updated });
  } catch (err) {
    next(err);
  }
});

collectionsRouter.delete('/:id', (req, res, next) => {
  const ok = store.deleteCollection(req.params.id);
  if (!ok) return next(new HttpError(404, 'Collection not found.'));
  res.status(204).send();
});

collectionsRouter.post('/:id/assets', (req, res, next) => {
  try {
    const { assetId } = addAssetSchema.parse(req.body);
    const updated = store.addAssetToCollection(req.params.id, assetId);
    if (!updated) return next(new HttpError(404, 'Collection not found.'));
    res.status(201).json({ collection: updated });
  } catch (err) {
    next(err);
  }
});

collectionsRouter.delete('/:id/assets/:assetId', (req, res, next) => {
  const updated = store.removeAssetFromCollection(req.params.id, req.params.assetId);
  if (!updated) return next(new HttpError(404, 'Collection not found.'));
  res.json({ collection: updated });
});
