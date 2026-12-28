import {
  LayoutGrid,
  Camera,
  Film,
  PenTool,
  Shapes,
  Type,
  Box,
  Layers,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import type { AssetType } from '../types/asset';

export interface CategoryItem {
  id: AssetType;
  label: string;
  shortLabel: string;
  icon: LucideIcon;
}

export const CATEGORIES: CategoryItem[] = [
  { id: 'all', label: 'All assets', shortLabel: 'All', icon: LayoutGrid },
  { id: 'photos', label: 'Photos', shortLabel: 'Photos', icon: Camera },
  { id: 'videos', label: 'Videos', shortLabel: 'Videos', icon: Film },
  { id: 'illustrations', label: 'Illustrations', shortLabel: 'Illust.', icon: PenTool },
  { id: 'icons', label: 'Icons', shortLabel: 'Icons', icon: Shapes },
  { id: 'fonts', label: 'Fonts', shortLabel: 'Fonts', icon: Type },
  { id: '3d', label: '3D', shortLabel: '3D', icon: Box },
  { id: 'textures', label: 'Textures', shortLabel: 'Textures', icon: Layers },
];

export const POPULAR_SEARCHES: string[] = [
  'Minimal backgrounds',
  '3D renders',
  'Cinematic footage',
  'Abstract textures',
  'Modern icons',
  'Architecture',
];

export const COLOR_PALETTE = [
  { name: 'Obsidian', hex: '#080808' },
  { name: 'Charcoal', hex: '#262626' },
  { name: 'Off-White', hex: '#F5F5F0' },
  { name: 'Silver', hex: '#A3A3A3' },
  { name: 'Acid Lime', hex: '#C6FF35' },
  { name: 'Deep Violet', hex: '#6D28D9' },
  { name: 'Signal Red', hex: '#EF4444' },
];
