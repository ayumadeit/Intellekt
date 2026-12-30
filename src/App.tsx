import { useEffect, useState } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { AnimatePresence, motion, MotionConfig } from 'framer-motion';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { AssetPreview } from './components/AssetPreview';
import { Home } from './pages/Home';
import { SearchResults } from './pages/SearchResults';
import { Collections } from './pages/Collections';
import { About } from './pages/About';
import { useBookmarks } from './hooks/useBookmarks';
import { useSearch } from './hooks/useSearch';
import { useTheme } from './hooks/useTheme';
import type { Asset } from './types/asset';

function AppShell() {
  const location = useLocation();
  const [previewAsset, setPreviewAsset] = useState<Asset | null>(null);
  const { theme, toggleTheme } = useTheme();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [location.pathname]);

  const {
    savedIds,
    collections,
    apiConnected,
    isSaved,
    toggleSave,
    createCollection,
    renameCollection,
    deleteCollection,
    toggleAssetInCollection,
  } = useBookmarks();

  const { recentQueries, addRecentQuery } = useSearch();

  return (
    <div className="flex min-h-screen flex-col bg-[#080808] text-[#F5F5F0]">
      <Navbar savedCount={savedIds.length} theme={theme} onToggleTheme={toggleTheme} />

      <main className="flex-1">
        <AnimatePresence mode="wait">
          <motion.div
            key={location.pathname}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
          >
            <Routes location={location}>
              <Route
                path="/"
                element={
                  <Home
                    isSaved={isSaved}
                    onToggleSave={toggleSave}
                    onPreview={setPreviewAsset}
                    onAddRecentQuery={addRecentQuery}
                  />
                }
              />
              <Route
                path="/search"
                element={
                  <SearchResults
                    isSaved={isSaved}
                    onToggleSave={toggleSave}
                    onPreview={setPreviewAsset}
                    onAddRecentQuery={addRecentQuery}
                    recentQueries={recentQueries}
                  />
                }
              />
              <Route
                path="/collections"
                element={
                  <Collections
                    savedIds={savedIds}
                    collections={collections}
                    apiConnected={apiConnected}
                    isSaved={isSaved}
                    onToggleSave={toggleSave}
                    onPreview={setPreviewAsset}
                    onCreateCollection={createCollection}
                    onRenameCollection={renameCollection}
                    onDeleteCollection={deleteCollection}
                  />
                }
              />
              <Route path="/about" element={<About />} />
              <Route
                path="*"
                element={
                  <Home
                    isSaved={isSaved}
                    onToggleSave={toggleSave}
                    onPreview={setPreviewAsset}
                    onAddRecentQuery={addRecentQuery}
                  />
                }
              />
            </Routes>
          </motion.div>
        </AnimatePresence>
      </main>

      <Footer apiConnected={apiConnected} />

      <AssetPreview
        asset={previewAsset}
        isSaved={previewAsset ? isSaved(previewAsset.id) : false}
        collections={collections}
        onClose={() => setPreviewAsset(null)}
        onToggleSave={toggleSave}
        onToggleCollection={toggleAssetInCollection}
        onCreateCollection={createCollection}
      />
    </div>
  );
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <AppShell />
      </BrowserRouter>
    </MotionConfig>
  );
}
