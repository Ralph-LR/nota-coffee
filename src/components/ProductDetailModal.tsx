import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Box, Clock, Flame, Plus, X } from 'lucide-react';
import {
  canChooseMilk,
  canChooseSyrup,
  computeCartItemKey,
  getDefaultVolume,
  getItemVolumes,
  SHOP_CONFIG,
  type CartItem,
  type MenuItem,
  type MenuItemCategory,
} from '../shopConfig';
import { BrandMark } from './BrandMark';
import { ResilientImage } from './ResilientImage';

interface ProductDetailModalProps {
  item: MenuItem | null;
  onClose: () => void;
  onAddConfiguredItem: (cartItem: CartItem) => void;
}

const CATEGORY_LABELS: Record<MenuItemCategory, string> = {
  'coffee-tea': 'КОФЕ И ЧАЙ',
  signature: 'АВТОРСКИЕ',
  seasonal: 'СЕЗОННОЕ',
  breakfast: 'ЗАВТРАКИ',
  dessert: 'ДЕСЕРТЫ',
};

const formatPrice = (price: number) => `${price.toLocaleString('ru-RU')} ₽`;
const APPLE_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

export function ProductDetailModal({
  item,
  onClose,
  onAddConfiguredItem,
}: ProductDetailModalProps) {
  const [selectedVolumeId, setSelectedVolumeId] = useState('');
  const [selectedMilkId, setSelectedMilkId] = useState('regular');
  const [selectedSyrupId, setSelectedSyrupId] = useState('none');
  const [kbjuOpen, setKbjuOpen] = useState(false);
  const [kbjuHovered, setKbjuHovered] = useState(false);
  const popoverRef = useRef<HTMLDivElement>(null);

  const showKbju = kbjuOpen || kbjuHovered;

  // Reset modifiers & popover whenever a new product opens
  useEffect(() => {
    if (!item) return;
    setSelectedVolumeId(getDefaultVolume(item).id);
    setSelectedMilkId(SHOP_CONFIG.modifiers.milkOptions[0].id);
    setSelectedSyrupId(SHOP_CONFIG.modifiers.syrupOptions[0].id);
    setKbjuOpen(false);
    setKbjuHovered(false);
  }, [item]);

  // Escape key & body scroll lock
  useEffect(() => {
    if (!item) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (kbjuOpen) {
          setKbjuOpen(false);
        } else {
          onClose();
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [item, onClose, kbjuOpen]);

  // Close popover when clicking outside it
  useEffect(() => {
    if (!kbjuOpen) return;
    const onPointerDown = (e: PointerEvent) => {
      if (popoverRef.current && !popoverRef.current.contains(e.target as Node)) {
        setKbjuOpen(false);
      }
    };
    document.addEventListener('pointerdown', onPointerDown);
    return () => document.removeEventListener('pointerdown', onPointerDown);
  }, [kbjuOpen]);

  const volumes = useMemo(() => (item ? getItemVolumes(item) : []), [item]);
  const showMilk = item ? canChooseMilk(item) : false;
  const showSyrup = item ? canChooseSyrup(item) : false;

  const activeVolume = useMemo(() => {
    if (!item) return null;
    return volumes.find((v) => v.id === selectedVolumeId) ?? getDefaultVolume(item);
  }, [item, volumes, selectedVolumeId]);

  const activeMilk = useMemo(
    () =>
      showMilk
        ? (SHOP_CONFIG.modifiers.milkOptions.find((m) => m.id === selectedMilkId) ??
          SHOP_CONFIG.modifiers.milkOptions[0])
        : null,
    [showMilk, selectedMilkId]
  );

  const activeSyrup = useMemo(
    () =>
      showSyrup
        ? (SHOP_CONFIG.modifiers.syrupOptions.find((s) => s.id === selectedSyrupId) ??
          SHOP_CONFIG.modifiers.syrupOptions[0])
        : null,
    [showSyrup, selectedSyrupId]
  );

  const unitPrice = useMemo(() => {
    if (!item || !activeVolume) return 0;
    return Math.max(
      0,
      item.price +
        activeVolume.priceDelta +
        (activeMilk?.priceDelta ?? 0) +
        (activeSyrup?.priceDelta ?? 0)
    );
  }, [item, activeVolume, activeMilk, activeSyrup]);

  const handleAdd = () => {
    if (!item || !activeVolume) return;
    const cartItem: CartItem = {
      key: computeCartItemKey(item.id, activeVolume.id, activeMilk?.id, activeSyrup?.id),
      itemId: item.id,
      name: item.name,
      volumeLabel: activeVolume.label,
      milkLabel: activeMilk && activeMilk.id !== 'regular' ? activeMilk.label : undefined,
      syrupLabel: activeSyrup && activeSyrup.id !== 'none' ? activeSyrup.label : undefined,
      unitPrice,
      qty: 1,
    };
    onAddConfiguredItem(cartItem);
    onClose();
  };

  const hasPhoto = Boolean(item?.photoUrl && item.photoUrl.trim().length > 0);
  const hasModel = Boolean(item?.modelUrl && item.modelUrl.trim().length > 0);

  return (
    <AnimatePresence>
      {item && activeVolume && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.24 }}
          data-lenis-prevent
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-6 bg-black/78 backdrop-blur-md overscroll-contain"
          role="dialog"
          aria-modal="true"
          aria-label={item.name}
          onClick={(e) => {
            if (e.target === e.currentTarget) onClose();
          }}
        >
          <motion.div
            initial={{ opacity: 0, y: 38, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.97 }}
            transition={{ type: 'spring', stiffness: 320, damping: 29 }}
            data-lenis-prevent
            className="relative w-full max-w-5xl max-h-[92svh] overflow-y-auto overscroll-contain rounded-t-[2rem] sm:rounded-[2rem] liquid-glass border border-white/[0.12] bg-[#0e0c0a]/90 shadow-[0_40px_100px_-20px_rgba(0,0,0,0.95)]"
          >
            <span className="liquid-refract-edge" aria-hidden="true" />

            {/* Close button */}
            <button
              type="button"
              onClick={onClose}
              aria-label="Закрыть карточку товара"
              className="absolute top-4 right-4 sm:top-5 sm:right-5 z-30 inline-flex items-center justify-center w-10 h-10 rounded-full liquid-glass-btn text-[#d7ccc0] hover:text-white cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="relative z-10 flex flex-col lg:flex-row">
              {/* Left visual slot: padded glass frame ready for real photo or .glb 3D model */}
              <div className="lg:w-[44%] shrink-0 p-5 sm:p-6 border-b border-white/10 lg:border-b-0 lg:border-r lg:border-white/10 bg-[#0b0a09]/55 flex items-center justify-center">
                <div className="relative w-full aspect-[4/3] lg:aspect-auto lg:h-full lg:min-h-[480px] rounded-2xl border border-white/10 overflow-hidden bg-[#0b0a09] shadow-[inset_0_1px_0_rgba(255,255,255,0.08),inset_0_0_28px_rgba(0,0,0,0.48),0_20px_44px_-18px_rgba(0,0,0,0.85)] flex items-center justify-center">
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-[radial-gradient(circle_at_50%_42%,rgba(212,152,96,0.2)_0%,rgba(92,58,32,0.08)_44%,transparent_72%)]"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-x-10 bottom-14 h-px bg-gradient-to-r from-transparent via-white/15 to-transparent"
                  />

                  {hasPhoto ? (
                    <>
                      <ResilientImage
                        src={item.photoUrl!}
                        alt={item.photoAlt || item.name}
                        className="relative z-10 w-full h-full object-cover"
                        containerClassName="absolute inset-0 w-full h-full"
                        markSize="lg"
                      />
                      <div
                        aria-hidden="true"
                        className="absolute inset-0 z-10 bg-gradient-to-t from-[#0b0a09]/70 via-transparent to-[#0b0a09]/25 pointer-events-none"
                      />
                    </>
                  ) : hasModel ? (
                    <div className="relative z-10 p-8 text-center flex flex-col items-center justify-center gap-4">
                      <div className="w-24 h-24 rounded-3xl liquid-glass-btn flex items-center justify-center text-[#d49860]">
                        <Box className="w-10 h-10" strokeWidth={1.3} />
                      </div>
                      <div className="space-y-1.5 max-w-[260px]">
                        <p className="text-xs font-medium tracking-[0.18em] text-[#e0b284]">
                          3D-ПРЕВЬЮ (.GLB)
                        </p>
                        <p className="text-xs text-[#9c9084] break-all">{item.modelUrl}</p>
                      </div>
                    </div>
                  ) : (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.94 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.6, ease: APPLE_EASE }}
                      className="relative z-10 p-8 flex flex-col items-center justify-center text-center"
                    >
                      <div className="relative w-36 h-36 sm:w-48 sm:h-48 rounded-[2rem] border border-white/[0.12] bg-gradient-to-b from-white/[0.06] to-white/[0.015] backdrop-blur-xl shadow-[0_32px_70px_-20px_rgba(0,0,0,0.9),inset_0_1px_0_rgba(255,255,255,0.22)] flex flex-col items-center justify-center gap-3">
                        <span
                          aria-hidden="true"
                          className="absolute inset-3 rounded-[1.35rem] border border-white/[0.05] pointer-events-none"
                        />
                        <BrandMark className="w-16 h-16 sm:w-20 sm:h-20" strokeWidth={1.7} />
                        <span className="text-[11px] font-medium tracking-[0.22em] text-[#d49860] tabular-nums">
                          {activeVolume.amountLabel.toUpperCase()}
                        </span>
                      </div>

                      <div className="mt-7">
                        <p className="text-[11px] tracking-[0.2em] text-[#a99e92]">
                          {item.flavorProfile
                            ? item.flavorProfile.toUpperCase()
                            : CATEGORY_LABELS[item.category]}
                        </p>
                      </div>
                    </motion.div>
                  )}

                  {/* Inner top-left subtle glass badges */}
                  <div className="absolute top-3 left-3 z-20 flex flex-wrap items-center gap-2 pr-12 lg:pr-3">
                    <span className="px-3 py-1 rounded-full text-[11px] font-medium tracking-[0.12em] text-[#f0e8df] bg-black/48 border border-white/15 backdrop-blur-md">
                      {CATEGORY_LABELS[item.category]}
                    </span>
                    {item.isPopular && (
                      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-medium text-[#f5cca1] bg-[#d49860]/22 border border-[#d49860]/35 backdrop-blur-md">
                        <Flame className="w-3 h-3" />
                        <span>Часто берут</span>
                      </span>
                    )}
                  </div>
                </div>
              </div>

              {/* Right configuration panel (Shokoladnitsa-inspired UX) */}
              <div className="flex-1 min-w-0 p-6 sm:p-8 lg:p-10 flex flex-col justify-between gap-7">
                <div className="space-y-6">
                  {/* Title, volume/weight, serving hours & full description */}
                  <div className="pr-10">
                    <div className="flex flex-wrap items-center gap-2.5 mb-2.5">
                      <span className="text-xs font-medium text-[#bfb3a6] tabular-nums">
                        {activeVolume.amountLabel}
                      </span>
                      {item.servingHours && (
                        <>
                          <span className="text-white/25" aria-hidden="true">
                            ·
                          </span>
                          <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#d49860] tabular-nums">
                            <Clock className="w-3.5 h-3.5" />
                            <span>{item.servingHours}</span>
                          </span>
                        </>
                      )}
                    </div>

                    <h2
                      className="font-display font-medium text-[#f8f4ef] leading-[1.1] tracking-[-0.02em] text-balance"
                      style={{ fontSize: 'clamp(1.75rem, 3vw, 2.3rem)' }}
                    >
                      {item.name}
                    </h2>

                    <p className="mt-3 text-sm sm:text-[15px] text-[#bfb3a6] leading-relaxed">
                      {item.description}
                    </p>
                  </div>

                  {/* «Состав» block with ? button revealing per-100g nutrition popover */}
                  <div className="relative rounded-2xl p-4 sm:p-5 bg-white/[0.035] border border-white/[0.08]">
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex items-center gap-2.5">
                        <span className="text-xs font-semibold tracking-[0.12em] text-[#f5f1ec] uppercase">
                          Состав
                        </span>

                        <div
                          ref={popoverRef}
                          className="relative"
                          onMouseEnter={() => setKbjuHovered(true)}
                          onMouseLeave={() => setKbjuHovered(false)}
                        >
                          <button
                            type="button"
                            onClick={() => setKbjuOpen((prev) => !prev)}
                            aria-expanded={showKbju}
                            aria-label="Пищевая ценность на 100 г"
                            className={`inline-flex items-center justify-center w-6 h-6 rounded-full text-xs font-bold cursor-pointer transition-colors border ${
                              showKbju
                                ? 'bg-[#d49860] border-[#d49860] text-[#110c08]'
                                : 'bg-white/[0.06] border-white/[0.2] text-[#e7ddd2] hover:border-[#d49860] hover:text-[#f8f4ef]'
                            }`}
                          >
                            ?
                          </button>

                          <AnimatePresence>
                            {showKbju && (
                              <motion.div
                                initial={{ opacity: 0, y: 6, scale: 0.96 }}
                                animate={{ opacity: 1, y: 0, scale: 1 }}
                                exit={{ opacity: 0, y: 4, scale: 0.96 }}
                                transition={{ duration: 0.18, ease: APPLE_EASE }}
                                role="tooltip"
                                className="absolute left-0 sm:left-1/2 sm:-translate-x-1/2 bottom-full mb-3 z-40 w-[264px] rounded-2xl p-4 bg-[#141210]/96 border border-white/[0.16] backdrop-blur-2xl shadow-[0_24px_56px_-12px_rgba(0,0,0,0.92),inset_0_1px_0_rgba(255,255,255,0.18)]"
                              >
                                <div className="flex items-center justify-between pb-2.5 mb-2.5 border-b border-white/[0.09]">
                                  <span className="text-[11px] font-semibold tracking-[0.08em] text-[#f5f1ec] uppercase">
                                    Пищевая ценность
                                  </span>
                                  <span className="text-[11px] text-[#d49860] tabular-nums">
                                    на 100 г
                                  </span>
                                </div>

                                <div className="space-y-2 text-xs">
                                  <div className="flex items-center justify-between gap-3">
                                    <span className="text-[#a99e92]">Белки</span>
                                    <span className="font-semibold text-[#f5f1ec] tabular-nums">
                                      {item.nutritionPer100g.protein} г
                                    </span>
                                  </div>
                                  <div className="flex items-center justify-between gap-3">
                                    <span className="text-[#a99e92]">Жиры</span>
                                    <span className="font-semibold text-[#f5f1ec] tabular-nums">
                                      {item.nutritionPer100g.fat} г
                                    </span>
                                  </div>
                                  <div className="flex items-center justify-between gap-3">
                                    <span className="text-[#a99e92]">Углеводы</span>
                                    <span className="font-semibold text-[#f5f1ec] tabular-nums">
                                      {item.nutritionPer100g.carbs} г
                                    </span>
                                  </div>
                                  <div className="pt-2 border-t border-white/[0.08] flex items-center justify-between gap-3">
                                    <span className="text-[#d4c8ba]">Энергетическая ценность</span>
                                    <span className="font-bold text-[#e6b384] tabular-nums whitespace-nowrap">
                                      {item.nutritionPer100g.kcal} ккал
                                    </span>
                                  </div>
                                </div>
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </div>
                      </div>

                      <span className="text-[11px] text-[#8c7f72]">КБЖУ на 100 г — по «?»</span>
                    </div>

                    <p className="mt-2.5 text-xs sm:text-[13px] text-[#bfb3a6] leading-relaxed">
                      {item.ingredients}
                    </p>
                  </div>

                  {/* «Добавки / Настройка» section */}
                  <div className="space-y-5 pt-1">
                    <span className="block text-xs font-semibold tracking-[0.12em] text-[#f5f1ec] uppercase">
                      Добавки / Настройка
                    </span>

                    {/* Volume / portion selector */}
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-xs text-[#9c9084]">
                          {item.isDrink ? 'Объём' : 'Порция'}
                        </span>
                        <span className="text-xs text-[#d49860] tabular-nums">
                          {activeVolume.amountLabel}
                        </span>
                      </div>
                      <div className="grid grid-cols-2 sm:grid-cols-3 gap-1.5 p-1.5 rounded-2xl bg-white/[0.04] border border-white/[0.08]">
                        {volumes.map((vol) => {
                          const active = vol.id === activeVolume.id;
                          return (
                            <button
                              key={vol.id}
                              type="button"
                              onClick={() => setSelectedVolumeId(vol.id)}
                              className={`relative z-10 py-2.5 px-3 rounded-xl text-xs sm:text-sm font-medium tabular-nums cursor-pointer whitespace-nowrap transition-colors ${
                                active ? 'text-[#0f0c0a]' : 'text-[#c7b9aa] hover:text-white'
                              }`}
                            >
                              {active && (
                                <motion.span
                                  layoutId="detail-volume-pill"
                                  transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                                  className="absolute inset-0 -z-10 rounded-xl bg-[#f6f2ed]"
                                />
                              )}
                              <span>{vol.label}</span>
                              {vol.priceDelta !== 0 && (
                                <span
                                  className={`ml-1.5 text-[11px] ${
                                    active ? 'text-[#5c524a]' : 'text-[#8c7f72]'
                                  }`}
                                >
                                  {vol.priceDelta > 0 ? `+${vol.priceDelta}` : vol.priceDelta}
                                </span>
                              )}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Milk selector */}
                    {showMilk && (
                      <div>
                        <span className="block text-xs text-[#9c9084] mb-2">Молоко</span>
                        <div className="flex flex-wrap gap-2">
                          {SHOP_CONFIG.modifiers.milkOptions.map((milk) => {
                            const active = milk.id === activeMilk?.id;
                            return (
                              <button
                                key={milk.id}
                                type="button"
                                onClick={() => setSelectedMilkId(milk.id)}
                                className={`px-3.5 py-2 rounded-full text-xs sm:text-[13px] font-medium tabular-nums cursor-pointer surface-transition whitespace-nowrap ${
                                  active
                                    ? 'bg-[#d49860]/20 border border-[#d49860]/60 text-[#f8f4ef]'
                                    : 'bg-white/[0.04] border border-white/[0.09] text-[#bfb3a6] hover:border-white/25 hover:text-white'
                                }`}
                              >
                                {milk.label}
                                {milk.priceDelta > 0 && (
                                  <span className="ml-1.5 text-[#d49860]">+{milk.priceDelta} ₽</span>
                                )}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    )}

                    {/* Syrup selector */}
                    {showSyrup && (
                      <div>
                        <span className="block text-xs text-[#9c9084] mb-2">Сироп</span>
                        <div className="flex flex-wrap gap-2">
                          {SHOP_CONFIG.modifiers.syrupOptions.map((syrup) => {
                            const active = syrup.id === activeSyrup?.id;
                            return (
                              <button
                                key={syrup.id}
                                type="button"
                                onClick={() => setSelectedSyrupId(syrup.id)}
                                className={`px-3.5 py-2 rounded-full text-xs sm:text-[13px] font-medium tabular-nums cursor-pointer surface-transition whitespace-nowrap ${
                                  active
                                    ? 'bg-[#d49860]/20 border border-[#d49860]/60 text-[#f8f4ef]'
                                    : 'bg-white/[0.04] border border-white/[0.09] text-[#bfb3a6] hover:border-white/25 hover:text-white'
                                }`}
                              >
                                {syrup.label}
                                {syrup.priceDelta > 0 && (
                                  <span className="ml-1.5 text-[#d49860]">
                                    +{syrup.priceDelta} ₽
                                  </span>
                                )}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                {/* Action row */}
                <div className="pt-4 border-t border-white/[0.08] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <div className="text-[11px] text-[#9c9084]">Итого за позицию</div>
                    <div className="font-display text-3xl font-medium text-[#f8f4ef] tabular-nums leading-tight">
                      {formatPrice(unitPrice)}
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={handleAdd}
                    className="shimmer-btn shimmer-btn-dark liquid-btn-primary inline-flex items-center justify-center gap-2 min-h-[54px] px-8 py-3.5 rounded-full text-sm font-semibold cursor-pointer whitespace-nowrap"
                  >
                    <span className="relative z-10 inline-flex items-center gap-2">
                      <Plus className="w-4 h-4" />
                      <span>Добавить в заказ · {formatPrice(unitPrice)}</span>
                    </span>
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
