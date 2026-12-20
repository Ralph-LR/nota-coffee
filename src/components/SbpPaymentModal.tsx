import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, Check, ChevronRight, ExternalLink, Loader2, X } from 'lucide-react';
import { QRCodeSVG } from 'qrcode.react';
import { SHOP_CONFIG } from '../shopConfig';
import { BANKS, type BankId, type PendingOrderDraft } from '../types/orders';
import { BankIcon, SbpLogo } from './PaymentLogos';

interface SbpPaymentModalProps {
  order: PendingOrderDraft | null;
  paid: boolean;
  onConfirmDemoPaid: () => void;
  onClose: () => void;
}

const APPLE_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];
const INITIAL_SECONDS = 14 * 60 + 59; // 14:59

const formatPrice = (price: number) => `${price.toLocaleString('ru-RU')} ₽`;

const formatCountdown = (seconds: number) => {
  const safe = Math.max(0, seconds);
  const mm = String(Math.floor(safe / 60)).padStart(2, '0');
  const ss = String(safe % 60).padStart(2, '0');
  return `${mm}:${ss}`;
};

export function SbpPaymentModal({
  order,
  paid,
  onConfirmDemoPaid,
  onClose,
}: SbpPaymentModalProps) {
  const [secondsLeft, setSecondsLeft] = useState(INITIAL_SECONDS);
  const [selectedBank, setSelectedBank] = useState<BankId | null>(null);
  const [openingBank, setOpeningBank] = useState(false);

  useEffect(() => {
    if (!order) return;
    setSecondsLeft(INITIAL_SECONDS);
    setSelectedBank(null);
    setOpeningBank(false);
  }, [order]);

  useEffect(() => {
    if (!order || paid) return;
    const id = window.setInterval(() => {
      setSecondsLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => window.clearInterval(id);
  }, [order, paid]);

  useEffect(() => {
    if (!order) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [order, onClose]);

  const activeBank = selectedBank ? BANKS.find((b) => b.id === selectedBank) ?? null : null;
  const qrPayload = order
    ? `https://qr.nspk.ru/AD10005N0TA${order.number}?type=02&bank=100000000001&sum=${order.total * 100}&cur=RUB&crc=0000`
    : '';

  const handleSelectBank = (bankId: BankId) => {
    setSelectedBank(bankId);
    setOpeningBank(true);
  };

  const handleResetBank = () => {
    setSelectedBank(null);
    setOpeningBank(false);
  };

  return (
    <AnimatePresence>
      {order && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          data-lenis-prevent
          className="fixed inset-0 z-[60] flex items-end sm:items-center justify-center p-0 sm:p-6 bg-black/80 backdrop-blur-sm overscroll-contain"
          role="dialog"
          aria-modal="true"
          aria-label={paid ? 'Оплата получена' : `Оплата заказа #${order.number}`}
          onClick={(e) => {
            if (e.target === e.currentTarget) onClose();
          }}
        >
          <motion.div
            initial={{ opacity: 0, y: 28, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 18, scale: 0.97 }}
            transition={{ duration: 0.28, ease: APPLE_EASE }}
            data-lenis-prevent
            className="relative w-full sm:max-w-[460px] max-h-[92svh] overflow-y-auto overscroll-contain rounded-t-2xl sm:rounded-2xl bg-[#0D0D0D]/96 border border-white/10 shadow-[0_36px_90px_-24px_rgba(0,0,0,0.95)] md:backdrop-blur-xl"
          >
            {/* Close button */}
            <button
              type="button"
              onClick={onClose}
              aria-label="Закрыть окно оплаты"
              className="absolute top-4 right-4 z-20 inline-flex items-center justify-center w-9 h-9 rounded-full bg-white/[0.05] border border-white/10 text-[#bfb3a6] hover:text-[#f6f2ed] hover:border-white/25 transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            <AnimatePresence mode="wait">
              {paid ? (
                <motion.div
                  key="receipt"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.3, ease: APPLE_EASE }}
                  className="p-6 sm:p-8"
                >
                  <div className="flex flex-col items-center text-center pt-2">
                    <div className="w-14 h-14 rounded-full border border-[#d49860]/50 bg-[#d49860]/[0.08] flex items-center justify-center text-[#e6c89d]">
                      <Check className="w-6 h-6" strokeWidth={1.8} />
                    </div>

                    <p className="mt-5 font-mono text-xs tracking-[0.2em] text-[#9e9286] uppercase tabular-nums">
                      Заказ #{order.number}
                    </p>
                    <h2 className="mt-2 font-display text-3xl font-medium text-[#f6f2ed] leading-tight">
                      Оплата получена
                    </h2>
                    <p className="mt-2 text-sm text-[#c7bbb0]">
                      Будет готово {order.readyIn}
                    </p>
                  </div>

                  {/* Clean receipt breakdown */}
                  <div className="mt-7 rounded-2xl border border-white/10 bg-[#121212]/90 divide-y divide-white/[0.08]">
                    <div className="p-4 space-y-2.5">
                      {order.items.map((item, idx) => (
                        <div
                          key={`${item.name}-${idx}`}
                          className="flex items-start justify-between gap-3 text-sm"
                        >
                          <div className="min-w-0">
                            <p className="text-[#f2ece4] truncate">
                              {item.name}
                              {item.qty > 1 && (
                                <span className="ml-1.5 text-[#9e9286] tabular-nums">
                                  ×{item.qty}
                                </span>
                              )}
                            </p>
                            {item.details && (
                              <p className="mt-0.5 text-xs text-[#8f8377] truncate">
                                {item.details}
                              </p>
                            )}
                          </div>
                          <span className="text-[#e6dcd0] tabular-nums whitespace-nowrap shrink-0">
                            {formatPrice(item.unitPrice * item.qty)}
                          </span>
                        </div>
                      ))}
                    </div>

                    <div className="p-4 space-y-1.5 text-xs text-[#9e9286]">
                      <div className="flex items-center justify-between gap-3">
                        <span>Получение</span>
                        <span className="text-[#e6dcd0] text-right">{order.pickupLabel}</span>
                      </div>
                      <div className="flex items-center justify-between gap-3">
                        <span>Оплата</span>
                        <span className="text-[#e6dcd0] text-right">{order.paymentLabel}</span>
                      </div>
                      {order.receiptEmail && (
                        <div className="flex items-center justify-between gap-3">
                          <span>Чек</span>
                          <span className="text-[#e6dcd0] truncate">{order.receiptEmail}</span>
                        </div>
                      )}
                      <div className="flex items-center justify-between gap-3">
                        <span>Кофейня</span>
                        <span className="text-[#e6dcd0] text-right">
                          {SHOP_CONFIG.location.streetAddress}
                        </span>
                      </div>
                    </div>

                    <div className="p-4 flex items-center justify-between gap-3">
                      <span className="text-xs uppercase tracking-[0.12em] text-[#9e9286]">
                        Итого
                      </span>
                      <span className="font-display text-2xl font-medium text-[#f6f2ed] tabular-nums">
                        {formatPrice(order.total)}
                      </span>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={onClose}
                    className="mt-6 w-full min-h-[48px] px-6 py-3 rounded-full bg-[#f5f0e8] text-[#0b0a09] text-sm font-semibold hover:bg-white transition-colors cursor-pointer"
                  >
                    Готово
                  </button>
                </motion.div>
              ) : (
                <motion.div
                  key="payment"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.24, ease: APPLE_EASE }}
                >
                  {/* Top summary header */}
                  <div className="px-6 pt-6 pb-5 border-b border-white/10 pr-16">
                    <div className="flex items-center gap-3 text-[#e8dfd5]">
                      <SbpLogo className="h-[18px] w-auto text-[#f2ece4] shrink-0" />
                      <span className="w-px h-3.5 bg-white/15" aria-hidden="true" />
                      <span className="font-mono text-xs tracking-[0.12em] text-[#a99e92] tabular-nums">
                        Заказ #{order.number}
                      </span>
                    </div>

                    <div className="mt-4 flex items-baseline justify-between gap-4">
                      <div className="font-display text-4xl font-medium text-[#f6f2ed] leading-none tabular-nums">
                        {formatPrice(order.total)}
                      </div>
                      <span className="text-xs text-[#9e9286] text-right">
                        {order.pickupLabel}
                      </span>
                    </div>
                  </div>

                  <div className="p-6">
                    {/* Desktop view (>= 768px): QR code center + compact bank row */}
                    <div className="hidden md:flex flex-col items-center">
                      {!activeBank ? (
                        <>
                          <div className="bg-white p-4 rounded-xl shadow-[0_18px_40px_-16px_rgba(0,0,0,0.8)]">
                            <QRCodeSVG
                              value={qrPayload}
                              size={188}
                              level="M"
                              fgColor="#0A0A0A"
                              bgColor="#FFFFFF"
                              includeMargin={false}
                            />
                          </div>

                          <p className="mt-5 text-sm text-[#e6dcd0] text-center max-w-[280px] leading-relaxed">
                            Отсканируйте камерой телефона для оплаты через СБП
                          </p>
                          <p className="mt-2 font-mono text-xs tracking-[0.14em] text-[#9e9286] tabular-nums">
                            {formatCountdown(secondsLeft)}
                          </p>

                          <div className="w-full mt-7 pt-5 border-t border-white/10">
                            <p className="text-[11px] uppercase tracking-[0.14em] text-[#8f8377] text-center mb-3.5">
                              Или выберите банк
                            </p>
                            <div className="grid grid-cols-2 gap-2.5">
                              {BANKS.map((bank) => (
                                <button
                                  key={bank.id}
                                  type="button"
                                  onClick={() => handleSelectBank(bank.id)}
                                  className="flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl bg-[#121212] border border-white/10 text-left text-xs font-medium text-[#ede6dd] hover:border-[#d49860]/50 hover:bg-[#181614] transition-colors cursor-pointer"
                                >
                                  <BankIcon bankId={bank.id} className="w-5 h-5 shrink-0" />
                                  <span className="truncate">{bank.name}</span>
                                </button>
                              ))}
                            </div>
                          </div>
                        </>
                      ) : (
                        <div className="w-full py-4 flex flex-col items-center text-center">
                          <div className="w-12 h-12 rounded-2xl bg-[#121212] border border-white/10 flex items-center justify-center">
                            <BankIcon bankId={activeBank.id} className="w-6 h-6" />
                          </div>
                          <p className="mt-4 text-base font-medium text-[#f6f2ed]">
                            {activeBank.name}
                          </p>
                          <div className="mt-3 inline-flex items-center gap-2 text-xs text-[#b7aca0]">
                            <Loader2 className="w-3.5 h-3.5 animate-spin text-[#d49860]" />
                            <span>Ожидаем подтверждение…</span>
                          </div>
                          <p className="mt-2 font-mono text-xs tracking-[0.14em] text-[#8f8377] tabular-nums">
                            {formatCountdown(secondsLeft)}
                          </p>

                          <button
                            type="button"
                            onClick={handleResetBank}
                            className="mt-6 inline-flex items-center gap-1.5 text-xs text-[#9e9286] hover:text-[#f2ece4] transition-colors cursor-pointer"
                          >
                            <ArrowLeft className="w-3.5 h-3.5" />
                            <span>Вернуться к QR-коду</span>
                          </button>
                        </div>
                      )}
                    </div>

                    {/* Mobile view (< 768px): bank list directly */}
                    <div className="flex md:hidden flex-col">
                      {!activeBank ? (
                        <>
                          <div className="flex items-center justify-between gap-3 mb-3.5">
                            <p className="text-xs uppercase tracking-[0.14em] text-[#9e9286]">
                              Выберите банк
                            </p>
                            <span className="font-mono text-xs text-[#8f8377] tabular-nums">
                              {formatCountdown(secondsLeft)}
                            </span>
                          </div>

                          <div className="rounded-2xl border border-white/10 bg-[#121212] divide-y divide-white/[0.08] overflow-hidden">
                            {BANKS.map((bank) => (
                              <button
                                key={bank.id}
                                type="button"
                                onClick={() => handleSelectBank(bank.id)}
                                className="w-full flex items-center justify-between gap-3 px-4 py-3.5 text-left hover:bg-white/[0.04] active:bg-white/[0.06] transition-colors cursor-pointer"
                              >
                                <div className="flex items-center gap-3 min-w-0">
                                  <BankIcon bankId={bank.id} className="w-6 h-6 shrink-0" />
                                  <span className="text-sm font-medium text-[#f2ece4] truncate">
                                    {bank.name}
                                  </span>
                                </div>
                                <ChevronRight className="w-4 h-4 text-[#7c7166] shrink-0" />
                              </button>
                            ))}
                          </div>
                        </>
                      ) : (
                        <div className="py-4 flex flex-col items-center text-center">
                          <div className="w-12 h-12 rounded-2xl bg-[#121212] border border-white/10 flex items-center justify-center">
                            <BankIcon bankId={activeBank.id} className="w-6 h-6" />
                          </div>
                          <p className="mt-4 text-base font-medium text-[#f6f2ed]">
                            {activeBank.schemeLabel}
                          </p>

                          <button
                            type="button"
                            onClick={() => setOpeningBank(true)}
                            className="mt-5 w-full min-h-[48px] px-5 py-3 rounded-full bg-[#f5f0e8] text-[#0b0a09] text-sm font-semibold inline-flex items-center justify-center gap-2 cursor-pointer"
                          >
                            <span>Открыть приложение банка</span>
                            <ExternalLink className="w-4 h-4" />
                          </button>

                          {openingBank && (
                            <div className="mt-4 inline-flex items-center gap-2 text-xs text-[#b7aca0]">
                              <Loader2 className="w-3.5 h-3.5 animate-spin text-[#d49860]" />
                              <span>Ожидаем подтверждение…</span>
                            </div>
                          )}

                          <button
                            type="button"
                            onClick={handleResetBank}
                            className="mt-6 inline-flex items-center gap-1.5 text-xs text-[#9e9286] hover:text-[#f2ece4] transition-colors cursor-pointer"
                          >
                            <ArrowLeft className="w-3.5 h-3.5" />
                            <span>Выбрать другой банк</span>
                          </button>
                        </div>
                      )}
                    </div>

                    {/* Subtle demo check payment action */}
                    <div className="mt-7 pt-4 border-t border-white/[0.08] text-center">
                      <button
                        type="button"
                        onClick={onConfirmDemoPaid}
                        className="text-xs text-[#9e9286] hover:text-[#e6c89d] underline decoration-white/20 underline-offset-4 hover:decoration-[#d49860]/60 transition-colors cursor-pointer"
                      >
                        Проверить оплату (демо)
                      </button>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
