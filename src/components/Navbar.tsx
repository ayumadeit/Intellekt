import { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Bookmark, Menu, Moon, Search, Sun, X } from 'lucide-react';
import { SuperstashLogo } from './SuperstashLogo';
import type { ThemeMode } from '../hooks/useTheme';
import { cn } from '../lib/utils';

interface NavbarProps {
  savedCount: number;
  theme: ThemeMode;
  onToggleTheme: () => void;
}

const NAV_LINKS = [
  { to: '/search', label: 'Explore' },
  { to: '/#categories', label: 'Categories' },
  { to: '/collections', label: 'Collections' },
  { to: '/about', label: 'About' },
];

export function Navbar({ savedCount, theme, onToggleTheme }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();

  const handleNavClick = (to: string) => {
    setMenuOpen(false);
    if (to.startsWith('/#')) {
      navigate('/');
      const id = to.slice(2);
      setTimeout(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
      }, 80);
    }
  };

  return (
    <header className="sticky top-0 z-40 w-full px-3 pt-3 sm:px-6 sm:pt-4">
      {/* Floating Apple Liquid Glass Capsule */}
      <div className="liquid-glass-dark mx-auto flex h-14 max-w-[1200px] items-center justify-between rounded-full px-3 sm:px-4">
        {/* Left: Official Brand */}
        <Link
          to="/"
          className="group flex items-center gap-2 rounded-full pl-0.5 pr-2 focus:outline-none focus-visible:ring-1 focus-visible:ring-[#C6FF35]"
          aria-label="Superstash Home"
        >
          <SuperstashLogo size="sm" showWordmark />
        </Link>

        {/* Center: Minimal Nav */}
        <nav className="hidden items-center gap-0.5 md:flex" aria-label="Primary navigation">
          {NAV_LINKS.map((item) => {
            if (item.to.startsWith('/#')) {
              return (
                <button
                  key={item.label}
                  type="button"
                  onClick={() => handleNavClick(item.to)}
                  className="cursor-pointer rounded-full px-4 py-1.5 text-[12.5px] font-medium text-[#A1A1A6] transition-colors hover:bg-white/[0.06] hover:text-[#F5F5F0]"
                >
                  {item.label}
                </button>
              );
            }
            return (
              <NavLink
                key={item.label}
                to={item.to}
                className={({ isActive }) =>
                  cn(
                    'rounded-full px-4 py-1.5 text-[12.5px] font-medium transition-all duration-200',
                    isActive
                      ? 'bg-[#F5F5F0] text-[#050505] shadow-sm'
                      : 'text-[#A1A1A6] hover:bg-white/[0.06] hover:text-[#F5F5F0]'
                  )
                }
              >
                {item.label}
              </NavLink>
            );
          })}
        </nav>

        {/* Right: Minimal Circular Controls (Nothing OS feel) */}
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-white/[0.1] bg-white/[0.05] text-[#F5F5F0] transition-colors hover:border-white/25 hover:bg-white/[0.1]"
          >
            {theme === 'dark' ? (
              <Sun className="h-3.5 w-3.5" strokeWidth={1.8} />
            ) : (
              <Moon className="h-3.5 w-3.5" strokeWidth={1.8} />
            )}
          </button>

          <button
            type="button"
            onClick={() => navigate('/search')}
            aria-label="Search assets"
            className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-white/[0.1] bg-white/[0.05] text-[#F5F5F0] transition-colors hover:border-white/25 hover:bg-white/[0.1]"
          >
            <Search className="h-3.5 w-3.5" strokeWidth={1.8} />
          </button>

          <Link
            to="/collections"
            aria-label={`Saved assets (${savedCount})`}
            className="relative flex h-9 w-9 items-center justify-center rounded-full border border-white/[0.1] bg-white/[0.05] text-[#F5F5F0] transition-colors hover:border-white/25 hover:bg-white/[0.1]"
          >
            <Bookmark className="h-3.5 w-3.5" strokeWidth={1.8} />
            {savedCount > 0 && (
              <span className="font-nothing absolute -right-0.5 -top-0.5 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-[#C6FF35] px-1 text-[9px] leading-none text-[#050505]">
                {savedCount > 99 ? '99' : savedCount}
              </span>
            )}
          </Link>

          <Link
            to="/search"
            className="hidden h-9 items-center rounded-full bg-[#F5F5F0] px-4 text-[12.5px] font-semibold tracking-[-0.01em] text-[#050505] transition-colors hover:bg-[#C6FF35] sm:inline-flex"
          >
            Open stash
          </Link>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            aria-expanded={menuOpen}
            className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-white/[0.1] bg-white/[0.05] text-[#F5F5F0] md:hidden"
          >
            {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Liquid Glass Drawer */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="liquid-glass-dark mx-auto mt-2 max-w-[1200px] overflow-hidden rounded-3xl p-2 md:hidden"
          >
            <nav className="flex flex-col gap-0.5" aria-label="Mobile navigation">
              {NAV_LINKS.map((item) => {
                if (item.to.startsWith('/#')) {
                  return (
                    <button
                      key={item.label}
                      type="button"
                      onClick={() => handleNavClick(item.to)}
                      className="flex items-center justify-between rounded-2xl px-4 py-3 text-left text-sm font-medium text-[#F5F5F0] hover:bg-white/[0.06]"
                    >
                      <span>{item.label}</span>
                      <span className="font-nothing text-[11px] text-[#8E8E93]">→</span>
                    </button>
                  );
                }
                return (
                  <NavLink
                    key={item.label}
                    to={item.to}
                    onClick={() => setMenuOpen(false)}
                    className={({ isActive }) =>
                      cn(
                        'flex items-center justify-between rounded-2xl px-4 py-3 text-sm font-medium transition-colors',
                        isActive
                          ? 'bg-[#F5F5F0] text-[#050505]'
                          : 'text-[#F5F5F0] hover:bg-white/[0.06]'
                      )
                    }
                  >
                    <span>{item.label}</span>
                    <span className="font-nothing text-[11px] opacity-60">→</span>
                  </NavLink>
                );
              })}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
