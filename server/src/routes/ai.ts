import { Router } from 'express';
import { z } from 'zod';
import { parsePrompt } from '../services/promptParser.js';

export const aiRouter = Router();

const parseBodySchema = z.object({
  prompt: z.string().min(1).max(600),
});

aiRouter.post('/parse', (req, res, next) => {
  try {
    const { prompt } = parseBodySchema.parse(req.body);
    const parsed = parsePrompt(prompt);
    res.json(parsed);
  } catch (err) {
    next(err);
  }
});
