import type { Asset } from '../types/asset';

export function cn(...classes: (string | false | null | undefined)[]): string {
  return classes.filter(Boolean).join(' ');
}

export function formatCount(count: number): string {
  if (count >= 1000) {
    return `${(count / 1000).toFixed(count >= 10000 ? 0 : 1)}k`;
  }
  return count.toString();
}

export function formatAttribution(asset: Asset): string {
  if (asset.isDemo) {
    return `[Demo Entry] "${asset.title}" by ${asset.author} — Superstash local preview dataset (not a live provider license).`;
  }
  return asset.attributionText || `"${asset.title}" by ${asset.author} via ${asset.providerLabel} (${asset.licenseLabel}).`;
}

export function formatDateShort(iso: string): string {
  try {
    return new Intl.DateTimeFormat('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    }).format(new Date(iso));
  } catch {
    return iso;
  }
}

export function createId(prefix = 'id'): string {
  return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`;
}
