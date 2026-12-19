import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, Clock, Flame, Plus } from 'lucide-react';
import {
  SHOP_CONFIG,
  type CartItem,
  type MenuCategoryId,
  type MenuItem,
  type MenuItemCategory,
} from '../shopConfig';
import { ResilientImage } from './ResilientImage';
import { Reveal } from './Reveal';

interface MenuSectionProps {
  cartItems: CartItem[];
  onQuickAdd: (item: MenuItem) => void;
  onSelectItem: (item: MenuItem) => void;
}

const formatPrice = (price: number) => `${price.toLocaleString('ru-RU')} ₽`;
const APPLE_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

const CATEGORY_LABELS: Record<MenuItemCategory, string> = {
  'coffee-tea': 'Кофе и чай',
  signature: 'Авторские',
  seasonal: 'Сезонное',
  breakfast: 'Завтраки',
  dessert: 'Десерты',
};

export function MenuSection({ cartItems, onQuickAdd, onSelectItem }: MenuSectionProps) {
  const [activeCategory, setActiveCategory] = useState<MenuCategoryId>('all');

  const qtyByItemId = useMemo(() => {
    const map: Record<string, number> = {};
    for (const entry of cartItems) {
      map[entry.itemId] = (map[entry.itemId] ?? 0) + entry.qty;
    }
    return map;
  }, [cartItems]);

  const filteredItems = useMemo(() => {
    if (activeCategory === 'all') return SHOP_CONFIG.menu;
    if (activeCategory === 'popular') return SHOP_CONFIG.menu.filter((item) => item.isPopular);
    return SHOP_CONFIG.menu.filter((item) => item.category === activeCategory);
  }, [activeCategory]);

  return (
    <section
      id="menu"
      className="relative py-28 md:py-36 scroll-mt-20 border-t border-[var(--border-hairline)] overflow-hidden"
    >
      {/* Subtle warm ambient light behind glass cards */}
      <div
        aria-hidden="true"
        className="ambient-orb w-[520px] h-[520px] -top-24 -left-40 bg-[#c98a52]"
      />
      <div
        aria-hidden="true"
        className="ambient-orb w-[440px] h-[440px] bottom-10 -right-32 bg-[#8d6b4c]"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8">
        {/* Section header */}
        <Reveal className="pb-10 border-b border-[var(--border-hairline)]">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-2xl">
              <p className="text-xs font-medium tracking-[0.18em] text-[var(--accent)] mb-4">
                КАРТА НАПИТКОВ И ПЕКАРНЯ
              </p>
              <h2
                className="font-display font-medium text-[var(--text-primary)] leading-[1.05] tracking-[-0.025em] text-balance"
                style={{ fontSize: 'clamp(2.4rem, 4.6vw, 3.9rem)' }}
              >
                Меню
              </h2>
            </div>

            <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed max-w-md lg:text-right">
              Нажмите на любую позицию, чтобы открыть состав, пищевую ценность на 100 г и выбрать
              добавки.
            </p>
          </div>

          {/* 7-category Liquid Glass filter bar with smooth layoutId indicator */}
          <div
            role="tablist"
            aria-label="Категории меню"
            className="mt-9 inline-flex flex-wrap items-center gap-1 p-1.5 rounded-2xl liquid-glass max-w-full"
          >
            {SHOP_CONFIG.categories.map((cat) => {
              const isActive = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  role="tab"
                  type="button"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(cat.id)}
                  className={`relative z-10 px-3.5 sm:px-4 py-2 text-xs sm:text-[13px] font-medium rounded-xl cursor-pointer whitespace-nowrap shrink-0 transition-colors ${
                    isActive
                      ? 'text-[#0f0c0a]'
                      : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="menu-active-tab"
                      transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                      className="absolute inset-0 -z-10 rounded-xl bg-[#f6f2ed] shadow-[0_6px_20px_-6px_rgba(0,0,0,0.55)]"
                    />
                  )}
                  {cat.label}
                </button>
              );
            })}
          </div>
        </Reveal>

        {/* Editorial dark glassmorphism typographic cards */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.34, ease: APPLE_EASE }}
            className="mt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-7"
          >
            {filteredItems.map((item, idx) => {
              const qty = qtyByItemId[item.id] ?? 0;
              const numLabel = String(idx + 1).padStart(2, '0');
              const hasPhoto = Boolean(item.photoUrl && item.photoUrl.trim().length > 0);

              return (
                <motion.article
                  key={item.id}
                  role="button"
                  tabIndex={0}
                  onClick={() => onSelectItem(item)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      onSelectItem(item);
                    }
                  }}
                  aria-label={`${item.name} — открыть состав, КБЖУ и настройки`}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.12 }}
                  transition={{ duration: 0.6, delay: (idx % 3) * 0.06, ease: APPLE_EASE }}
                  className="group relative h-full flex flex-col rounded-3xl overflow-hidden liquid-glass surface-transition hover:-translate-y-1 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#d49860]/70"
                >
                  <span className="liquid-refract-edge" aria-hidden="true" />

                  {/* Subtle translucent editorial background index */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none select-none font-display text-[6.5rem] sm:text-[7.2rem] leading-none font-medium text-white/[0.018] absolute -top-3 right-5 tracking-tighter z-0"
                  >
                    {numLabel}
                  </span>

                  {/* Optional photo rendered only if photoUrl is filled in SHOP_CONFIG */}
                  {hasPhoto && (
                    <div className="relative z-10 aspect-[16/10] overflow-hidden bg-[#14110e] border-b border-[var(--border-hairline)]">
                      <ResilientImage
                        src={item.photoUrl!}
                        alt={item.photoAlt || item.name}
                        className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                        containerClassName="w-full h-full"
                        fallbackLabel={item.name}
                      />
                    </div>
                  )}

                  <div className="relative z-10 flex-1 flex flex-col p-7 sm:p-8">
                    {/* Subtle glass tags (popular hit, category, volume, serving hours) */}
                    <div className="flex flex-wrap items-center gap-2 mb-6">
                      {item.isPopular && (
                        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-medium text-[#f1c496] bg-[#d49860]/[0.14] border border-[#d49860]/[0.28]">
                          <Flame className="w-3 h-3" strokeWidth={2} />
                          <span>Часто берут</span>
                        </span>
                      )}
                      <span className="px-2.5 py-1 rounded-full text-[11px] font-medium text-[#d4c8ba] bg-white/[0.05] border border-white/[0.09]">
                        {CATEGORY_LABELS[item.category]}
                      </span>
                      <span className="px-2.5 py-1 rounded-full text-[11px] font-medium text-[#b9ada0] bg-white/[0.04] border border-white/[0.08] tabular-nums">
                        {item.volume}
                      </span>
                    </div>

                    {/* Refined title sizing so names stay on 1–2 lines + crisp price */}
                    <div className="flex items-start justify-between gap-4">
                      <h3 className="font-display text-xl sm:text-[1.28rem] font-medium text-[#f7f3ee] leading-[1.24] tracking-[-0.01em] text-balance group-hover:text-white transition-colors">
                        {item.name}
                      </h3>
                      <span className="font-display text-xl sm:text-[1.32rem] font-medium text-[#f5f1ec] tabular-nums whitespace-nowrap shrink-0">
                        {formatPrice(item.price)}
                      </span>
                    </div>

                    {/* Airy single-line short description */}
                    <p className="mt-3.5 text-sm text-[var(--text-secondary)] leading-relaxed line-clamp-1">
                      {item.shortDescription || item.description}
                    </p>

                    {/* Serving hours note for breakfasts (or subtle flavor note) */}
                    <div className="mt-3 flex-1">
                      {item.servingHours ? (
                        <span className="inline-flex items-center gap-1.5 text-[11px] font-medium text-[#d49860]/95 tabular-nums">
                          <Clock className="w-3 h-3 shrink-0" />
                          <span>{item.servingHours}</span>
                        </span>
                      ) : item.flavorProfile ? (
                        <span className="text-[11px] text-[#8c7f72]">{item.flavorProfile}</span>
                      ) : null}
                    </div>

                    <div className="mt-7 pt-5 border-t border-[var(--border-hairline)] flex items-center justify-between gap-3">
                      <span className="text-xs text-[var(--text-muted)] tabular-nums group-hover:text-[#bfb3a6] transition-colors">
                        {qty > 0 ? `В заказе: ${qty} шт.` : 'Состав · КБЖУ'}
                      </span>

                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          onQuickAdd(item);
                        }}
                        className={`shimmer-btn inline-flex items-center gap-2 min-h-[42px] px-5 py-2 rounded-full text-xs sm:text-sm font-semibold cursor-pointer whitespace-nowrap shrink-0 ${
                          qty > 0
                            ? 'shimmer-btn-dark liquid-btn-primary'
                            : 'liquid-glass-btn text-[#f5f1ec] hover:text-white'
                        }`}
                      >
                        <span className="relative z-10 inline-flex items-center gap-1.5">
                          {qty > 0 ? (
                            <>
                              <Check className="w-4 h-4" />
                              <span>Ещё +1</span>
                            </>
                          ) : (
                            <>
                              <Plus className="w-4 h-4" />
                              <span>В заказ</span>
                            </>
                          )}
                        </span>
                      </button>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
