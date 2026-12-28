import { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { SearchBar } from '../components/SearchBar';
import { CategoryNav } from '../components/CategoryNav';
import { AssetGrid } from '../components/AssetGrid';
import { AmbientHelixCanvas } from '../components/AmbientHelixCanvas';
import { FEATURED_COLLECTIONS } from '../data/collections';
import { POPULAR_SEARCHES } from '../data/categories';
import { MOCK_ASSETS } from '../data/mockAssets';
import type { Asset, AssetType, ParsedPromptResult } from '../types/asset';
import { cn } from '../lib/utils';

interface HomeProps {
  isSaved: (id: string) => boolean;
  onToggleSave: (id: string) => void;
  onPreview: (asset: Asset) => void;
  onAddRecentQuery: (query: string) => void;
}

function useClock() {
  const [time, setTime] = useState(() => {
    const now = new Date();
    return `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
  });
  useEffect(() => {
    const timer = setInterval(() => {
      const now = new Date();
      setTime(`${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`);
    }, 30000);
    return () => clearInterval(timer);
  }, []);
  return time;
}

export function Home({ isSaved, onToggleSave, onPreview, onAddRecentQuery }: HomeProps) {
  const navigate = useNavigate();
  const [heroQuery, setHeroQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<AssetType>('all');
  const clock = useClock();

  const handleSearch = (query: string, parsed?: ParsedPromptResult) => {
    const trimmed = query.trim();
    if (trimmed) onAddRecentQuery(trimmed);

    const params = new URLSearchParams();
    if (trimmed) params.set('q', trimmed);
    if (parsed?.inferredFilters.type) params.set('type', parsed.inferredFilters.type);
    if (parsed?.inferredFilters.orientation) params.set('orientation', parsed.inferredFilters.orientation);
    if (parsed?.inferredFilters.color) params.set('color', parsed.inferredFilters.color);
    if (parsed) params.set('ai', '1');
    navigate(`/search?${params.toString()}`);
  };

  const trendingAssets = useMemo(() => {
    if (activeCategory === 'all') return MOCK_ASSETS;
    return MOCK_ASSETS.filter((asset) => asset.type === activeCategory);
  }, [activeCategory]);

  return (
    <div className="min-h-screen bg-[#050505]">
      {/* ================= HERO: LIQUID GLASS × NOTHING OS ================= */}
      <section className="relative -mt-[72px] flex min-h-[82vh] flex-col justify-center overflow-hidden pt-28 pb-16 sm:min-h-[84vh] sm:pt-32">
        {/* Atmospheric dark dunes wallpaper (from user reference) for real glass refraction */}
        <div
          aria-hidden="true"
          className="hero-dunes-img pointer-events-none absolute inset-0 bg-cover bg-center opacity-[0.62] transition-all duration-500"
          style={{ backgroundImage: "url('/assets/dunes-bg.jpg')" }}
        />
        <div
          aria-hidden="true"
          className="hero-dunes-scrim pointer-events-none absolute inset-0 bg-gradient-to-b from-[#050505]/70 via-[#050505]/45 to-[#050505] transition-all duration-500"
        />
        {/* Fluid 60fps 3D double-helix & orbital geometry animation */}
        <AmbientHelixCanvas />

        <div className="relative mx-auto w-full max-w-[1320px] px-4 sm:px-6 lg:px-10">
          <div className="mx-auto max-w-3xl text-center">
            {/* Minimal Nothing OS Status Pill */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="liquid-glass-subtle mx-auto mb-8 inline-flex items-center gap-3 rounded-full px-4 py-1.5"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-[#C6FF35]" />
              <span className="font-nothing text-[11px] uppercase text-[#F5F5F0]/90">
                THE CREATIVE ENGINE
              </span>
              <span className="h-3 w-px bg-white/15" />
              <span className="font-nothing text-[11px] text-[#A1A1A6]">{clock}</span>
            </motion.div>

            {/* Quiet, Monumental Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
              className="font-[var(--font-display)] text-[clamp(2.85rem,7.2vw,5.6rem)] font-semibold leading-[0.95] tracking-[-0.045em] text-[#F5F5F0]"
            >
              Everything creative.
              <br />
              One <span className="accent-word-lime text-[#C6FF35]">stash.</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
              className="mx-auto mt-6 max-w-lg text-[15px] leading-relaxed text-[#D1D1D6]/75 sm:text-[16.5px]"
            >
              Search, preview, and collect free creative assets from one quiet place.
            </motion.p>

            {/* Floating Liquid Glass Search Bar */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="mx-auto mt-9 max-w-xl"
            >
              <SearchBar
                value={heroQuery}
                onChange={setHeroQuery}
                onSubmit={handleSearch}
                variant="hero"
              />

              {/* Ultra-minimal Suggestion Pills */}
              <div className="mt-5 flex flex-wrap items-center justify-center gap-2">
                {POPULAR_SEARCHES.slice(0, 5).map((pill) => (
                  <button
                    key={pill}
                    type="button"
                    onClick={() => handleSearch(pill)}
                    className="liquid-glass-subtle cursor-pointer rounded-full px-3.5 py-1.5 text-[11.5px] text-[#D1D1D6]/85 transition-all hover:border-white/30 hover:text-[#F5F5F0]"
                  >
                    {pill}
                  </button>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Minimal Nothing OS Widget Row (quiet floating glass telemetry) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="mx-auto mt-14 grid max-w-3xl grid-cols-3 gap-3 sm:mt-16 sm:gap-4"
          >
            <div className="liquid-glass-subtle flex flex-col justify-between rounded-[24px] p-4 sm:p-5">
              <span className="font-nothing text-[10px] uppercase text-[#8E8E93]">ASSETS</span>
              <span className="font-nothing mt-2 text-2xl text-[#F5F5F0] sm:text-3xl">
                {String(MOCK_ASSETS.length).padStart(2, '0')}
              </span>
              <div className="mt-3 flex gap-1">
                {Array.from({ length: 8 }).map((_, i) => (
                  <span
                    key={i}
                    className={cn(
                      'h-1.5 w-1.5 rounded-full',
                      i < 6 ? 'bg-[#C6FF35]' : 'bg-white/15'
                    )}
                  />
                ))}
              </div>
            </div>

            <div className="liquid-glass-subtle flex flex-col justify-between rounded-[24px] p-4 sm:p-5">
              <span className="font-nothing text-[10px] uppercase text-[#8E8E93]">BOARDS</span>
              <span className="font-nothing mt-2 text-2xl text-[#F5F5F0] sm:text-3xl">
                0{FEATURED_COLLECTIONS.length}
              </span>
              <span className="font-nothing mt-3 text-[10px] text-[#A1A1A6]">CURATED</span>
            </div>

            <button
              type="button"
              onClick={() => onPreview(MOCK_ASSETS[0])}
              className="liquid-glass-subtle group flex cursor-pointer flex-col justify-between rounded-[24px] p-4 text-left transition-colors hover:border-white/25 sm:p-5"
            >
              <div className="flex items-center justify-between">
                <span className="font-nothing text-[10px] uppercase text-[#8E8E93]">FOCUS</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-[#8E8E93] transition-colors group-hover:text-[#C6FF35]" />
              </div>
              <span className="font-nothing mt-2 truncate text-lg text-[#F5F5F0] sm:text-2xl">
                3D / 4K
              </span>
              <span className="font-nothing mt-3 text-[10px] text-[#C6FF35]">PREVIEW</span>
            </button>
          </motion.div>
        </div>
      </section>

      {/* ================= CATEGORY PILL DOCK ================= */}
      <CategoryNav active={activeCategory} onChange={setActiveCategory} />

      {/* ================= FEATURED COLLECTIONS ================= */}
      <section className="mx-auto max-w-[1320px] px-4 py-14 sm:px-6 sm:py-20 lg:px-10">
        <div className="mb-10 flex items-end justify-between gap-4">
          <div>
            <span className="font-nothing text-[11px] uppercase text-[#8E8E93]">
              01 · COLLECTIONS
            </span>
            <h2 className="mt-2 font-[var(--font-display)] text-2xl font-semibold tracking-[-0.03em] text-[#F5F5F0] sm:text-4xl">
              Curated sets<span className="text-[#C6FF35]">.</span>
            </h2>
          </div>
          <button
            type="button"
            onClick={() => navigate('/collections')}
            className="liquid-glass-subtle inline-flex cursor-pointer items-center gap-1.5 rounded-full px-4 py-2 text-xs font-medium text-[#F5F5F0] transition-colors hover:border-white/25"
          >
            All sets
            <ArrowUpRight className="h-3.5 w-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-12">
          {FEATURED_COLLECTIONS.map((col, idx) => {
            const spanClass =
              idx === 0
                ? 'lg:col-span-7 lg:row-span-2 min-h-[280px] lg:min-h-[440px]'
                : idx === 1 || idx === 2
                ? 'lg:col-span-5 min-h-[210px]'
                : 'lg:col-span-4 min-h-[230px]';

            return (
              <motion.button
                key={col.id}
                type="button"
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 'some' }}
                transition={{ duration: 0.45, delay: idx * 0.04, ease: [0.22, 1, 0.36, 1] }}
                onClick={() => navigate(`/search?q=${encodeURIComponent(col.filterQuery)}`)}
                className={cn(
                  'group relative flex cursor-pointer flex-col justify-end overflow-hidden rounded-[26px] border border-white/[0.09] bg-[#0F0F11] p-5 text-left transition-all duration-300 hover:border-white/25 sm:p-6',
                  spanClass
                )}
              >
                <img
                  src={col.coverImage}
                  alt={col.title}
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent" />

                <div className="on-media-dark relative z-10 flex items-end justify-between gap-4">
                  <div>
                    <span className="font-nothing text-[10px] uppercase text-[#C6FF35]">
                      {col.tag}
                    </span>
                    <h3
                      className={cn(
                        'mt-1 font-[var(--font-display)] font-semibold tracking-[-0.025em] text-[#F5F5F0]',
                        idx === 0 ? 'text-2xl sm:text-3xl' : 'text-lg sm:text-xl'
                      )}
                    >
                      {col.title}
                    </h3>
                  </div>
                  <span className="shrink-0 rounded-full border border-white/20 bg-black/55 px-3 py-1 font-nothing text-[10px] text-[#F5F5F0] backdrop-blur-md">
                    {col.assetCount}
                  </span>
                </div>
              </motion.button>
            );
          })}
        </div>
      </section>

      {/* ================= TRENDING ASSETS ================= */}
      <section className="mx-auto max-w-[1320px] px-4 py-6 sm:px-6 lg:px-10">
        <div className="mb-10 flex items-end justify-between gap-4">
          <div>
            <span className="font-nothing text-[11px] uppercase text-[#8E8E93]">
              02 · DISCOVER
            </span>
            <h2 className="mt-2 font-[var(--font-display)] text-2xl font-semibold tracking-[-0.03em] text-[#F5F5F0] sm:text-4xl">
              Trending<span className="text-[#C6FF35]">.</span>
            </h2>
          </div>

          <button
            type="button"
            onClick={() => navigate('/search')}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-[#F5F5F0] px-4 py-2 text-xs font-semibold text-[#050505] transition-colors hover:bg-[#C6FF35]"
          >
            Explore all
            <ArrowUpRight className="h-3.5 w-3.5" />
          </button>
        </div>

        <AssetGrid
          assets={trendingAssets}
          isSaved={isSaved}
          onToggleSave={onToggleSave}
          onPreview={onPreview}
        />
      </section>
    </div>
  );
}
