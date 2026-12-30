import { useEffect } from 'react';

interface ShortcutOptions {
  metaOrCtrl?: boolean;
  enabled?: boolean;
}

/**
 * Registers a window keydown listener for a specific key combination.
 * Ignores keystrokes originating inside text inputs unless `Escape` is pressed.
 */
export function useKeyboardShortcut(
  key: string,
  handler: (event: KeyboardEvent) => void,
  options: ShortcutOptions = {}
) {
  const { metaOrCtrl = false, enabled = true } = options;

  useEffect(() => {
    if (!enabled) return;

    const listener = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      const isEditable =
        target?.tagName === 'INPUT' ||
        target?.tagName === 'TEXTAREA' ||
        target?.isContentEditable;

      if (isEditable && key.toLowerCase() !== 'escape') return;

      const modifierMatch = metaOrCtrl ? event.metaKey || event.ctrlKey : true;
      if (modifierMatch && event.key.toLowerCase() === key.toLowerCase()) {
        handler(event);
      }
    };

    window.addEventListener('keydown', listener);
    return () => window.removeEventListener('keydown', listener);
  }, [key, handler, metaOrCtrl, enabled]);
}
