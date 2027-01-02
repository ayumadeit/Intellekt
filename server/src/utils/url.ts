/**
 * Validates that an outbound URL uses an allowed http(s) protocol.
 */
export function isSafeHttpUrl(raw: string): boolean {
  try {
    const parsed = new URL(raw);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

export function sanitizeExternalUrl(raw: string | undefined, fallback = '#'): string {
  if (!raw) return fallback;
  return isSafeHttpUrl(raw) ? raw : fallback;
}
