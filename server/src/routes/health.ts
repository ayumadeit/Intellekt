import { Router } from 'express';
import { getProviderStatuses } from '../providers/registry.js';

export const healthRouter = Router();

healthRouter.get('/', (_req, res) => {
  const providers = getProviderStatuses();
  res.json({
    status: 'ok',
    service: 'superstash-api',
    timestamp: new Date().toISOString(),
    uptimeSeconds: Math.round(process.uptime()),
    activeProviders: providers.filter((p) => p.status === 'active' || p.status === 'demo').map((p) => p.id),
  });
});
