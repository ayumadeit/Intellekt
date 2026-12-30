import { Router } from 'express';
import { getProviderStatuses } from '../providers/registry.js';

export const providersRouter = Router();

providersRouter.get('/', (_req, res) => {
  res.json({
    providers: getProviderStatuses(),
  });
});
