import { useCallback, useEffect, useRef, useState } from 'react';

/**
 * Copies text to clipboard with timed `copied` confirmation state.
 */
export function useClipboard(timeoutMs = 1800) {
  const [copied, setCopied] = useState(false);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  const copy = useCallback(
    async (text: string) => {
      try {
        await navigator.clipboard.writeText(text);
        setCopied(true);
      } catch {
        setCopied(false);
      }
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
      timerRef.current = window.setTimeout(() => setCopied(false), timeoutMs);
    },
    [timeoutMs]
  );

  return { copied, copy };
}
