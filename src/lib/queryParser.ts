import type {
  AssetType,
  Orientation,
  ParsedPromptChip,
  ParsedPromptResult,
  SearchFilters,
} from '../types/asset';

/**
 * Deterministic keyword-based query parser.
 * Structured so a live LLM API endpoint can later replace `parseNaturalPrompt`
 * without altering the UI contract.
 */
const TYPE_KEYWORDS: { type: Exclude<AssetType, 'all'>; label: string; words: string[] }[] = [
  { type: '3d', label: '3D Assets', words: ['3d', 'render', 'blender', 'cinema4d', 'glass', 'sphere', 'chrome', 'sculpture', 'clay'] },
  { type: 'videos', label: 'Videos', words: ['video', 'footage', 'motion', 'reel', 'film', 'clip', 'loop', 'cinematic'] },
  { type: 'photos', label: 'Photos', words: ['photo', 'photography', 'portrait', 'architecture', 'street', 'editorial', 'camera'] },
  { type: 'illustrations', label: 'Illustrations', words: ['illustration', 'vector', 'artwork', 'drawing', 'editorial art', 'poster'] },
  { type: 'icons', label: 'Icons', words: ['icon', 'icons', 'glyph', 'symbol', 'ui kit', 'dot-matrix', 'svg'] },
  { type: 'fonts', label: 'Fonts', words: ['font', 'type', 'typeface', 'typography', 'grotesk', 'mono', 'serif'] },
  { type: 'textures', label: 'Textures', words: ['texture', 'background', 'grain', 'fluted', 'noise', 'backdrop', 'surface', 'abstract'] },
];

const STYLE_KEYWORDS: { label: string; words: string[] }[] = [
  { label: 'Futuristic', words: ['futuristic', 'sci-fi', 'cyber', 'next-gen', 'modern'] },
  { label: 'Minimalist', words: ['minimal', 'minimalist', 'clean', 'swiss', 'simple', 'quiet'] },
  { label: 'Brutalist', words: ['brutalist', 'concrete', 'monolith', 'raw', 'industrial'] },
  { label: 'Editorial', words: ['editorial', 'magazine', 'art-directed', 'high-fashion', 'luxury', 'premium', 'saas'] },
  { label: 'Retro-Future', words: ['retro', 'nostalgia', 'analog', 'vintage', 'y2k', 'film'] },
  { label: 'Dramatic', words: ['dramatic', 'moody', 'shadow', 'contrast', 'lighting', 'cinematic'] },
];

const COLOR_KEYWORDS: { label: string; value: string; words: string[] }[] = [
  { label: 'Obsidian', value: '#080808', words: ['dark', 'black', 'obsidian', 'void', 'night', 'charcoal'] },
  { label: 'Acid Lime', value: '#C6FF35', words: ['lime', 'neon green', 'acid', 'chartreuse', 'green'] },
  { label: 'Off-White', value: '#F5F5F0', words: ['white', 'off-white', 'cream', 'ivory', 'light', 'ceramic'] },
  { label: 'Silver Chrome', value: '#A3A3A3', words: ['silver', 'chrome', 'metallic', 'gray', 'grey', 'aluminum', 'monochrome'] },
  { label: 'Deep Purple', value: '#6D28D9', words: ['purple', 'violet', 'indigo', 'lavender'] },
  { label: 'Signal Red', value: '#EF4444', words: ['red', 'crimson', 'scarlet'] },
];

const ORIENTATION_KEYWORDS: { orientation: Orientation; label: string; words: string[] }[] = [
  { orientation: 'landscape', label: 'Landscape', words: ['landscape', 'wide', 'banner', 'hero', 'landing page', 'widescreen', 'desktop'] },
  { orientation: 'portrait', label: 'Portrait', words: ['portrait', 'vertical', 'mobile', 'story', 'poster'] },
  { orientation: 'square', label: 'Square', words: ['square', '1:1', 'avatar', 'album', 'thumbnail'] },
];

const SUBJECT_PATTERNS = [
  'glass sphere',
  'architecture',
  'synthesizer',
  'liquid chrome',
  'ceramic arches',
  'fluted glass',
  'minimal backgrounds',
  'abstract textures',
  'dot-matrix',
  'icon system',
  'typography',
  'workspace',
  'lighting',
];

export function parseNaturalPrompt(rawPrompt: string): ParsedPromptResult {
  const prompt = rawPrompt.trim();
  const lower = prompt.toLowerCase();
  const chips: ParsedPromptChip[] = [];
  const inferredFilters: Partial<SearchFilters> = {};

  // Subject extraction
  const matchedSubject = SUBJECT_PATTERNS.find((s) => lower.includes(s));
  if (matchedSubject) {
    chips.push({
      id: `subject-${matchedSubject}`,
      kind: 'subject',
      label: matchedSubject.replace(/\b\w/g, (c) => c.toUpperCase()),
      value: matchedSubject,
    });
  } else if (prompt.length > 0) {
    const words = prompt
      .replace(/[^\w\s-]/g, '')
      .split(/\s+/)
      .filter((w) => w.length > 3 && !['need', 'want', 'with', 'that', 'from', 'suitable', 'looking', 'find', 'show'].includes(w.toLowerCase()))
      .slice(0, 2);
    if (words.length > 0) {
      chips.push({
        id: `subject-${words.join('-')}`,
        kind: 'subject',
        label: words.map((w) => w.charAt(0).toUpperCase() + w.slice(1)).join(' '),
        value: words.join(' '),
      });
    }
  }

  // Asset type
  for (const entry of TYPE_KEYWORDS) {
    if (entry.words.some((w) => lower.includes(w))) {
      inferredFilters.type = entry.type;
      chips.push({
        id: `type-${entry.type}`,
        kind: 'type',
        label: entry.label,
        value: entry.type,
      });
      break;
    }
  }

  // Style
  for (const style of STYLE_KEYWORDS) {
    if (style.words.some((w) => lower.includes(w))) {
      chips.push({
        id: `style-${style.label.toLowerCase()}`,
        kind: 'style',
        label: style.label,
        value: style.label.toLowerCase(),
      });
      if (chips.filter((c) => c.kind === 'style').length >= 2) break;
    }
  }

  // Color
  for (const color of COLOR_KEYWORDS) {
    if (color.words.some((w) => lower.includes(w))) {
      inferredFilters.color = color.value;
      chips.push({
        id: `color-${color.label.toLowerCase()}`,
        kind: 'color',
        label: color.label,
        value: color.value,
      });
      break;
    }
  }

  // Orientation
  for (const o of ORIENTATION_KEYWORDS) {
    if (o.words.some((w) => lower.includes(w))) {
      inferredFilters.orientation = o.orientation;
      chips.push({
        id: `orientation-${o.orientation}`,
        kind: 'orientation',
        label: o.label,
        value: o.orientation,
      });
      break;
    }
  }

  return {
    rawPrompt: prompt,
    summaryQuery: prompt,
    chips,
    inferredFilters,
    parserMode: 'local-deterministic',
  };
}
