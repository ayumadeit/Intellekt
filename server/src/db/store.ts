import fs from 'node:fs';
import path from 'node:path';
import { env } from '../config/env.js';
import type { UserCollection } from '../types/api.js';

export interface StoreSchema {
  bookmarks: string[];
  collections: UserCollection[];
  recentQueries: string[];
}

const DEFAULT_STORE: StoreSchema = {
  bookmarks: ['asset-01', 'asset-02', 'asset-03'],
  collections: [
    {
      id: 'col-website-assets',
      name: 'My website assets',
      description: 'High-contrast textures, 3D spheres, and hero photography.',
      assetIds: ['asset-01', 'asset-02', 'asset-05'],
      createdAt: '2026-12-10T10:00:00Z',
      updatedAt: '2026-12-20T14:30:00Z',
    },
    {
      id: 'col-portfolio-inspo',
      name: 'Portfolio inspiration',
      description: 'Brutalist concrete studies and Swiss architectural lines.',
      assetIds: ['asset-03', 'asset-07'],
      createdAt: '2026-12-12T10:00:00Z',
      updatedAt: '2026-12-22T09:15:00Z',
    },
    {
      id: 'col-wallpapers',
      name: 'Wallpapers',
      description: 'Dark monochromatic fluted glass and obsidian stills.',
      assetIds: ['asset-05', 'asset-09'],
      createdAt: '2026-12-20T10:00:00Z',
      updatedAt: '2026-12-27T20:10:00Z',
    },
  ],
  recentQueries: ['Minimal dark architecture', '3D glass sphere', 'Fluted glass texture'],
};

class JsonStore {
  private filePath: string;
  private data: StoreSchema;

  constructor(filePath: string) {
    this.filePath = filePath;
    this.data = this.load();
  }

  private ensureDir() {
    const dir = path.dirname(this.filePath);
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
  }

  private load(): StoreSchema {
    try {
      if (!fs.existsSync(this.filePath)) {
        this.ensureDir();
        fs.writeFileSync(this.filePath, JSON.stringify(DEFAULT_STORE, null, 2), 'utf8');
        return structuredClone(DEFAULT_STORE);
      }
      const raw = fs.readFileSync(this.filePath, 'utf8');
      const parsed = JSON.parse(raw) as Partial<StoreSchema>;
      return {
        bookmarks: Array.isArray(parsed.bookmarks) ? parsed.bookmarks : [],
        collections: Array.isArray(parsed.collections) ? parsed.collections : [],
        recentQueries: Array.isArray(parsed.recentQueries) ? parsed.recentQueries : [],
      };
    } catch {
      return structuredClone(DEFAULT_STORE);
    }
  }

  private save() {
    this.ensureDir();
    const tmp = `${this.filePath}.tmp`;
    fs.writeFileSync(tmp, JSON.stringify(this.data, null, 2), 'utf8');
    fs.renameSync(tmp, this.filePath);
  }

  getBookmarks(): string[] {
    return [...this.data.bookmarks];
  }

  addBookmark(assetId: string): string[] {
    if (!this.data.bookmarks.includes(assetId)) {
      this.data.bookmarks.unshift(assetId);
      this.save();
    }
    return this.getBookmarks();
  }

  removeBookmark(assetId: string): string[] {
    this.data.bookmarks = this.data.bookmarks.filter((id) => id !== assetId);
    this.save();
    return this.getBookmarks();
  }

  getCollections(): UserCollection[] {
    return structuredClone(this.data.collections);
  }

  getCollection(id: string): UserCollection | undefined {
    const found = this.data.collections.find((c) => c.id === id);
    return found ? structuredClone(found) : undefined;
  }

  createCollection(name: string, description = ''): UserCollection {
    const now = new Date().toISOString();
    const col: UserCollection = {
      id: `col-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`,
      name: name.trim(),
      description: description.trim() || 'Curated creative references.',
      assetIds: [],
      createdAt: now,
      updatedAt: now,
    };
    this.data.collections.unshift(col);
    this.save();
    return structuredClone(col);
  }

  updateCollection(
    id: string,
    patch: { name?: string; description?: string }
  ): UserCollection | null {
    const col = this.data.collections.find((c) => c.id === id);
    if (!col) return null;
    if (patch.name !== undefined) col.name = patch.name.trim();
    if (patch.description !== undefined) col.description = patch.description.trim();
    col.updatedAt = new Date().toISOString();
    this.save();
    return structuredClone(col);
  }

  deleteCollection(id: string): boolean {
    const before = this.data.collections.length;
    this.data.collections = this.data.collections.filter((c) => c.id !== id);
    if (this.data.collections.length !== before) {
      this.save();
      return true;
    }
    return false;
  }

  addAssetToCollection(collectionId: string, assetId: string): UserCollection | null {
    const col = this.data.collections.find((c) => c.id === collectionId);
    if (!col) return null;
    if (!col.assetIds.includes(assetId)) {
      col.assetIds.unshift(assetId);
      col.updatedAt = new Date().toISOString();
    }
    if (!this.data.bookmarks.includes(assetId)) {
      this.data.bookmarks.unshift(assetId);
    }
    this.save();
    return structuredClone(col);
  }

  removeAssetFromCollection(collectionId: string, assetId: string): UserCollection | null {
    const col = this.data.collections.find((c) => c.id === collectionId);
    if (!col) return null;
    col.assetIds = col.assetIds.filter((id) => id !== assetId);
    col.updatedAt = new Date().toISOString();
    this.save();
    return structuredClone(col);
  }

  getHistory(): string[] {
    return [...this.data.recentQueries];
  }

  addHistory(query: string): string[] {
    const trimmed = query.trim();
    if (!trimmed) return this.getHistory();
    this.data.recentQueries = [
      trimmed,
      ...this.data.recentQueries.filter((q) => q.toLowerCase() !== trimmed.toLowerCase()),
    ].slice(0, 12);
    this.save();
    return this.getHistory();
  }

  clearHistory(): void {
    this.data.recentQueries = [];
    this.save();
  }
}

export const store = new JsonStore(env.dataFile);
