import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { SHOP_CONFIG } from '../shopConfig';
import { BrandMark } from './BrandMark';
import { LiveStatusBadge } from './LiveStatusBadge';

interface HeaderProps {
  cartCount: number;
  isShopOpen: boolean;
  shopStatusLabel: string;
  onOpenModal: (tab?: 'booking' | 'preorder') => void;
}

export function Header({ cartCount, isShopOpen, shopStatusLabel, onOpenModal }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeHref, setActiveHref] = useState<string>(SHOP_CONFIG.navigation[0]?.href ?? '');

  useEffect(() => {
    const updateOnScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 36);

      const viewportHeight = window.innerHeight;
      const docHeight = document.documentElement.scrollHeight;
      if (y + viewportHeight >= docHeight - 60) {
        const last = SHOP_CONFIG.navigation[SHOP_CONFIG.navigation.length - 1];
        if (last) setActiveHref(last.href);
        return;
      }

      const probeY = y + 180;
      let current = '';
      for (const item of SHOP_CONFIG.navigation) {
        const el = document.querySelector(item.href);
        if (el instanceof HTMLElement && el.getBoundingClientRect().top + y <= probeY) {
          current = item.href;
        }
      }
      setActiveHref(current);
    };

    updateOnScroll();
    window.addEventListener('scroll', updateOnScroll, { passive: true });
    window.addEventListener('resize', updateOnScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', updateOnScroll);
      window.removeEventListener('resize', updateOnScroll);
    };
  }, []);

  const handleLinkClick = (href: string) => {
    setActiveHref(href);
    setMobileOpen(false);
  };
  const glassActive = scrolled || mobileOpen;

  return (
    <header className="fixed top-0 inset-x-0 z-40 px-3 sm:px-6 pt-3 sm:pt-4 pointer-events-none">
      <div
        className={`pointer-events-auto max-w-6xl mx-auto px-5 sm:px-7 h-15 md:h-[68px] rounded-2xl flex items-center justify-between gap-8 transition-all duration-300 ${
          glassActive
            ? 'liquid-glass-header'
            : 'bg-[#0A0A0A]/92 backdrop-blur-sm border border-white/[0.09]'
        }`}
      >
        {/* Zone 1: Geometric brand emblem + wordmark + live status dot */}
        <div className="flex items-center gap-3.5 min-w-0 shrink-0">
          <a
            href="#top"
            onClick={() => setActiveHref('')}
            className="inline-flex items-center gap-2.5 font-display text-xl sm:text-2xl tracking-[0.2em] font-semibold text-[#f6f2ed] whitespace-nowrap shrink-0"
          >
            <span className="w-8 h-8 rounded-xl bg-white/[0.06] border border-white/[0.12] flex items-center justify-center shrink-0">
              <BrandMark className="w-5 h-5" strokeWidth={2.4} />
            </span>
            <span>{SHOP_CONFIG.brand.name}</span>
          </a>
          <div className="hidden lg:inline-flex">
            <LiveStatusBadge isOpen={isShopOpen} label={shopStatusLabel} />
          </div>
        </div>

        {/* Zone 2: Concise single-line navigation links with active scroll highlight */}
        <nav
          aria-label="Основная навигация"
          className="hidden md:flex items-center gap-8 text-sm font-medium text-[#b8ada1]"
        >
          {SHOP_CONFIG.navigation.map((item) => {
            const isActive = activeHref === item.href;
            return (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setActiveHref(item.href)}
                aria-current={isActive ? 'location' : undefined}
                className={`relative py-1 whitespace-nowrap shrink-0 transition-colors ${
                  isActive ? 'text-[#faf6f1]' : 'text-[#b8ada1] hover:text-[#faf6f1]'
                }`}
              >
                {item.label}
                {isActive && (
                  <motion.span
                    layoutId="header-active-nav"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    className="absolute left-0 right-0 -bottom-0.5 h-[1.5px] rounded-full bg-[#d49860]"
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Single high-contrast shimmering primary CTA */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onOpenModal(cartCount > 0 ? 'preorder' : 'booking');
            }}
            className="hidden sm:inline-flex shimmer-btn shimmer-btn-dark liquid-btn-primary items-center justify-center gap-2 px-5 py-2.5 text-sm font-semibold rounded-full cursor-pointer whitespace-nowrap shrink-0"
          >
            <span className="relative z-10 inline-flex items-center gap-2">
              <span>Забронировать / Заказать</span>
              {cartCount > 0 && (
                <span className="tabular-nums text-xs opacity-70">({cartCount})</span>
              )}
            </span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Закрыть меню' : 'Открыть меню'}
            aria-expanded={mobileOpen}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-xl text-[#f6f2ed] hover:bg-white/10 cursor-pointer transition-colors"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile floating Liquid Glass drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.98 }}
            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
            className="pointer-events-auto md:hidden max-w-6xl mx-auto mt-2.5 rounded-2xl liquid-glass overflow-hidden px-5 pb-6 pt-3"
          >
            <nav className="relative z-10 flex flex-col" aria-label="Мобильная навигация">
              {SHOP_CONFIG.navigation.map((item) => {
                const isActive = activeHref === item.href;
                return (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={() => handleLinkClick(item.href)}
                    aria-current={isActive ? 'location' : undefined}
                    className={`py-3.5 text-base font-medium border-b border-[var(--border-hairline)] last:border-b-0 flex items-center justify-between transition-colors ${
                      isActive ? 'text-[#e3b282]' : 'text-[#f5f1ec]'
                    }`}
                  >
                    <span>{item.label}</span>
                    {isActive && (
                      <span className="w-1.5 h-1.5 rounded-full bg-[#d49860]" aria-hidden="true" />
                    )}
                  </a>
                );
              })}
            </nav>
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenModal(cartCount > 0 ? 'preorder' : 'booking');
              }}
              className="relative z-10 mt-5 w-full min-h-[46px] px-5 py-3 text-sm font-semibold rounded-full shimmer-btn shimmer-btn-dark liquid-btn-primary cursor-pointer whitespace-nowrap"
            >
              <span className="relative z-10">
                {cartCount > 0
                  ? `Забронировать / Заказать (${cartCount})`
                  : 'Забронировать / Заказать'}
              </span>
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
