import { Router } from 'express';
import { z } from 'zod';
import { store } from '../db/store.js';

export const historyRouter = Router();

const historySchema = z.object({
  query: z.string().min(1).max(300),
});

historyRouter.get('/', (_req, res) => {
  res.json({ history: store.getHistory() });
});

historyRouter.post('/', (req, res, next) => {
  try {
    const { query } = historySchema.parse(req.body);
    res.status(201).json({ history: store.addHistory(query) });
  } catch (err) {
    next(err);
  }
});

historyRouter.delete('/', (_req, res) => {
  store.clearHistory();
  res.status(204).send();
});
