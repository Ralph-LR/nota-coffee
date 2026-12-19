import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X } from 'lucide-react';
import { SHOP_CONFIG, type LegalDocId } from '../shopConfig';

interface LegalModalProps {
  docId: LegalDocId | null;
  onClose: () => void;
}

const APPLE_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

export function LegalModal({ docId, onClose }: LegalModalProps) {
  const doc = docId ? SHOP_CONFIG.legal.documents[docId] : null;

  useEffect(() => {
    if (!doc) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('keydown', onKey);
    };
  }, [doc, onClose]);

  return (
    <AnimatePresence>
      {doc && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          role="dialog"
          aria-modal="true"
          aria-label={doc.title}
          onClick={(e) => {
            if (e.target === e.currentTarget) onClose();
          }}
          data-lenis-prevent
          className="fixed inset-0 z-[70] flex items-center justify-center p-4 sm:p-6 bg-black/72 backdrop-blur-md overscroll-contain"
        >
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 14, scale: 0.97 }}
            transition={{ duration: 0.32, ease: APPLE_EASE }}
            data-lenis-prevent
            className="relative w-full max-w-2xl max-h-[85vh] overflow-y-auto overscroll-contain rounded-3xl liquid-glass"
          >
            <div className="sticky top-0 z-20 flex items-start justify-between gap-4 px-6 sm:px-8 py-6 border-b border-[var(--border-hairline)] backdrop-blur-2xl bg-[#120f0d]/80">
              <div>
                <h2 className="font-display text-2xl sm:text-3xl font-medium text-[#f6f2ed] leading-tight">
                  {doc.title}
                </h2>
                <p className="mt-1.5 text-xs text-[#9c9084]">{doc.updatedAt}</p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Закрыть документ"
                className="inline-flex items-center justify-center w-10 h-10 rounded-full liquid-glass-btn text-[#d7ccc0] hover:text-white cursor-pointer shrink-0"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="relative z-10 p-6 sm:p-8 space-y-6">
              {doc.sections.map((section) => (
                <div key={section.heading} className="space-y-2">
                  <h3 className="text-sm sm:text-base font-semibold text-[#f5f1ec]">
                    {section.heading}
                  </h3>
                  <p className="text-sm text-[#b7aca0] leading-relaxed">{section.text}</p>
                </div>
              ))}

              <div className="pt-6 border-t border-[var(--border-hairline)] text-xs text-[#8f8377] leading-relaxed">
                {SHOP_CONFIG.legal.entityName} · ИНН {SHOP_CONFIG.legal.inn} · ОГРНИП{' '}
                {SHOP_CONFIG.legal.ogrnip}
                <br />
                {SHOP_CONFIG.legal.legalAddress}
              </div>

              <button
                type="button"
                onClick={onClose}
                className="shimmer-btn shimmer-btn-dark liquid-btn-primary min-h-[46px] px-7 py-2.5 rounded-full text-sm font-semibold cursor-pointer"
              >
                <span className="relative z-10">Понятно</span>
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
