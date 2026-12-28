import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Sparkles, X, Cpu } from 'lucide-react';
import { parseNaturalPrompt } from '../lib/queryParser';
import type { ParsedPromptChip, ParsedPromptResult } from '../types/asset';
import { cn } from '../lib/utils';

interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
  onSubmit: (query: string, parsed?: ParsedPromptResult) => void;
  placeholder?: string;
  variant?: 'hero' | 'compact';
  initialAiOpen?: boolean;
  className?: string;
}

const EXAMPLE_PROMPT =
  'I need a futuristic 3D render of a transparent glass sphere floating in a dark obsidian environment, suitable for a premium SaaS landing page.';

export function SearchBar({
  value,
  onChange,
  onSubmit,
  placeholder = 'Search anything...',
  variant = 'hero',
  initialAiOpen = false,
  className,
}: SearchBarProps) {
  const [focused, setFocused] = useState(false);
  const [aiMode, setAiMode] = useState(initialAiOpen);
  const [promptText, setPromptText] = useState('');
  const [removedChipIds, setRemovedChipIds] = useState<string[]>([]);

  const parsed: ParsedPromptResult | null = aiMode && promptText.trim().length > 2
    ? parseNaturalPrompt(promptText)
    : null;

  const activeChips: ParsedPromptChip[] = parsed
    ? parsed.chips.filter((c) => !removedChipIds.includes(c.id))
    : [];

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (aiMode && promptText.trim()) {
      const result = parseNaturalPrompt(promptText);
      const filteredResult: ParsedPromptResult = {
        ...result,
        chips: result.chips.filter((c) => !removedChipIds.includes(c.id)),
      };
      onSubmit(promptText.trim(), filteredResult);
      return;
    }
    onSubmit(value.trim());
  };

  const toggleChip = (id: string) => {
    setRemovedChipIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  return (
    <div className={cn('w-full', className)}>
      <form
        onSubmit={handleFormSubmit}
        className={cn(
          'liquid-glass relative transition-all duration-300',
          aiMode ? 'rounded-[28px]' : 'rounded-full',
          focused && 'border-white/30 shadow-[inset_0_1px_0_rgba(255,255,255,0.28),0_20px_60px_-24px_rgba(0,0,0,0.95)]',
          variant === 'hero' ? 'p-2 sm:p-2.5' : 'p-1.5'
        )}
      >
        <div className="flex items-center gap-2 sm:gap-2.5">
          {/* Minimal AI sparkle circle */}
          <button
            type="button"
            onClick={() => {
              setAiMode((prev) => !prev);
              setRemovedChipIds([]);
            }}
            title={aiMode ? 'Switch to standard search' : 'Describe what you imagine'}
            className={cn(
              'flex shrink-0 cursor-pointer items-center justify-center rounded-full border transition-colors',
              variant === 'hero' ? 'h-10 w-10' : 'h-8 w-8',
              aiMode
                ? 'border-[#C6FF35]/60 bg-[#C6FF35]/15 text-[#C6FF35]'
                : 'border-white/[0.1] bg-white/[0.05] text-[#F5F5F0]/80 hover:text-[#C6FF35]'
            )}
          >
            <Sparkles className="h-3.5 w-3.5" strokeWidth={1.9} />
          </button>

          {!aiMode ? (
            <input
              type="text"
              value={value}
              onChange={(e) => onChange(e.target.value)}
              onFocus={() => setFocused(true)}
              onBlur={() => setFocused(false)}
              placeholder={placeholder}
              aria-label="Search creative assets"
              className={cn(
                'w-full bg-transparent text-[#F5F5F0] placeholder:text-[#8E8E93] focus:outline-none',
                variant === 'hero' ? 'py-1.5 text-[15px] sm:text-[16px]' : 'py-1 text-sm'
              )}
            />
          ) : (
            <div className="flex flex-1 items-center gap-2 py-1 text-sm text-[#F5F5F0]">
              <span className="font-nothing text-[11px] uppercase text-[#C6FF35]">
                PROMPT
              </span>
              <span className="hidden text-xs text-[#8E8E93] sm:inline">
                describe mood, subject & palette
              </span>
            </div>
          )}

          {value && !aiMode && (
            <button
              type="button"
              onClick={() => onChange('')}
              aria-label="Clear search"
              className="flex h-7 w-7 shrink-0 cursor-pointer items-center justify-center rounded-full text-[#8E8E93] hover:bg-white/10 hover:text-[#F5F5F0]"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          )}

          <button
            type="button"
            onClick={() => {
              setAiMode((prev) => !prev);
              setRemovedChipIds([]);
            }}
            className="hidden shrink-0 cursor-pointer items-center rounded-full border border-white/[0.1] bg-white/[0.04] px-3.5 py-2 text-[11.5px] font-medium text-[#A1A1A6] transition-colors hover:border-white/25 hover:text-[#F5F5F0] sm:inline-flex"
          >
            {aiMode ? 'Simple' : 'Describe'}
          </button>

          {/* Circular Arrow Submit (Apple / Nothing fusion) */}
          <button
            type="submit"
            aria-label="Run search"
            className={cn(
              'flex shrink-0 cursor-pointer items-center justify-center rounded-full bg-[#F5F5F0] text-[#050505] transition-all hover:bg-[#C6FF35] active:scale-95',
              variant === 'hero' ? 'h-10 w-10' : 'h-8 w-8'
            )}
          >
            <ArrowRight className="h-4 w-4" strokeWidth={2.2} />
          </button>
        </div>

        {/* Expandable Prompt Composer */}
        <AnimatePresence>
          {aiMode && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
              className="overflow-hidden"
            >
              <div className="mt-3 border-t border-white/[0.1] px-1 pt-3 pb-1">
                <textarea
                  value={promptText}
                  onChange={(e) => {
                    setPromptText(e.target.value);
                    setRemovedChipIds([]);
                  }}
                  onFocus={() => setFocused(true)}
                  onBlur={() => setFocused(false)}
                  rows={3}
                  placeholder={EXAMPLE_PROMPT}
                  aria-label="Describe the creative asset you imagine"
                  className="w-full resize-none rounded-2xl border border-white/[0.08] bg-black/40 p-3.5 text-sm leading-relaxed text-[#F5F5F0] placeholder:text-[#6B6B70] focus:border-white/25 focus:outline-none"
                />

                <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 px-1">
                  <button
                    type="button"
                    onClick={() => {
                      setPromptText(EXAMPLE_PROMPT);
                      setRemovedChipIds([]);
                    }}
                    className="cursor-pointer text-[11.5px] text-[#A1A1A6] underline decoration-white/20 underline-offset-4 hover:text-[#F5F5F0]"
                  >
                    Try example prompt
                  </button>
                  <span className="font-nothing inline-flex items-center gap-1.5 text-[10px] text-[#8E8E93]">
                    <Cpu className="h-3 w-3 text-[#C6FF35]" />
                    LOCAL PARSER
                  </span>
                </div>

                {activeChips.length > 0 && (
                  <div className="mt-3 flex flex-wrap items-center gap-1.5 border-t border-white/[0.08] pt-3">
                    {activeChips.map((chip) => (
                      <button
                        key={chip.id}
                        type="button"
                        onClick={() => toggleChip(chip.id)}
                        className="group inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-white/[0.14] bg-white/[0.06] px-3 py-1 text-[11px] text-[#F5F5F0] hover:border-[#C6FF35]/60"
                      >
                        <span className="font-nothing text-[9px] uppercase text-[#C6FF35]">
                          {chip.kind}
                        </span>
                        <span>{chip.label}</span>
                        <X className="h-3 w-3 text-[#8E8E93] group-hover:text-[#F5F5F0]" />
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </form>
    </div>
  );
}
