/**
 * Triggers a browser download for same-origin assets or safely opens
 * cross-origin permitted asset URLs in a new tab.
 */
export function triggerAssetDownload(url: string, filename: string): void {
  const isSameOrigin = url.startsWith('/') || url.startsWith(window.location.origin);
  if (isSameOrigin) {
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    link.remove();
    return;
  }
  window.open(url, '_blank', 'noopener,noreferrer');
}
