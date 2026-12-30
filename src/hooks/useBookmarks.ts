import { useCallback, useEffect, useState } from 'react';
import type { UserCollection } from '../types/asset';
import { createId } from '../lib/utils';
import { superstashApi } from '../lib/apiClient';

const BOOKMARKS_KEY = 'superstash.bookmarks.v1';
const COLLECTIONS_KEY = 'superstash.collections.v1';

const SEED_COLLECTIONS: UserCollection[] = [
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
    id: 'col-saas-illustrations',
    name: 'SaaS illustrations',
    description: 'Clean sculptural forms and minimal visual accents.',
    assetIds: ['asset-06', 'asset-10'],
    createdAt: '2026-12-15T10:00:00Z',
    updatedAt: '2026-12-24T18:00:00Z',
  },
  {
    id: 'col-video-refs',
    name: 'Video references',
    description: 'Liquid chrome motion and dramatic light sequences.',
    assetIds: ['asset-04', 'asset-08'],
    createdAt: '2026-12-18T10:00:00Z',
    updatedAt: '2026-12-25T11:45:00Z',
  },
  {
    id: 'col-wallpapers',
    name: 'Wallpapers',
    description: 'Dark monochromatic fluted glass and obsidian stills.',
    assetIds: ['asset-05', 'asset-09'],
    createdAt: '2026-12-20T10:00:00Z',
    updatedAt: '2026-12-27T20:10:00Z',
  },
];

function readStorage<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export function useBookmarks() {
  const [savedIds, setSavedIds] = useState<string[]>(() =>
    readStorage<string[]>(BOOKMARKS_KEY, ['asset-01', 'asset-02', 'asset-03'])
  );

  const [collections, setCollections] = useState<UserCollection[]>(() =>
    readStorage<UserCollection[]>(COLLECTIONS_KEY, SEED_COLLECTIONS)
  );

  useEffect(() => {
    try {
      window.localStorage.setItem(BOOKMARKS_KEY, JSON.stringify(savedIds));
    } catch {
      // Ignore storage quota errors
    }
  }, [savedIds]);

  useEffect(() => {
    try {
      window.localStorage.setItem(COLLECTIONS_KEY, JSON.stringify(collections));
    } catch {
      // Ignore storage quota errors
    }
  }, [collections]);

  const [apiConnected, setApiConnected] = useState(false);

  // Hydrate from backend API when running; silently fall back to localStorage otherwise
  useEffect(() => {
    let active = true;
    Promise.all([superstashApi.getBookmarks(), superstashApi.getCollections()])
      .then(([bm, cols]) => {
        if (!active) return;
        if (Array.isArray(bm.bookmarks)) setSavedIds(bm.bookmarks);
        if (Array.isArray(cols.collections)) setCollections(cols.collections);
        setApiConnected(true);
      })
      .catch(() => {
        if (active) setApiConnected(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const isSaved = useCallback(
    (assetId: string) => savedIds.includes(assetId),
    [savedIds]
  );

  const toggleSave = useCallback(
    (assetId: string) => {
      setSavedIds((prev) => {
        const removing = prev.includes(assetId);
        if (apiConnected) {
          (removing
            ? superstashApi.removeBookmark(assetId)
            : superstashApi.addBookmark(assetId)
          ).catch(() => {});
        }
        return removing
          ? prev.filter((id) => id !== assetId)
          : [assetId, ...prev];
      });
    },
    [apiConnected]
  );

  const createCollection = useCallback((name: string, description = '') => {
    const trimmed = name.trim();
    if (!trimmed) return null;
    const now = new Date().toISOString();
    const newCol: UserCollection = {
      id: createId('col'),
      name: trimmed,
      description: description.trim() || 'Curated creative references.',
      assetIds: [],
      createdAt: now,
      updatedAt: now,
    };
    setCollections((prev) => [newCol, ...prev]);
    return newCol;
  }, []);

  const renameCollection = useCallback((id: string, name: string, description?: string) => {
    const trimmed = name.trim();
    if (!trimmed) return;
    setCollections((prev) =>
      prev.map((col) =>
        col.id === id
          ? {
              ...col,
              name: trimmed,
              description: description !== undefined ? description.trim() : col.description,
              updatedAt: new Date().toISOString(),
            }
          : col
      )
    );
  }, []);

  const deleteCollection = useCallback((id: string) => {
    setCollections((prev) => prev.filter((col) => col.id !== id));
  }, []);

  const toggleAssetInCollection = useCallback((collectionId: string, assetId: string) => {
    setCollections((prev) =>
      prev.map((col) => {
        if (col.id !== collectionId) return col;
        const exists = col.assetIds.includes(assetId);
        return {
          ...col,
          assetIds: exists
            ? col.assetIds.filter((id) => id !== assetId)
            : [assetId, ...col.assetIds],
          updatedAt: new Date().toISOString(),
        };
      })
    );
    setSavedIds((prev) => (prev.includes(assetId) ? prev : [assetId, ...prev]));
  }, []);

  const getCollectionsForAsset = useCallback(
    (assetId: string) => collections.filter((c) => c.assetIds.includes(assetId)),
    [collections]
  );

  return {
    savedIds,
    collections,
    apiConnected,
    isSaved,
    toggleSave,
    createCollection,
    renameCollection,
    deleteCollection,
    toggleAssetInCollection,
    getCollectionsForAsset,
  };
}
