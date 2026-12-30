import type {
  AssetType,
  Orientation,
  ParsedPromptChip,
  ParsedPromptResult,
  SearchFilters,
} from '../types/api.js';

const TYPE_RULES: { type: Exclude<AssetType, 'all'>; label: string; words: string[] }[] = [
  { type: '3d', label: '3D Assets', words: ['3d', 'render', 'glass', 'sphere', 'chrome', 'sculpture'] },
  { type: 'videos', label: 'Videos', words: ['video', 'footage', 'motion', 'reel', 'film', 'clip', 'cinematic'] },
  { type: 'photos', label: 'Photos', words: ['photo', 'photography', 'portrait', 'architecture', 'editorial'] },
  { type: 'illustrations', label: 'Illustrations', words: ['illustration', 'vector', 'artwork', 'drawing'] },
  { type: 'icons', label: 'Icons', words: ['icon', 'icons', 'glyph', 'symbol', 'svg'] },
  { type: 'fonts', label: 'Fonts', words: ['font', 'type', 'typeface', 'typography', 'grotesk'] },
  { type: 'textures', label: 'Textures', words: ['texture', 'background', 'grain', 'fluted', 'abstract'] },
];

const STYLE_RULES: { label: string; words: string[] }[] = [
  { label: 'Futuristic', words: ['futuristic', 'sci-fi', 'modern', 'next-gen'] },
  { label: 'Minimalist', words: ['minimal', 'minimalist', 'clean', 'swiss', 'quiet'] },
  { label: 'Brutalist', words: ['brutalist', 'concrete', 'monolith', 'raw'] },
  { label: 'Editorial', words: ['editorial', 'luxury', 'premium', 'saas', 'magazine'] },
  { label: 'Dramatic', words: ['dramatic', 'moody', 'shadow', 'contrast', 'lighting'] },
];

const COLOR_RULES: { label: string; value: string; words: string[] }[] = [
  { label: 'Obsidian', value: '#080808', words: ['dark', 'black', 'obsidian', 'void', 'night', 'charcoal'] },
  { label: 'Acid Lime', value: '#C6FF35', words: ['lime', 'acid', 'neon green', 'green'] },
  { label: 'Off-White', value: '#F5F5F0', words: ['white', 'off-white', 'cream', 'light', 'ceramic'] },
  { label: 'Silver', value: '#A3A3A3', words: ['silver', 'chrome', 'metallic', 'gray', 'grey', 'monochrome'] },
  { label: 'Deep Purple', value: '#6D28D9', words: ['purple', 'violet', 'indigo'] },
  { label: 'Signal Red', value: '#EF4444', words: ['red', 'crimson'] },
];

const ORIENTATION_RULES: { orientation: Orientation; label: string; words: string[] }[] = [
  { orientation: 'landscape', label: 'Landscape', words: ['landscape', 'wide', 'hero', 'banner', 'landing page'] },
  { orientation: 'portrait', label: 'Portrait', words: ['portrait', 'vertical', 'mobile', 'poster'] },
  { orientation: 'square', label: 'Square', words: ['square', '1:1', 'avatar', 'album'] },
];

/**
 * Deterministic prompt parser.
 * Can be upgraded to call Gemini or another LLM provider when `GEMINI_API_KEY` is configured.
 */
export function parsePrompt(rawPrompt: string): ParsedPromptResult {
  const prompt = rawPrompt.trim();
  const lower = prompt.toLowerCase();
  const chips: ParsedPromptChip[] = [];
  const inferredFilters: Partial<SearchFilters> = {};

  for (const rule of TYPE_RULES) {
    if (rule.words.some((w) => lower.includes(w))) {
      inferredFilters.type = rule.type;
      chips.push({ id: `type-${rule.type}`, kind: 'type', label: rule.label, value: rule.type });
      break;
    }
  }

  for (const style of STYLE_RULES) {
    if (style.words.some((w) => lower.includes(w))) {
      chips.push({ id: `style-${style.label.toLowerCase()}`, kind: 'style', label: style.label, value: style.label.toLowerCase() });
      if (chips.filter((c) => c.kind === 'style').length >= 2) break;
    }
  }

  for (const color of COLOR_RULES) {
    if (color.words.some((w) => lower.includes(w))) {
      inferredFilters.color = color.value;
      chips.push({ id: `color-${color.label.toLowerCase()}`, kind: 'color', label: color.label, value: color.value });
      break;
    }
  }

  for (const orient of ORIENTATION_RULES) {
    if (orient.words.some((w) => lower.includes(w))) {
      inferredFilters.orientation = orient.orientation;
      chips.push({ id: `orientation-${orient.orientation}`, kind: 'orientation', label: orient.label, value: orient.orientation });
      break;
    }
  }

  const subjectWords = prompt
    .replace(/[^\w\s-]/g, '')
    .split(/\s+/)
    .filter((w) => w.length > 3 && !['need', 'want', 'with', 'that', 'from', 'suitable', 'looking', 'find', 'show'].includes(w.toLowerCase()))
    .slice(0, 2);

  if (subjectWords.length > 0) {
    chips.unshift({
      id: `subject-${subjectWords.join('-').toLowerCase()}`,
      kind: 'subject',
      label: subjectWords.map((w) => w.charAt(0).toUpperCase() + w.slice(1)).join(' '),
      value: subjectWords.join(' ').toLowerCase(),
    });
  }

  return {
    rawPrompt: prompt,
    summaryQuery: prompt,
    chips,
    inferredFilters,
    parserMode: 'local-deterministic',
  };
}
