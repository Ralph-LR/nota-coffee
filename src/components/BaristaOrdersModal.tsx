import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X } from 'lucide-react';
import {
  formatOrderSummary,
  ORDER_STATUS_META,
  type DemoOrder,
  type OrderStatus,
} from '../types/orders';

interface BaristaOrdersModalProps {
  isOpen: boolean;
  orders: DemoOrder[];
  onChangeStatus: (orderId: string, status: OrderStatus) => void;
  onClose: () => void;
}

const STATUS_SEQUENCE: OrderStatus[] = ['new', 'preparing', 'ready'];
const APPLE_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];
const formatPrice = (price: number) => `${price.toLocaleString('ru-RU')} ₽`;

export function BaristaOrdersModal({
  isOpen,
  orders,
  onChangeStatus,
  onClose,
}: BaristaOrdersModalProps) {
  const [filter, setFilter] = useState<'all' | OrderStatus>('all');

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  const filtered = filter === 'all' ? orders : orders.filter((o) => o.status === filter);
  const newCount = orders.filter((o) => o.status === 'new').length;

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          data-lenis-prevent
          className="fixed inset-0 z-[70] flex items-end sm:items-center justify-center p-0 sm:p-6 bg-black/80 backdrop-blur-sm overscroll-contain"
          role="dialog"
          aria-modal="true"
          aria-label="Панель заказов"
          onClick={(e) => {
            if (e.target === e.currentTarget) onClose();
          }}
        >
          <motion.div
            initial={{ opacity: 0, y: 28, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 18, scale: 0.97 }}
            transition={{ duration: 0.26, ease: APPLE_EASE }}
            data-lenis-prevent
            className="relative w-full max-w-4xl max-h-[88svh] overflow-y-auto overscroll-contain rounded-t-2xl sm:rounded-2xl bg-[#0C0C0C]/98 border border-white/10 shadow-[0_36px_90px_-24px_rgba(0,0,0,0.95)]"
          >
            {/* Header */}
            <div className="sticky top-0 z-20 px-6 py-5 border-b border-white/10 bg-[#0C0C0C]/96 backdrop-blur-sm flex items-start justify-between gap-4">
              <div>
                <div className="flex items-center gap-3">
                  <h2 className="font-display text-2xl font-medium text-[#f6f2ed] leading-tight">
                    Панель заказов
                  </h2>
                  {newCount > 0 && (
                    <span className="px-2.5 py-0.5 rounded-full text-[11px] font-medium bg-[#d49860]/16 border border-[#d49860]/35 text-[#e6c89d] tabular-nums">
                      {newCount} {newCount === 1 ? 'новый' : 'новых'}
                    </span>
                  )}
                </div>
                <p className="mt-1 text-xs text-[#8f8377]">
                  Демо-лента бариста · статусы обновляются локально
                </p>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Закрыть панель заказов"
                className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-white/[0.05] border border-white/10 text-[#bfb3a6] hover:text-[#f6f2ed] hover:border-white/25 transition-colors cursor-pointer shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-6">
              {/* Filter pills */}
              <div className="flex flex-wrap items-center gap-1.5 mb-5">
                {(['all', ...STATUS_SEQUENCE] as const).map((tab) => {
                  const active = filter === tab;
                  const label = tab === 'all' ? 'Все' : ORDER_STATUS_META[tab].label;
                  const count =
                    tab === 'all' ? orders.length : orders.filter((o) => o.status === tab).length;
                  return (
                    <button
                      key={tab}
                      type="button"
                      onClick={() => setFilter(tab)}
                      className={`px-3.5 py-1.5 rounded-full text-xs font-medium border transition-colors cursor-pointer tabular-nums ${
                        active
                          ? 'bg-[#f5f0e8] border-[#f5f0e8] text-[#0a0a0a]'
                          : 'bg-[#121212] border-white/10 text-[#a99e92] hover:border-white/25 hover:text-[#f2ece4]'
                      }`}
                    >
                      {label} · {count}
                    </button>
                  );
                })}
              </div>

              {filtered.length === 0 ? (
                <div className="py-12 text-center text-sm text-[#8f8377] border border-white/10 rounded-2xl bg-[#121212]/60">
                  В этом фильтре заказов пока нет.
                </div>
              ) : (
                <>
                  {/* Desktop table */}
                  <div className="hidden md:block rounded-2xl border border-white/10 overflow-hidden bg-[#121212]/70">
                    <table className="w-full text-left border-collapse">
                      <thead>
                        <tr className="border-b border-white/10 text-[11px] uppercase tracking-[0.12em] text-[#83776b]">
                          <th className="py-3 px-4 font-medium"># заказа</th>
                          <th className="py-3 px-4 font-medium">Время</th>
                          <th className="py-3 px-4 font-medium">Состав</th>
                          <th className="py-3 px-4 font-medium text-right">Сумма</th>
                          <th className="py-3 px-4 font-medium">Оплата</th>
                          <th className="py-3 px-4 font-medium text-right">Статус</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-white/[0.07] text-sm">
                        {filtered.map((order) => (
                          <tr key={order.id} className="hover:bg-white/[0.02] transition-colors">
                            <td className="py-4 px-4 font-mono text-xs text-[#f2ece4] tabular-nums whitespace-nowrap">
                              #{order.number}
                            </td>
                            <td className="py-4 px-4 text-xs text-[#a99e92] tabular-nums whitespace-nowrap">
                              {order.timeLabel}
                            </td>
                            <td className="py-4 px-4 max-w-[260px]">
                              <p className="text-[13px] text-[#e8dfd5] leading-snug">
                                {formatOrderSummary(order.items)}
                              </p>
                              <p className="mt-1 text-[11px] text-[#83776b]">
                                {order.pickupLabel}
                              </p>
                            </td>
                            <td className="py-4 px-4 text-right font-medium text-[#f6f2ed] tabular-nums whitespace-nowrap">
                              {formatPrice(order.total)}
                            </td>
                            <td className="py-4 px-4 text-xs text-[#b7aca0] whitespace-nowrap">
                              {order.paymentLabel}
                            </td>
                            <td className="py-4 px-4 text-right whitespace-nowrap">
                              <div className="inline-flex items-center p-0.5 rounded-full bg-[#0A0A0A] border border-white/10">
                                {STATUS_SEQUENCE.map((st) => {
                                  const selected = order.status === st;
                                  return (
                                    <button
                                      key={st}
                                      type="button"
                                      onClick={() => onChangeStatus(order.id, st)}
                                      className={`px-2.5 py-1 rounded-full text-[11px] font-medium transition-colors cursor-pointer whitespace-nowrap ${
                                        selected
                                          ? st === 'new'
                                            ? 'bg-[#d49860]/20 text-[#e6c89d]'
                                            : st === 'preparing'
                                              ? 'bg-white/[0.14] text-[#f6f2ed]'
                                              : 'bg-[#f5f0e8] text-[#0a0a0a]'
                                          : 'text-[#7c7166] hover:text-[#cfc3b6]'
                                      }`}
                                    >
                                      {ORDER_STATUS_META[st].label}
                                    </button>
                                  );
                                })}
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>

                  {/* Mobile cards */}
                  <div className="md:hidden space-y-3">
                    {filtered.map((order) => (
                      <article
                        key={order.id}
                        className="rounded-2xl border border-white/10 bg-[#121212] p-4 space-y-3"
                      >
                        <div className="flex items-center justify-between gap-3">
                          <div className="flex items-center gap-2.5 font-mono text-xs tabular-nums">
                            <span className="text-[#f6f2ed]">#{order.number}</span>
                            <span className="text-white/20">·</span>
                            <span className="text-[#9e9286]">{order.timeLabel}</span>
                          </div>
                          <span className="text-sm font-medium text-[#f6f2ed] tabular-nums">
                            {formatPrice(order.total)}
                          </span>
                        </div>

                        <div>
                          <p className="text-xs text-[#e8dfd5] leading-relaxed">
                            {formatOrderSummary(order.items)}
                          </p>
                          <p className="mt-1 text-[11px] text-[#83776b]">
                            {order.pickupLabel} · {order.paymentLabel}
                          </p>
                        </div>

                        <div className="grid grid-cols-3 gap-1 p-1 rounded-full bg-[#0A0A0A] border border-white/10">
                          {STATUS_SEQUENCE.map((st) => {
                            const selected = order.status === st;
                            return (
                              <button
                                key={st}
                                type="button"
                                onClick={() => onChangeStatus(order.id, st)}
                                className={`py-1.5 rounded-full text-[11px] font-medium transition-colors cursor-pointer ${
                                  selected
                                    ? st === 'new'
                                      ? 'bg-[#d49860]/20 text-[#e6c89d]'
                                      : st === 'preparing'
                                        ? 'bg-white/[0.14] text-[#f6f2ed]'
                                        : 'bg-[#f5f0e8] text-[#0a0a0a]'
                                    : 'text-[#7c7166]'
                                }`}
                              >
                                {ORDER_STATUS_META[st].label}
                              </button>
                            );
                          })}
                        </div>
                      </article>
                    ))}
                  </div>
                </>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
