import dotenv from 'dotenv';
import path from 'node:path';

dotenv.config();

const parseOrigins = (raw: string | undefined): string[] => {
  if (!raw) return ['http://localhost:5173', 'http://localhost:4173'];
  return raw
    .split(',')
    .map((o) => o.trim())
    .filter(Boolean);
};

export const env = {
  nodeEnv: process.env.NODE_ENV ?? 'development',
  port: Number(process.env.PORT ?? 8787),
  corsOrigins: parseOrigins(process.env.CORS_ORIGIN),
  dataFile: path.resolve(process.cwd(), process.env.DATA_FILE ?? './data/store.json'),
  pexelsApiKey: process.env.PEXELS_API_KEY?.trim() ?? '',
  pixabayApiKey: process.env.PIXABAY_API_KEY?.trim() ?? '',
  unsplashAccessKey: process.env.UNSPLASH_ACCESS_KEY?.trim() ?? '',
  openverseEnabled: (process.env.OPENVERSE_ENABLED ?? 'true').toLowerCase() !== 'false',
  geminiApiKey: process.env.GEMINI_API_KEY?.trim() ?? '',
};
