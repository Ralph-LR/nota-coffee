import { AnimatePresence, motion } from 'framer-motion';
import { X } from 'lucide-react';
import { formatOrderSummary, type DemoOrder } from '../types/orders';

interface AdminPushNotificationProps {
  order: DemoOrder | null;
  onDismiss: () => void;
  onOpenPanel: () => void;
}

const formatPrice = (price: number) => `${price.toLocaleString('ru-RU')} ₽`;

export function AdminPushNotification({
  order,
  onDismiss,
  onOpenPanel,
}: AdminPushNotificationProps) {
  return (
    <AnimatePresence>
      {order && (
        <motion.aside
          initial={{ opacity: 0, x: 40, y: -8 }}
          animate={{ opacity: 1, x: 0, y: 0 }}
          exit={{ opacity: 0, x: 32, y: -6 }}
          transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
          role="status"
          aria-live="polite"
          className="fixed top-20 right-4 sm:right-6 z-[80] w-[calc(100vw-2rem)] max-w-[360px] rounded-2xl bg-[#141414]/95 border border-white/15 backdrop-blur-md shadow-[0_24px_56px_-18px_rgba(0,0,0,0.92)] p-4"
        >
          <div className="flex items-start justify-between gap-3">
            <button
              type="button"
              onClick={onOpenPanel}
              className="min-w-0 flex-1 text-left cursor-pointer group"
            >
              <div className="flex items-center gap-2">
                <span
                  className="w-1.5 h-1.5 rounded-full bg-[#d49860] shrink-0"
                  aria-hidden="true"
                />
                <p className="text-[13px] font-semibold text-[#f5f0e8] tabular-nums truncate group-hover:text-[#e6c89d] transition-colors">
                  Новый оплаченный заказ · #{order.number}
                </p>
              </div>
              <p className="mt-1.5 text-xs text-[#c7bbb0] leading-relaxed line-clamp-2 tabular-nums">
                {formatPrice(order.total)} · {order.paymentLabel} · Позиции:{' '}
                {formatOrderSummary(order.items)}
              </p>
              <p className="mt-2 text-[11px] text-[#83776b]">
                Зачислено на р/с · передано бариста
              </p>
            </button>

            <button
              type="button"
              onClick={onDismiss}
              aria-label="Закрыть уведомление"
              className="p-1 rounded-lg text-[#83776b] hover:text-[#f2ece4] hover:bg-white/[0.06] transition-colors cursor-pointer shrink-0"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        </motion.aside>
      )}
    </AnimatePresence>
  );
}
