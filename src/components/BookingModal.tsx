import { useEffect, useMemo, useState, type FormEvent } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  CheckCircle2,
  Mail,
  Minus,
  Plus,
  ShieldCheck,
  Trash2,
  X,
} from 'lucide-react';
import { SHOP_CONFIG, type CartItem, type LegalDocId, type MenuItem } from '../shopConfig';
import type { PendingOrderDraft } from '../types/orders';
import { CardSchemeLogos, SberPayLogo, SbpLogo } from './PaymentLogos';

export type ModalTab = 'booking' | 'preorder';
type PickupMethod = 'counter' | 'table' | 'takeaway';
type PaymentMethod = 'card' | 'sberpay' | 'sbp';

interface BookingModalProps {
  isOpen: boolean;
  activeTab: ModalTab;
  onTabChange: (tab: ModalTab) => void;
  onClose: () => void;
  cartItems: CartItem[];
  onUpdateItemQty: (key: string, delta: number) => void;
  onQuickAddItem: (item: MenuItem) => void;
  nextOrderNumber: string;
  onInitiatePayment: (draft: PendingOrderDraft) => void;
  initialPromoCode?: string;
  onOpenLegal: (docId: LegalDocId) => void;
  onNotify: (message: string, kind?: 'success' | 'info') => void;
}

interface ConfirmationInfo {
  type: ModalTab;
  code: string;
  summary: string;
  pickupLabel?: string;
  paymentLabel?: string;
  receiptEmail?: string;
  total?: number;
}

const PICKUP_OPTIONS: { id: PickupMethod; label: string }[] = [
  { id: 'counter', label: 'На прилавке' },
  { id: 'table', label: 'За столом' },
  { id: 'takeaway', label: 'Заберу с собой' },
];

const PAYMENT_OPTIONS: { id: PaymentMethod; label: string; hint: string }[] = [
  { id: 'card', label: 'Карта (МИР / Visa / Mastercard)', hint: 'Онлайн через защищённый шлюз' },
  { id: 'sberpay', label: 'СберPay', hint: 'Подтверждение в приложении банка' },
  { id: 'sbp', label: 'СБП (QR-код)', hint: 'Мгновенно без комиссии' },
];

const getTodayIso = () => {
  const now = new Date();
  const offset = now.getTimezoneOffset() * 60000;
  return new Date(now.getTime() - offset).toISOString().slice(0, 10);
};

const formatPrice = (price: number) => `${price.toLocaleString('ru-RU')} ₽`;
const APPLE_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

/** Маска телефона формата +7 (___) ___-__-__ */
function formatRussianPhone(raw: string): string {
  const digitsOnly = raw.replace(/\D/g, '');
  if (!digitsOnly) return '';

  let national = digitsOnly;
  if (national.startsWith('7') || national.startsWith('8')) {
    national = national.slice(1);
  }
  national = national.slice(0, 10);

  let result = '+7';
  if (national.length > 0) result += ` (${national.slice(0, 3)}`;
  if (national.length >= 3) result += ')';
  if (national.length > 3) result += ` ${national.slice(3, 6)}`;
  if (national.length > 6) result += `-${national.slice(6, 8)}`;
  if (national.length > 8) result += `-${national.slice(8, 10)}`;
  return result;
}

