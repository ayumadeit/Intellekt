import { ArrowUpRight, Shield, Layers, Cpu } from 'lucide-react';
import { Link } from 'react-router-dom';
import { SuperstashLogo } from '../components/SuperstashLogo';
import { PROVIDER_CATALOG } from '../lib/providers';

export function About() {
  return (
    <div className="min-h-screen bg-[#080808]">
      <div className="mx-auto max-w-[1440px] px-4 py-16 sm:px-6 lg:px-10 lg:py-24">
        {/* Hero */}
        <div className="max-w-3xl">
          <SuperstashLogo size="lg" showWordmark />
          <p className="font-[var(--font-dot)] mt-10 text-[11px] uppercase tracking-[0.16em] text-[#C6FF35]">
            MANIFESTO / 001
          </p>
          <h1 className="mt-3 font-[var(--font-display)] text-4xl font-bold leading-[1.02] tracking-[-0.04em] text-[#F5F5F0] sm:text-5xl lg:text-6xl">
            Everything creative.
            <br />
            One <span className="text-[#C6FF35]">stash.</span>
          </h1>
          <p className="mt-6 font-[var(--font-editorial)] text-lg leading-relaxed text-[#929292]">
            Great creative work rarely starts from a single stock site. Superstash is designed as
            a quiet, fast, high-contrast command deck for discovering photography, motion,
            3D renders, icons, typography, and textures across permitted open-web providers.
          </p>
        </div>

        {/* Principles Grid */}
        <div className="mt-16 grid gap-5 md:grid-cols-3">
          {[
            {
              icon: Layers,
              index: '01',
              title: 'Unified Discovery',
              body: 'Search once across multiple asset disciplines instead of juggling a dozen tabs and inconsistent filters.',
            },
            {
              icon: Cpu,
              index: '02',
              title: 'Intentional Intelligence',
              body: 'Natural-language prompt mode parses subject, style, palette, and format into editable filter chips. This MVP uses a local deterministic parser ready for a live LLM backend.',
            },
            {
              icon: Shield,
              index: '03',
              title: 'Respectful Attribution',
              body: 'No scraping. No fake licenses. Every live integration will route through official provider APIs with transparent licensing and creator credit.',
            },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.index}
                className="flex flex-col justify-between rounded-3xl border border-white/[0.12] bg-[#111111] p-7"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="flex h-10 w-10 items-center justify-center rounded-full border border-white/[0.14] bg-[#171717] text-[#C6FF35]">
                      <Icon className="h-4 w-4" />
                    </span>
                    <span className="font-[var(--font-dot)] text-xs text-[#737373]">
                      {item.index}
                    </span>
                  </div>
                  <h2 className="mt-6 font-[var(--font-display)] text-xl font-semibold text-[#F5F5F0]">
                    {item.title}
                  </h2>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#929292]">{item.body}</p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Provider Abstraction Roadmap */}
        <section id="providers" className="mt-24 scroll-mt-24">
          <div className="mb-8 border-b border-white/[0.1] pb-5">
            <span className="font-[var(--font-dot)] text-[11px] uppercase tracking-[0.14em] text-[#C6FF35]">
              ARCHITECTURE / PROVIDERS
            </span>
            <h2 className="mt-2 font-[var(--font-display)] text-3xl font-bold tracking-[-0.03em] text-[#F5F5F0]">
              Provider abstraction & demo notice
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-[#929292]">
              This build is a complete frontend MVP using clearly labeled local demonstration
              data. The adapter interface in <code className="text-[#F5F5F0]">src/lib/providers.ts</code> is
              ready to connect official APIs below.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {PROVIDER_CATALOG.map((provider) => (
              <div
                key={provider.id}
                className="flex flex-col justify-between rounded-2xl border border-white/[0.12] bg-[#111111] p-5"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-[var(--font-display)] text-base font-semibold text-[#F5F5F0]">
                      {provider.name}
                    </h3>
                    <span
                      className={`font-[var(--font-dot)] rounded-full px-2.5 py-0.5 text-[10px] uppercase ${
                        provider.status === 'demo'
                          ? 'bg-[#C6FF35] text-[#080808]'
                          : 'border border-white/[0.12] text-[#929292]'
                      }`}
                    >
                      {provider.status === 'demo' ? 'ACTIVE DEMO' : 'PLANNED'}
                    </span>
                  </div>
                  <p className="mt-2.5 text-xs leading-relaxed text-[#929292]">
                    {provider.description}
                  </p>
                </div>
                <p className="mt-4 border-t border-white/[0.08] pt-3 text-[11px] text-[#737373]">
                  {provider.apiTermsNote}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Privacy & Terms */}
        <section id="privacy" className="mt-20 grid gap-6 border-t border-white/[0.1] pt-12 md:grid-cols-2">
          <div>
            <h3 className="font-[var(--font-display)] text-lg font-semibold text-[#F5F5F0]">
              Privacy
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#929292]">
              All bookmarks, collections, and recent search queries are stored exclusively in your
              browser via <code className="text-[#F5F5F0]">localStorage</code>. No account or
              external tracking is required in this frontend build.
            </p>
          </div>
          <div id="terms">
            <h3 className="font-[var(--font-display)] text-lg font-semibold text-[#F5F5F0]">
              Terms & Demonstration Assets
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#929292]">
              Assets displayed in this MVP are local demonstration visuals used to showcase the
              Superstash interface, search mechanics, and collection workflows. They do not
              represent live stock provider licensing claims.
            </p>
          </div>
        </section>

        <div className="mt-14">
          <Link
            to="/search"
            className="inline-flex items-center gap-2 rounded-full bg-[#C6FF35] px-6 py-3 text-sm font-semibold text-[#080808] transition-transform hover:scale-[1.02]"
          >
            Explore the asset engine
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}
