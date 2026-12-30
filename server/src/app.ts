import express from 'express';
import cors from 'cors';
import { env } from './config/env.js';
import { requestLogger } from './middleware/logger.js';
import { createRateLimiter } from './middleware/rateLimiter.js';
import { errorHandler, notFoundHandler } from './middleware/errorHandler.js';
import { healthRouter } from './routes/health.js';
import { providersRouter } from './routes/providers.js';
import { assetsRouter } from './routes/assets.js';
import { aiRouter } from './routes/ai.js';
import { bookmarksRouter } from './routes/bookmarks.js';
import { collectionsRouter } from './routes/collections.js';
import { historyRouter } from './routes/history.js';

export function createApp() {
  const app = express();

  app.disable('x-powered-by');
  app.use(
    cors({
      origin: (origin, callback) => {
        if (!origin || env.corsOrigins.includes(origin) || env.nodeEnv === 'development') {
          callback(null, true);
        } else {
          callback(new Error(`Origin ${origin} not allowed by CORS`));
        }
      },
      credentials: true,
    })
  );

  app.use(express.json({ limit: '256kb' }));
  app.use(requestLogger);
  app.use('/api', createRateLimiter(120, 60_000));

  // Basic security headers
  app.use((_req, res, next) => {
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
    next();
  });

  // API routes
  app.use('/api/health', healthRouter);
  app.use('/api/providers', providersRouter);
  app.use('/api/assets', assetsRouter);
  app.use('/api/ai', aiRouter);
  app.use('/api/bookmarks', bookmarksRouter);
  app.use('/api/collections', collectionsRouter);
  app.use('/api/history', historyRouter);

  app.use(notFoundHandler);
  app.use(errorHandler);

  return app;
}
