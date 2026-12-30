export interface ShortcutDef {
  id: string;
  keys: string[];
  description: string;
}

export const APP_SHORTCUTS: ShortcutDef[] = [
  { id: 'search', keys: ['/', '⌘K'], description: 'Jump to search' },
  { id: 'escape', keys: ['Esc'], description: 'Close active preview or drawer' },
  { id: 'theme', keys: ['⌘', 'J'], description: 'Toggle dark / light mode' },
];

export function formatShortcutLabel(keys: string[]): string {
  return keys.join(' + ');
}
