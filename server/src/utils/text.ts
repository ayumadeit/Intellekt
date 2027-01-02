/**
 * Strips HTML tags and normalizes whitespace in upstream provider metadata.
 */
export function stripHtmlTags(raw = ''): string {
  return raw.replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();
}

export function truncateText(raw: string, maxLength: number): string {
  const cleaned = raw.trim();
  if (cleaned.length <= maxLength) return cleaned;
  return `${cleaned.slice(0, Math.max(0, maxLength - 1)).trimEnd()}…`;
}
