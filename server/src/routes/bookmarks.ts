import { Router } from 'express';
import { z } from 'zod';
import { store } from '../db/store.js';

export const bookmarksRouter = Router();

const bookmarkBodySchema = z.object({
  assetId: z.string().min(1).max(120),
});

bookmarksRouter.get('/', (_req, res) => {
  res.json({ bookmarks: store.getBookmarks() });
});

bookmarksRouter.post('/', (req, res, next) => {
  try {
    const { assetId } = bookmarkBodySchema.parse(req.body);
    const bookmarks = store.addBookmark(assetId);
    res.status(201).json({ bookmarks });
  } catch (err) {
    next(err);
  }
});

bookmarksRouter.delete('/:assetId', (req, res) => {
  const bookmarks = store.removeBookmark(req.params.assetId);
  res.json({ bookmarks });
});
