import { AnimatePresence, motion } from 'framer-motion';
import { Check, Info } from 'lucide-react';
import { cn } from '../lib/utils';

interface ToastProps {
  message: string | null;
  tone?: 'default' | 'success';
}

/**
 * Floating Apple Liquid Glass toast feedback capsule.
 */
export function Toast({ message, tone = 'default' }: ToastProps) {
  return (
    <AnimatePresence>
      {message && (
        <motion.div
          role="status"
          aria-live="polite"
          initial={{ opacity: 0, y: 16, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 12, scale: 0.96 }}
          transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
          className="liquid-glass-dark pointer-events-none fixed bottom-6 left-1/2 z-50 flex -translate-x-1/2 items-center gap-2 rounded-full px-4 py-2.5 text-xs font-medium text-[#F5F5F0]"
        >
          {tone === 'success' ? (
            <Check className="h-3.5 w-3.5 text-[#C6FF35]" strokeWidth={2.4} />
          ) : (
            <Info className="h-3.5 w-3.5 text-[#A1A1A6]" />
          )}
          <span className={cn('whitespace-nowrap')}>{message}</span>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
