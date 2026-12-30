import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { SuperstashLogo } from './SuperstashLogo';
import { CATEGORIES } from '../data/categories';

interface FooterProps {
  apiConnected?: boolean;
}

export function Footer({ apiConnected = false }: FooterProps) {
  return (
    <footer className="relative mt-24 border-t border-white/[0.12] bg-[#080808]">
      <div className="mx-auto max-w-[1440px] px-4 py-16 sm:px-6 lg:px-10 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-5">
            <SuperstashLogo size="lg" showWordmark />
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-[#929292]">
              A unified discovery interface for free creative assets across the open web.
              Built for designers, developers, filmmakers, and digital creators.
            </p>
            <div className="mt-6 inline-flex items-center gap-2 rounded-full border border-white/[0.12] bg-[#111111] px-3.5 py-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-[#C6FF35]" />
              <span className="font-[var(--font-dot)] text-[11px] uppercase tracking-[0.08em] text-[#F5F5F0]">
                {apiConnected ? 'API LIVE · PROVIDER-READY' : 'FRONTEND DEMO · PROVIDER-READY'}
              </span>
            </div>
          </div>

          {/* Links */}
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-7">
            <div>
              <h3 className="font-[var(--font-dot)] text-[11px] uppercase tracking-[0.12em] text-[#929292]">
                Explore
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm">
                <li>
                  <Link to="/search" className="text-[#F5F5F0]/80 transition-colors hover:text-[#C6FF35]">
                    All assets
                  </Link>
                </li>
                <li>
                  <Link to="/collections" className="text-[#F5F5F0]/80 transition-colors hover:text-[#C6FF35]">
                    Collections
                  </Link>
                </li>
                <li>
                  <Link to="/search?sort=popular" className="text-[#F5F5F0]/80 transition-colors hover:text-[#C6FF35]">
                    Trending now
                  </Link>
                </li>
                <li>
                  <Link to="/search?ai=1" className="text-[#F5F5F0]/80 transition-colors hover:text-[#C6FF35]">
                    AI Search mode
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-[var(--font-dot)] text-[11px] uppercase tracking-[0.12em] text-[#929292]">
                Categories
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm">
                {CATEGORIES.slice(1, 7).map((cat) => (
                  <li key={cat.id}>
                    <Link
                      to={`/search?type=${cat.id}`}
                      className="text-[#F5F5F0]/80 transition-colors hover:text-[#C6FF35]"
                    >
                      {cat.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="font-[var(--font-dot)] text-[11px] uppercase tracking-[0.12em] text-[#929292]">
                Platform
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm">
                <li>
                  <Link to="/about" className="text-[#F5F5F0]/80 transition-colors hover:text-[#C6FF35]">
                    About Superstash
                  </Link>
                </li>
                <li>
                  <Link to="/about#providers" className="text-[#F5F5F0]/80 transition-colors hover:text-[#C6FF35]">
                    Provider Terms
                  </Link>
                </li>
                <li>
                  <Link to="/about#privacy" className="inline-flex items-center gap-1 text-[#F5F5F0]/80 transition-colors hover:text-[#C6FF35]">
                    Privacy <ArrowUpRight className="h-3 w-3 opacity-60" />
                  </Link>
                </li>
                <li>
                  <Link to="/about#terms" className="inline-flex items-center gap-1 text-[#F5F5F0]/80 transition-colors hover:text-[#C6FF35]">
                    Terms <ArrowUpRight className="h-3 w-3 opacity-60" />
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Tagline Bar */}
        <div className="mt-16 flex flex-col gap-4 border-t border-white/[0.1] pt-8 sm:flex-row sm:items-end sm:justify-between">
          <p className="font-[var(--font-display)] text-3xl font-bold tracking-[-0.04em] text-[#F5F5F0] sm:text-4xl">
            Go find something cool<span className="text-[#C6FF35]">.</span>
          </p>
          <p className="font-[var(--font-dot)] text-[11px] uppercase tracking-[0.1em] text-[#929292]">
            © {new Date().getFullYear()} SUPERSTASH · ALL RIGHTS RESERVED
          </p>
        </div>
      </div>
    </footer>
  );
}