export function BookingModal({
  isOpen,
  activeTab,
  onTabChange,
  onClose,
  cartItems,
  onUpdateItemQty,
  onQuickAddItem,
  nextOrderNumber,
  onInitiatePayment,
  initialPromoCode = '',
  onOpenLegal,
  onNotify,
}: BookingModalProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [date, setDate] = useState(getTodayIso());
  const [time, setTime] = useState(SHOP_CONFIG.booking.availableTimes[2] || '12:00');
  const [guests, setGuests] = useState(2);
  const [comment, setComment] = useState('');

  // Mobile-order checkout fields
  const [pickupMethod, setPickupMethod] = useState<PickupMethod>('takeaway');
  const [tableNumber, setTableNumber] = useState('');
  const [readyIn, setReadyIn] = useState(SHOP_CONFIG.booking.readyOptions[1] || 'через 15 мин');
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('sbp');
  const [saveCard, setSaveCard] = useState(false);
  const [receiptEmail, setReceiptEmail] = useState('');
  const [promoInput, setPromoInput] = useState(initialPromoCode);
  const [appliedPromo, setAppliedPromo] = useState(false);

  const [consentChecked, setConsentChecked] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [confirmation, setConfirmation] = useState<ConfirmationInfo | null>(null);

  useEffect(() => {
    if (initialPromoCode) {
      setPromoInput(initialPromoCode);
      if (
        initialPromoCode.trim().toUpperCase() === SHOP_CONFIG.promoAndApp.promoCode.toUpperCase()
      ) {
        setAppliedPromo(true);
      }
    }
  }, [initialPromoCode, isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    setError(null);
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, onClose]);

  const totalCount = useMemo(
    () => cartItems.reduce((sum, entry) => sum + entry.qty, 0),
    [cartItems]
  );

  const subtotal = useMemo(
    () => cartItems.reduce((sum, entry) => sum + entry.unitPrice * entry.qty, 0),
    [cartItems]
  );

  const discount = appliedPromo
    ? Math.round((subtotal * SHOP_CONFIG.promoAndApp.discountPercent) / 100)
    : 0;
  const total = Math.max(0, subtotal - discount);
  const quickAddItems = useMemo(() => SHOP_CONFIG.menu.slice(0, 3), []);

  const handleApplyPromo = () => {
    const normalized = promoInput.trim().toUpperCase();
    if (!normalized) {
      setAppliedPromo(false);
      return;
    }
    if (normalized === SHOP_CONFIG.promoAndApp.promoCode.toUpperCase()) {
      setAppliedPromo(true);
      setError(null);
      onNotify(`Скидка ${SHOP_CONFIG.promoAndApp.discountPercent}% применена`);
    } else {
      setAppliedPromo(false);
      setError(`Промокод не найден. Попробуйте ${SHOP_CONFIG.promoAndApp.promoCode}.`);
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setError(null);

    if (name.trim().length < 2) {
      setError('Пожалуйста, укажите имя (минимум 2 символа).');
      return;
    }

    const phoneDigits = phone.replace(/\D/g, '');
    if (phoneDigits.length !== 11) {
      setError('Введите полный номер телефона в формате +7 (___) ___-__-__.');
      return;
    }

    if (activeTab === 'preorder' && receiptEmail.trim()) {
      const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(receiptEmail.trim());
      if (!emailOk) {
        setError('Проверьте адрес электронной почты для отправки чека.');
        return;
      }
    }

    if (!consentChecked) {
      setError(
        'Чтобы оформить заявку, подтвердите согласие на обработку персональных данных (152-ФЗ).'
      );
      return;
    }

    if (activeTab === 'booking') {
      if (!date || !time) {
        setError('Выберите дату и удобное время визита.');
        return;
      }
      const code = `B-${Math.floor(1000 + Math.random() * 9000)}`;
      setConfirmation({
        type: 'booking',
        code,
        summary: `${date} в ${time} · ${guests} ${guests === 1 ? 'гость' : guests < 5 ? 'гостя' : 'гостей'}`,
      });
      onNotify(`Столик забронирован (${code})`);
      return;
    }

    if (cartItems.length === 0) {
      setError('Добавьте хотя бы один напиток или десерт для заказа.');
      return;
    }

    const pickupLabel =
      PICKUP_OPTIONS.find((p) => p.id === pickupMethod)?.label +
      (pickupMethod === 'table' && tableNumber.trim() ? ` №${tableNumber.trim()}` : '');
    const shortPaymentLabel =
      paymentMethod === 'sbp' ? 'СБП' : paymentMethod === 'sberpay' ? 'СберPay' : 'Карта';

    const draft: PendingOrderDraft = {
      number: nextOrderNumber,
      items: cartItems.map((entry) => ({
        name: entry.name,
        details: [entry.volumeLabel, entry.milkLabel, entry.syrupLabel]
          .filter(Boolean)
          .join(' · ') || undefined,
        qty: entry.qty,
        unitPrice: entry.unitPrice,
      })),
      cartItems,
      total,
      pickupLabel,
      readyIn: readyIn || 'через 10 мин',
      paymentMethod,
      paymentLabel: shortPaymentLabel,
      customerName: name.trim(),
      receiptEmail: receiptEmail.trim() || undefined,
    };

    onInitiatePayment(draft);
  };

  const handleCloseAndReset = () => {
    setConfirmation(null);
    setError(null);
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.24 }}
          data-lenis-prevent
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-6 bg-black/74 backdrop-blur-md overscroll-contain"
          role="dialog"
          aria-modal="true"
          aria-label="Бронирование столика и мобильный заказ"
          onClick={(e) => {
            if (e.target === e.currentTarget) handleCloseAndReset();
          }}
        >
          <motion.div
            initial={{ opacity: 0, y: 36, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.97 }}
            transition={{ type: 'spring', stiffness: 320, damping: 28 }}
            data-lenis-prevent
            className="relative w-full sm:max-w-xl max-h-[92svh] overflow-y-auto overscroll-contain rounded-t-[2rem] sm:rounded-3xl liquid-glass"
          >
            {/* Header */}
            <div className="sticky top-0 z-20 flex items-center justify-between gap-4 px-6 sm:px-7 py-5 border-b border-[var(--border-hairline)] backdrop-blur-sm bg-[#121212]/95">
              <div>
                <h2 className="font-display text-2xl font-medium text-[#f6f2ed] leading-tight">
                  {confirmation
                    ? confirmation.type === 'booking'
                      ? 'Бронь подтверждена'
                      : 'Заказ оформлен'
                    : activeTab === 'preorder'
                      ? 'Оформление заказа'
                      : 'Бронирование столика'}
                </h2>
                <p className="mt-1 text-xs text-[#9c9084]">
                  {SHOP_CONFIG.brand.name} · {SHOP_CONFIG.location.streetAddress}
                </p>
              </div>
              <button
                type="button"
                onClick={handleCloseAndReset}
                aria-label="Закрыть окно"
                className="inline-flex items-center justify-center w-10 h-10 rounded-full liquid-glass-btn text-[#d7ccc0] hover:text-white cursor-pointer shrink-0"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="relative z-10 p-6 sm:p-7">
              {confirmation ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.96, y: 10 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  transition={{ duration: 0.4, ease: APPLE_EASE }}
                  className="py-5 text-center"
                >
                  <div className="mx-auto w-14 h-14 rounded-full bg-[var(--accent-soft)] text-[var(--accent)] flex items-center justify-center">
                    <CheckCircle2 className="w-7 h-7" />
                  </div>
                  <p className="mt-5 font-mono text-sm tracking-[0.18em] text-[var(--accent)]">
                    № {confirmation.code}
                  </p>
                  <h3 className="mt-2 font-display text-3xl font-medium text-[#f6f2ed]">
                    Спасибо, {name.trim()}
                  </h3>
                  <p className="mt-2 text-sm text-[#bfb3a6]">{confirmation.summary}</p>

                  {confirmation.type === 'preorder' && (
                    <div className="mt-5 mx-auto max-w-sm rounded-2xl p-4 bg-white/[0.04] border border-white/[0.08] text-left space-y-2 text-xs sm:text-sm">
                      <div className="flex justify-between gap-4">
                        <span className="text-[#9c9084]">Получение</span>
                        <span className="text-[#f5f1ec] font-medium text-right">
                          {confirmation.pickupLabel}
                        </span>
                      </div>
                      <div className="flex justify-between gap-4">
                        <span className="text-[#9c9084]">Оплата</span>
                        <span className="text-[#f5f1ec] font-medium text-right">
                          {confirmation.paymentLabel}
                        </span>
                      </div>
                      {confirmation.receiptEmail && (
                        <div className="flex justify-between gap-4">
                          <span className="text-[#9c9084]">Чек на почту</span>
                          <span className="text-[#f5f1ec] truncate">{confirmation.receiptEmail}</span>
                        </div>
                      )}
                      {typeof confirmation.total === 'number' && (
                        <div className="pt-2 border-t border-white/[0.08] flex justify-between gap-4 text-base font-semibold text-[#f5f1ec] tabular-nums">
                          <span>Итого</span>
                          <span>{formatPrice(confirmation.total)}</span>
                        </div>
                      )}
                    </div>
                  )}

                  <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3">
                    <a
                      href={SHOP_CONFIG.contacts.telegramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="shimmer-btn w-full sm:w-auto inline-flex items-center justify-center gap-2 min-h-[48px] px-7 py-3 rounded-full text-sm font-semibold bg-[#229ED9] text-white hover:bg-[#2caae6] shadow-[0_12px_28px_-14px_rgba(34,158,217,0.5)] whitespace-nowrap"
                    >
                      <svg
                        viewBox="0 0 24 24"
                        fill="currentColor"
                        aria-hidden="true"
                        className="relative z-10 w-4 h-4 shrink-0"
                      >
                        <path d="M21.94 4.66a1.15 1.15 0 0 0-1.63-.15L2.6 11.65a1 1 0 0 0 .1 1.88l4.53 1.46 1.7 5.26a1 1 0 0 0 1.66.41l2.58-2.45 4.44 3.25a1.15 1.15 0 0 0 1.8-.69l2.74-15.14a1.15 1.15 0 0 0-.21-.97Zm-4.13 3.28-7.43 6.67a.6.6 0 0 0-.19.35l-.36 2.81-1.08-3.34 8.79-5.58a.25.25 0 0 1 .27.4Z" />
                      </svg>
                      <span className="relative z-10">Написать в Telegram</span>
                    </a>

                    <button
                      type="button"
                      onClick={handleCloseAndReset}
                      className="shimmer-btn liquid-glass-btn w-full sm:w-auto min-h-[48px] px-7 py-3 rounded-full text-sm font-medium text-[#f5f1ec] cursor-pointer whitespace-nowrap"
                    >
                      <span className="relative z-10">Готово</span>
                    </button>
                  </div>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                  {/* Animated layoutId main tabs */}
                  <div
                    role="tablist"
                    aria-label="Тип обращения"
                    className="grid grid-cols-2 gap-1 p-1.5 rounded-2xl bg-white/[0.04] border border-white/[0.08]"
                  >
                    {(['booking', 'preorder'] as const).map((tab) => {
                      const active = activeTab === tab;
                      return (
                        <button
                          key={tab}
                          role="tab"
                          type="button"
                          aria-selected={active}
                          onClick={() => {
                            onTabChange(tab);
                            setError(null);
                          }}
                          className={`relative z-10 py-2.5 text-sm font-medium rounded-xl cursor-pointer whitespace-nowrap tabular-nums transition-colors ${
                            active ? 'text-[#0f0c0a]' : 'text-[#b7aca0] hover:text-white'
                          }`}
                        >
                          {active && (
                            <motion.span
                              layoutId="modal-active-tab"
                              transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                              className="absolute inset-0 -z-10 rounded-xl bg-[#f6f2ed]"
                            />
                          )}
                          {tab === 'booking'
                            ? 'Столик'
                            : `Заказ${totalCount > 0 ? ` (${totalCount})` : ''}`}
                        </button>
                      );
                    })}
                  </div>

                  {activeTab === 'booking' ? (
                    <div className="space-y-4">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <label className="block">
                          <span className="text-xs font-medium text-[#b7aca0]">Дата</span>
                          <input
                            type="date"
                            value={date}
                            min={getTodayIso()}
                            onChange={(e) => setDate(e.target.value)}
                            className="mt-1.5 w-full min-h-[44px] px-3.5 rounded-xl bg-white/[0.045] border border-white/[0.1] text-sm text-[#f5f1ec] tabular-nums"
                          />
                        </label>

                        <label className="block">
                          <span className="text-xs font-medium text-[#b7aca0]">
                            Количество гостей
                          </span>
                          <div className="mt-1.5 flex items-center justify-between min-h-[44px] px-2 rounded-xl bg-white/[0.045] border border-white/[0.1]">
                            <button
                              type="button"
                              onClick={() => setGuests((g) => Math.max(1, g - 1))}
                              aria-label="Меньше гостей"
                              className="w-8 h-8 rounded-lg flex items-center justify-center text-[#f5f1ec] hover:bg-white/10 cursor-pointer"
                            >
                              <Minus className="w-4 h-4" />
                            </button>
                            <span className="text-sm font-semibold tabular-nums text-[#f5f1ec]">
                              {guests}
                            </span>
                            <button
                              type="button"
                              onClick={() =>
                                setGuests((g) => Math.min(SHOP_CONFIG.booking.maxGuests, g + 1))
                              }
                              aria-label="Больше гостей"
                              className="w-8 h-8 rounded-lg flex items-center justify-center text-[#f5f1ec] hover:bg-white/10 cursor-pointer"
                            >
                              <Plus className="w-4 h-4" />
                            </button>
                          </div>
                        </label>
                      </div>

                      <div>
                        <span className="text-xs font-medium text-[#b7aca0]">Время</span>
                        <div className="mt-2 grid grid-cols-3 sm:grid-cols-5 gap-2">
                          {SHOP_CONFIG.booking.availableTimes.map((slot) => {
                            const selected = slot === time;
                            return (
                              <button
                                key={slot}
                                type="button"
                                onClick={() => setTime(slot)}
                                className={`min-h-[38px] rounded-xl text-xs font-medium tabular-nums surface-transition cursor-pointer ${
                                  selected
                                    ? 'bg-[#f6f2ed] text-[#0f0c0a] font-semibold'
                                    : 'bg-white/[0.045] text-[#f5f1ec] border border-white/[0.09] hover:border-[#d49860]'
                                }`}
                              >
                                {slot}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div className="space-y-5">
                      {/* Cart items */}
                      {cartItems.length === 0 ? (
                        <div className="rounded-2xl p-4 bg-white/[0.04] border border-white/[0.08]">
                          <p className="text-sm font-medium text-[#f5f1ec]">Корзина пока пуста</p>
                          <p className="mt-1 text-xs text-[#a99e92]">
                            Добавьте популярные позиции прямо здесь:
                          </p>
                          <div className="mt-3 space-y-2">
                            {quickAddItems.map((item) => (
                              <div
                                key={item.id}
                                className="flex items-center justify-between gap-3 py-2 border-t border-white/[0.08] first:border-t-0"
                              >
                                <div className="min-w-0">
                                  <div className="text-sm text-[#f5f1ec] truncate">{item.name}</div>
                                  <div className="text-xs text-[#9c9084] tabular-nums">
                                    {item.volume} · {formatPrice(item.price)}
                                  </div>
                                </div>
                                <button
                                  type="button"
                                  onClick={() => onQuickAddItem(item)}
                                  className="shimmer-btn liquid-glass-btn px-3 py-1.5 rounded-full text-xs font-medium text-[#f5f1ec] cursor-pointer whitespace-nowrap"
                                >
                                  <span className="relative z-10">+ Добавить</span>
                                </button>
                              </div>
                            ))}
                          </div>
                        </div>
                      ) : (
                        <div className="rounded-2xl px-4 py-1.5 bg-white/[0.04] border border-white/[0.08] divide-y divide-white/[0.08]">
                          {cartItems.map((entry) => {
                            const meta = [entry.volumeLabel, entry.milkLabel, entry.syrupLabel]
                              .filter(Boolean)
                              .join(' · ');
                            return (
                              <div key={entry.key} className="py-3 flex items-center justify-between gap-3">
                                <div className="min-w-0 flex-1">
                                  <p className="text-sm font-medium text-[#f5f1ec] truncate">
                                    {entry.name}
                                  </p>
                                  {meta && (
                                    <p className="mt-0.5 text-[11px] text-[#d49860]/90 truncate">
                                      {meta}
                                    </p>
                                  )}
                                  <p className="mt-0.5 text-xs text-[#9c9084] tabular-nums">
                                    {formatPrice(entry.unitPrice)} × {entry.qty} ={' '}
                                    {formatPrice(entry.unitPrice * entry.qty)}
                                  </p>
                                </div>
                                <div className="flex items-center gap-1.5 shrink-0">
                                  <button
                                    type="button"
                                    onClick={() => onUpdateItemQty(entry.key, -1)}
                                    aria-label={`Убрать одну позицию ${entry.name}`}
                                    className="w-8 h-8 rounded-lg flex items-center justify-center bg-white/[0.06] border border-white/[0.1] text-[#f5f1ec] hover:border-[#d49860] cursor-pointer"
                                  >
                                    {entry.qty === 1 ? (
                                      <Trash2 className="w-3.5 h-3.5" />
                                    ) : (
                                      <Minus className="w-3.5 h-3.5" />
                                    )}
                                  </button>
                                  <span className="w-6 text-center text-sm font-semibold tabular-nums text-[#f5f1ec]">
                                    {entry.qty}
                                  </span>
                                  <button
                                    type="button"
                                    onClick={() => onUpdateItemQty(entry.key, 1)}
                                    aria-label={`Добавить ещё одну позицию ${entry.name}`}
                                    className="w-8 h-8 rounded-lg flex items-center justify-center bg-white/[0.06] border border-white/[0.1] text-[#f5f1ec] hover:border-[#d49860] cursor-pointer"
                                  >
                                    <Plus className="w-3.5 h-3.5" />
                                  </button>
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      )}

                      {/* Способ получения (layoutId slider) */}
                      <div>
                        <span className="text-xs font-medium text-[#b7aca0]">Способ получения</span>
                        <div
                          role="radiogroup"
                          aria-label="Способ получения"
                          className="mt-2 grid grid-cols-3 gap-1 p-1 rounded-2xl bg-white/[0.04] border border-white/[0.08]"
                        >
                          {PICKUP_OPTIONS.map((opt) => {
                            const selected = pickupMethod === opt.id;
                            return (
                              <button
                                key={opt.id}
                                type="button"
                                role="radio"
                                aria-checked={selected}
                                onClick={() => setPickupMethod(opt.id)}
                                className={`relative z-10 py-2 px-2 text-xs font-medium rounded-xl cursor-pointer whitespace-nowrap transition-colors ${
                                  selected ? 'text-[#0f0c0a]' : 'text-[#b7aca0] hover:text-white'
                                }`}
                              >
                                {selected && (
                                  <motion.span
                                    layoutId="pickup-method-tab"
                                    transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                                    className="absolute inset-0 -z-10 rounded-xl bg-[#f6f2ed]"
                                  />
                                )}
                                {opt.label}
                              </button>
                            );
                          })}
                        </div>

                        {pickupMethod === 'table' && (
                          <label className="block mt-3">
                            <span className="text-xs text-[#9c9084]">Номер столика (если знаете)</span>
                            <input
                              type="text"
                              value={tableNumber}
                              onChange={(e) => setTableNumber(e.target.value)}
                              placeholder="Например, 4"
                              className="mt-1.5 w-full min-h-[40px] px-3.5 rounded-xl bg-white/[0.045] border border-white/[0.1] text-sm text-[#f5f1ec] placeholder:text-[#6f6459] tabular-nums"
                            />
                          </label>
                        )}
                      </div>

                      {/* Ready time */}
                      <div>
                        <span className="text-xs font-medium text-[#b7aca0]">
                          Когда приготовить
                        </span>
                        <div className="mt-2 flex flex-wrap gap-2">
                          {SHOP_CONFIG.booking.readyOptions.map((opt) => (
                            <button
                              key={opt}
                              type="button"
                              onClick={() => setReadyIn(opt)}
                              className={`px-3.5 py-2 rounded-full text-xs font-medium surface-transition cursor-pointer whitespace-nowrap ${
                                readyIn === opt
                                  ? 'bg-[#f6f2ed] text-[#0f0c0a] font-semibold'
                                  : 'bg-white/[0.045] text-[#f5f1ec] border border-white/[0.09] hover:border-[#d49860]'
                              }`}
                            >
                              {opt}
                            </button>
                          ))}
                        </div>
                      </div>

                      {/* Способ оплаты с монохромными логотипами */}
                      <div>
                        <span className="text-xs font-medium text-[#b7aca0]">Способ оплаты</span>
                        <div className="mt-2 space-y-2.5" role="radiogroup" aria-label="Способ оплаты">
                          {PAYMENT_OPTIONS.map((opt) => {
                            const selected = paymentMethod === opt.id;
                            return (
                              <button
                                key={opt.id}
                                type="button"
                                role="radio"
                                aria-checked={selected}
                                onClick={() => setPaymentMethod(opt.id)}
                                className={`w-full flex items-center justify-between gap-3 px-4 py-3.5 rounded-2xl text-left cursor-pointer surface-transition ${
                                  selected
                                    ? 'bg-[#d49860]/[0.13] border border-[#d49860]/60 text-[#f8f4ef] shadow-[0_0_24px_-10px_rgba(212,152,96,0.45),inset_0_1px_0_rgba(255,236,214,0.2)]'
                                    : 'bg-white/[0.035] border border-white/[0.09] text-[#bfb3a6] hover:border-white/22 hover:text-[#f5f1ec]'
                                }`}
                              >
                                <div className="min-w-0 flex-1">
                                  <div className="flex flex-wrap items-center gap-2.5">
                                    {opt.id === 'card' && (
                                      <>
                                        <span className="text-sm font-medium text-[#f5f1ec]">
                                          Банковская карта
                                        </span>
                                        <CardSchemeLogos />
                                      </>
                                    )}
                                    {opt.id === 'sberpay' && (
                                      <SberPayLogo
                                        className={`h-[18px] w-auto transition-colors ${
                                          selected ? 'text-[#f8f4ef]' : 'text-[#d4c8ba]'
                                        }`}
                                      />
                                    )}
                                    {opt.id === 'sbp' && (
                                      <SbpLogo
                                        className={`h-[18px] w-auto transition-colors ${
                                          selected ? 'text-[#f8f4ef]' : 'text-[#d4c8ba]'
                                        }`}
                                      />
                                    )}
                                  </div>
                                  <div className="mt-1 text-[11px] text-[#9c9084] truncate">
                                    {opt.hint}
                                  </div>
                                </div>

                                <span
                                  aria-hidden="true"
                                  className={`w-4 h-4 rounded-full border shrink-0 flex items-center justify-center transition-colors ${
                                    selected
                                      ? 'border-[#d49860] bg-[#d49860]'
                                      : 'border-white/25'
                                  }`}
                                >
                                  {selected && <span className="w-1.5 h-1.5 rounded-full bg-[#110c08]" />}
                                </span>
                              </button>
                            );
                          })}
                        </div>

                        {paymentMethod === 'card' && (
                          <label className="mt-3 flex items-center gap-2.5 cursor-pointer select-none px-1">
                            <input
                              type="checkbox"
                              checked={saveCard}
                              onChange={(e) => setSaveCard(e.target.checked)}
                              className="w-4 h-4 rounded accent-[#d49860] shrink-0 cursor-pointer"
                            />
                            <span className="text-xs text-[#b7aca0]">
                              Сохранить карту для быстрой оплаты
                            </span>
                          </label>
                        )}

                        {/* Security disclaimer */}
                        <div className="mt-3 flex items-start gap-2.5 px-3.5 py-3 rounded-xl bg-white/[0.03] border border-white/[0.08] text-[11px] leading-relaxed text-[#9c9084]">
                          <ShieldCheck className="w-4 h-4 text-[#d49860] shrink-0 mt-0.5" />
                          <span>
                            Мы не храним и не собираем реквизиты вашей банковской карты — оплата
                            проходит через защищённый шлюз.
                          </span>
                        </div>
                      </div>

                      {/* Promo code */}
                      <div className="flex flex-wrap items-center gap-2">
                        <input
                          type="text"
                          value={promoInput}
                          onChange={(e) => setPromoInput(e.target.value)}
                          placeholder={`Промокод (${SHOP_CONFIG.promoAndApp.promoCode})`}
                          className="flex-1 min-w-[180px] min-h-[42px] px-4 rounded-full bg-white/[0.045] border border-white/[0.1] text-sm text-[#f5f1ec] uppercase tracking-wider"
                        />
                        <button
                          type="button"
                          onClick={handleApplyPromo}
                          className="shimmer-btn liquid-glass-btn min-h-[42px] px-5 rounded-full text-xs font-semibold text-[#f5f1ec] cursor-pointer whitespace-nowrap"
                        >
                          <span className="relative z-10">Применить</span>
                        </button>
                      </div>

                      {/* Receipt email */}
                      <label className="block">
                        <span className="text-xs font-medium text-[#b7aca0] flex items-center gap-1.5">
                          <Mail className="w-3.5 h-3.5 text-[#9c9084]" />
                          <span>Электронный чек (Email, необязательно)</span>
                        </span>
                        <input
                          type="email"
                          value={receiptEmail}
                          onChange={(e) => setReceiptEmail(e.target.value)}
                          placeholder="name@example.ru"
                          autoComplete="email"
                          className="mt-1.5 w-full min-h-[42px] px-3.5 rounded-xl bg-white/[0.045] border border-white/[0.1] text-sm text-[#f5f1ec] placeholder:text-[#6f6459]"
                        />
                      </label>

                      {subtotal > 0 && (
                        <div className="pt-2 space-y-1.5 text-sm tabular-nums">
                          <div className="flex justify-between text-[#b7aca0]">
                            <span>Сумма заказа</span>
                            <span>{formatPrice(subtotal)}</span>
                          </div>
                          {discount > 0 && (
                            <div className="flex justify-between text-[#d49860]">
                              <span>Скидка {SHOP_CONFIG.promoAndApp.discountPercent}%</span>
                              <span>−{formatPrice(discount)}</span>
                            </div>
                          )}
                          <div className="flex justify-between font-semibold text-base text-[#f5f1ec] pt-1.5 border-t border-white/[0.09]">
                            <span>Итого к оплате</span>
                            <span>{formatPrice(total)}</span>
                          </div>
                        </div>
                      )}
                    </div>
                  )}

                  {/* Name & Masked phone */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-3 border-t border-white/[0.08]">
                    <label className="block">
                      <span className="text-xs font-medium text-[#b7aca0]">Имя *</span>
                      <input
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Анна"
                        autoComplete="given-name"
                        className="mt-1.5 w-full min-h-[44px] px-3.5 rounded-xl bg-white/[0.045] border border-white/[0.1] text-sm text-[#f5f1ec] placeholder:text-[#6f6459]"
                      />
                    </label>

                    <label className="block">
                      <span className="text-xs font-medium text-[#b7aca0]">Телефон *</span>
                      <input
                        type="tel"
                        inputMode="tel"
                        value={phone}
                        onChange={(e) => setPhone(formatRussianPhone(e.target.value))}
                        placeholder="+7 (___) ___-__-__"
                        autoComplete="tel"
                        className="mt-1.5 w-full min-h-[44px] px-3.5 rounded-xl bg-white/[0.045] border border-white/[0.1] text-sm text-[#f5f1ec] placeholder:text-[#6f6459] tabular-nums"
                      />
                    </label>
                  </div>

                  <label className="block">
                    <span className="text-xs font-medium text-[#b7aca0]">
                      Комментарий (необязательно)
                    </span>
                    <input
                      type="text"
                      value={comment}
                      onChange={(e) => setComment(e.target.value)}
                      placeholder={
                        activeTab === 'booking'
                          ? 'Например, столик у окна'
                          : 'Например, на овсяном молоке без сахара'
                      }
                      className="mt-1.5 w-full min-h-[44px] px-3.5 rounded-xl bg-white/[0.045] border border-white/[0.1] text-sm text-[#f5f1ec] placeholder:text-[#6f6459]"
                    />
                  </label>

                  {/* Mandatory 152-FZ consent checkbox */}
                  <label className="flex items-start gap-3 cursor-pointer select-none pt-1">
                    <input
                      type="checkbox"
                      checked={consentChecked}
                      onChange={(e) => {
                        setConsentChecked(e.target.checked);
                        if (e.target.checked && error?.includes('согласие')) setError(null);
                      }}
                      className="mt-0.5 w-4 h-4 rounded accent-[#d49860] shrink-0 cursor-pointer"
                    />
                    <span className="text-xs text-[#a99e92] leading-relaxed">
                      Я даю согласие на обработку персональных данных в соответствии с{' '}
                      <button
                        type="button"
                        onClick={(e) => {
                          e.preventDefault();
                          onOpenLegal('privacy');
                        }}
                        className="text-[#f5f1ec] underline decoration-white/30 underline-offset-2 hover:text-[#d49860] cursor-pointer"
                      >
                        Политикой конфиденциальности
                      </button>
                      .
                    </span>
                  </label>

                  {error && (
                    <p role="alert" className="text-xs sm:text-sm text-[#f2917b] font-medium">
                      {error}
                    </p>
                  )}

                  <button
                    type="submit"
                    className="shimmer-btn shimmer-btn-dark liquid-btn-primary w-full min-h-[52px] px-6 py-3.5 rounded-full text-sm font-semibold cursor-pointer"
                  >
                    <span className="relative z-10">
                      {activeTab === 'booking'
                        ? 'Забронировать столик'
                        : total > 0
                          ? `Оплатить заказ · ${formatPrice(total)}`
                          : 'Оформить заказ'}
                    </span>
                  </button>
                </form>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
