import type { ProviderAdapter } from './base.js';
import { demoProvider } from './demo.js';
import { openverseProvider } from './openverse.js';
import { pexelsProvider } from './pexels.js';
import { pixabayProvider } from './pixabay.js';
import { unsplashProvider } from './unsplash.js';
import { wikimediaProvider } from './wikimedia.js';

export const ALL_PROVIDERS: ProviderAdapter[] = [
  demoProvider,
  wikimediaProvider,
  openverseProvider,
  pexelsProvider,
  pixabayProvider,
  unsplashProvider,
];

export function getProviderStatuses() {
  return ALL_PROVIDERS.map((p) => p.getStatus());
}
