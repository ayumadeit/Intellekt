import type { ProviderAdapter } from './base.js';
import { aicProvider } from './aic.js';
import { clevelandProvider } from './cleveland.js';
import { demoProvider } from './demo.js';
import { iconifyProvider } from './iconify.js';
import { locProvider } from './loc.js';
import { metProvider } from './met.js';
import { nasaProvider } from './nasa.js';
import { openverseProvider } from './openverse.js';
import { pexelsProvider } from './pexels.js';
import { pixabayProvider } from './pixabay.js';
import { unsplashProvider } from './unsplash.js';
import { wikimediaProvider } from './wikimedia.js';

export const ALL_PROVIDERS: ProviderAdapter[] = [
  demoProvider,
  wikimediaProvider,
  aicProvider,
  clevelandProvider,
  metProvider,
  nasaProvider,
  iconifyProvider,
  locProvider,
  openverseProvider,
  pexelsProvider,
  pixabayProvider,
  unsplashProvider,
];

export function getProviderStatuses() {
  return ALL_PROVIDERS.map((p) => p.getStatus());
}
