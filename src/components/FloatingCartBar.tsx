import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, ShoppingBag } from 'lucide-react';

interface FloatingCartBarProps {
  count: number;
  total: number;
  hidden: boolean;
  onOpen: () => void;
}

const formatPrice = (price: number) => `${price.toLocaleString('ru-RU')} ₽`;

/**
 * Плавающая панель-корзина из жидкого стекла внизу экрана:
 * «N шт. · сумма ₽ → Оформить».
 */
export function FloatingCartBar({ count, total, hidden, onOpen }: FloatingCartBarProps) {
  const show = count > 0 && !hidden;

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 0, y: 36, scale: 0.94 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 28, scale: 0.95 }}
          transition={{ type: 'spring', stiffness: 320, damping: 28 }}
          className="fixed bottom-5 sm:bottom-6 inset-x-0 z-40 px-4 flex justify-center pointer-events-none"
        >
          <button
            type="button"
            onClick={onOpen}
            className="pointer-events-auto shimmer-btn liquid-glass flex items-center justify-between gap-4 sm:gap-6 min-h-[58px] pl-4 pr-2.5 py-2 rounded-full text-[#f8f4ef] border border-white/[0.16] shadow-[0_28px_70px_-14px_rgba(0,0,0,0.92),inset_0_1px_0_rgba(255,255,255,0.28)] cursor-pointer max-w-md w-full sm:w-auto sm:min-w-[350px] hover:-translate-y-0.5 transition-transform"
          >
            <span className="liquid-refract-edge" aria-hidden="true" />

            <div className="relative z-10 flex items-center gap-3 min-w-0">
              <div className="w-9 h-9 rounded-full bg-white/[0.08] border border-white/[0.14] text-[#e0b284] flex items-center justify-center shrink-0">
                <ShoppingBag className="w-4 h-4" />
              </div>
              <div className="flex items-center gap-2 text-sm font-semibold tabular-nums whitespace-nowrap">
                <span>{count} шт.</span>
                <span className="text-white/30" aria-hidden="true">
                  ·
                </span>
                <span className="text-[#f8f4ef]">{formatPrice(total)}</span>
              </div>
            </div>

            <span className="relative z-10 inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-[#f6f2ed] text-[#0f0c0a] text-xs sm:text-sm font-semibold whitespace-nowrap shrink-0">
              <span>Оформить</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </span>
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
