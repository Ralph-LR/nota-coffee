import { AnimatePresence, motion } from 'framer-motion';
import { Check, Info } from 'lucide-react';

export interface ToastState {
  message: string;
  kind?: 'success' | 'info';
}

interface ToastProps {
  toast: ToastState | null;
}

export function Toast({ toast }: ToastProps) {
  return (
    <AnimatePresence>
      {toast && (
        <motion.div
          role="status"
          aria-live="polite"
          initial={{ opacity: 0, y: 18, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 12, scale: 0.96 }}
          transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
          className="fixed bottom-24 left-1/2 -translate-x-1/2 z-50 px-5 py-3 rounded-full liquid-glass flex items-center gap-2.5 text-sm font-medium text-[var(--text-primary)] whitespace-nowrap max-w-[92vw]"
        >
          {toast.kind === 'info' ? (
            <Info className="w-4 h-4 shrink-0 text-[var(--accent)]" strokeWidth={2} />
          ) : (
            <Check className="w-4 h-4 shrink-0 text-[var(--accent)]" strokeWidth={2.2} />
          )}
          <span className="truncate">{toast.message}</span>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
