import { useRef, useState, type PointerEvent } from 'react';
import { motion, useMotionTemplate, useMotionValue, useSpring } from 'framer-motion';
import { Check, Copy, Smartphone } from 'lucide-react';
import { SHOP_CONFIG } from '../shopConfig';
import { Reveal } from './Reveal';

interface PromoAppSectionProps {
  onNotify: (message: string, kind?: 'success' | 'info') => void;
  onApplyPromoAndOrder: (code: string) => void;
}

/**
 * 3D-карта гостя с объёмным наклоном и голографическим бликом,
 * плавно следующим за курсором.
 */
function GuestCard3D({ discountPercent }: { discountPercent: number }) {
  const cardRef = useRef<HTMLDivElement>(null);

  const rxRaw = useMotionValue(0);
  const ryRaw = useMotionValue(0);
  const glareXRaw = useMotionValue(30);
  const glareYRaw = useMotionValue(25);
  const glareOpacityRaw = useMotionValue(0.35);

  const rotateX = useSpring(rxRaw, { stiffness: 190, damping: 22, mass: 0.6 });
  const rotateY = useSpring(ryRaw, { stiffness: 190, damping: 22, mass: 0.6 });
  const glareX = useSpring(glareXRaw, { stiffness: 160, damping: 24 });
  const glareY = useSpring(glareYRaw, { stiffness: 160, damping: 24 });
  const glareOpacity = useSpring(glareOpacityRaw, { stiffness: 140, damping: 22 });

  const glareBg = useMotionTemplate`radial-gradient(380px circle at ${glareX}% ${glareY}%, rgba(255, 250, 242, 0.34) 0%, rgba(212, 152, 96, 0.16) 28%, rgba(168, 198, 255, 0.08) 48%, transparent 70%)`;
  const holoBand = useMotionTemplate`linear-gradient(125deg, transparent 15%, rgba(255, 255, 255, 0.1) ${glareX}%, rgba(212, 152, 96, 0.18) calc(${glareX}% + 12%), transparent 85%)`;

  const handleMove = (e: PointerEvent<HTMLDivElement>) => {
    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect) return;
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    ryRaw.set((px - 0.5) * 18);
    rxRaw.set(-(py - 0.5) * 16);
    glareXRaw.set(px * 100);
    glareYRaw.set(py * 100);
    glareOpacityRaw.set(1);
  };

  const handleLeave = () => {
    rxRaw.set(0);
    ryRaw.set(0);
    glareXRaw.set(30);
    glareYRaw.set(25);
    glareOpacityRaw.set(0.35);
  };

  return (
    <div
      ref={cardRef}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      className="relative"
      style={{ perspective: 1100 }}
    >
      <motion.div
        style={{
          rotateX,
          rotateY,
          transformStyle: 'preserve-3d',
        }}
        className="relative rounded-3xl p-7 sm:p-8 overflow-hidden bg-gradient-to-br from-[#231c16] via-[#15110e] to-[#0b0907] text-[#f6f1eb] shadow-[0_34px_72px_-24px_rgba(0,0,0,0.88)] border border-white/14 cursor-default will-change-transform"
      >
        {/* Dynamic holographic glare following cursor */}
        <motion.div
          aria-hidden="true"
          style={{ background: glareBg, opacity: glareOpacity }}
          className="absolute inset-0 pointer-events-none z-10"
        />
        <motion.div
          aria-hidden="true"
          style={{ background: holoBand, opacity: glareOpacity }}
          className="absolute inset-0 pointer-events-none z-10 mix-blend-screen"
        />

        <div
          aria-hidden="true"
          className="absolute -top-16 -right-12 w-48 h-48 rounded-full bg-[#d49860]/22 blur-3xl pointer-events-none"
        />

        <div
          className="relative z-20 flex items-start justify-between gap-4"
          style={{ transform: 'translateZ(24px)' }}
        >
          <div>
            <span className="font-display text-2xl sm:text-[1.75rem] tracking-[0.2em] font-semibold">
              {SHOP_CONFIG.brand.name}
            </span>
            <p className="mt-1 text-xs text-[#c7b9aa]">Цифровая карта гостя</p>
          </div>
          <Smartphone className="w-5 h-5 text-[#d49860]" strokeWidth={1.6} />
        </div>

        <div
          className="relative z-20 mt-12 flex items-end justify-between gap-4"
          style={{ transform: 'translateZ(18px)' }}
        >
          <div>
            <p className="text-xs text-[#b0a293]">Кешбэк баллами</p>
            <p className="mt-1 font-display text-4xl sm:text-5xl font-medium tabular-nums text-[#faf6f1]">
              7%
            </p>
          </div>
          <div className="text-right">
            <p className="text-xs text-[#b0a293]">Первый заказ</p>
            <p className="mt-1 text-sm font-semibold text-[#ebb888] tabular-nums">
              −{discountPercent}% по коду
            </p>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

export function PromoAppSection({ onNotify, onApplyPromoAndOrder }: PromoAppSectionProps) {
  const [copied, setCopied] = useState(false);
  const { promoAndApp } = SHOP_CONFIG;

  const handleCopyCode = async () => {
    try {
      await navigator.clipboard.writeText(promoAndApp.promoCode);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = promoAndApp.promoCode;
      textarea.setAttribute('readonly', '');
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      try {
        document.execCommand('copy');
      } catch {
        // ignore fallback failure
      }
      document.body.removeChild(textarea);
    }
    setCopied(true);
    onNotify(`Промокод ${promoAndApp.promoCode} скопирован`);
    window.setTimeout(() => setCopied(false), 2600);
  };

  return (
    <section className="relative py-28 md:py-36 scroll-mt-20 border-t border-[var(--border-hairline)] overflow-hidden">
      <div
        aria-hidden="true"
        className="ambient-orb w-[540px] h-[540px] top-1/2 -translate-y-1/2 right-[-180px] bg-[#c98a52]"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8">
        <Reveal className="rounded-[2rem] liquid-glass overflow-hidden">
          <span className="liquid-refract-edge" aria-hidden="true" />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12">
            {/* Left half: First-order discount & loyalty perks */}
            <div className="lg:col-span-7 p-8 sm:p-12 md:p-14">
              <p className="text-xs font-medium tracking-[0.18em] text-[var(--accent)] mb-4">
                {promoAndApp.badgeText.toUpperCase()}
              </p>
              <h2
                className="font-display font-medium text-[var(--text-primary)] leading-[1.06] tracking-[-0.025em] text-balance"
                style={{ fontSize: 'clamp(2.2rem, 3.8vw, 3.3rem)' }}
              >
                {promoAndApp.title}
              </h2>
              <p className="mt-5 text-base text-[var(--text-secondary)] leading-relaxed max-w-xl">
                {promoAndApp.description}
              </p>

              {/* Promo code copy & apply shimmer buttons */}
              <div className="mt-9 flex flex-wrap items-center gap-3.5">
                <div className="inline-flex items-center gap-4 px-5 py-3 rounded-full liquid-glass-btn">
                  <span className="text-xs text-[#9c9084]">Промокод</span>
                  <span className="font-mono text-base font-semibold tracking-[0.14em] text-[#f5f1ec] select-all">
                    {promoAndApp.promoCode}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={handleCopyCode}
                  className="shimmer-btn shimmer-btn-dark liquid-btn-primary inline-flex items-center justify-center gap-2 min-h-[50px] px-6 py-3 rounded-full text-sm font-semibold cursor-pointer whitespace-nowrap"
                >
                  <span className="relative z-10 inline-flex items-center gap-2">
                    {copied ? (
                      <>
                        <Check className="w-4 h-4" />
                        <span>Скопировано</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-4 h-4" />
                        <span>Скопировать код</span>
                      </>
                    )}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => onApplyPromoAndOrder(promoAndApp.promoCode)}
                  className="shimmer-btn liquid-glass-btn inline-flex items-center justify-center min-h-[50px] px-6 py-3 rounded-full text-sm font-medium text-[#f5f1ec] hover:text-white cursor-pointer whitespace-nowrap"
                >
                  <span className="relative z-10">Применить в предзаказе</span>
                </button>
              </div>

              {/* Unboxed loyalty perks */}
              <div className="mt-12 grid grid-cols-1 sm:grid-cols-3 gap-7">
                {promoAndApp.perks.map((perk) => (
                  <div key={perk.title} className="pt-5 border-t border-[var(--border-hairline)]">
                    <h3 className="text-sm font-semibold text-[var(--text-primary)]">
                      {perk.title}
                    </h3>
                    <p className="mt-2 text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
                      {perk.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Right half: 3D tilt Guest Card + Branded App Store & RuStore */}
            <div className="lg:col-span-5 p-8 sm:p-12 md:p-14 bg-black/25 border-t lg:border-t-0 lg:border-l border-[var(--border-hairline)] flex flex-col justify-between gap-10">
              <div>
                <GuestCard3D discountPercent={promoAndApp.discountPercent} />

                <h3 className="mt-9 font-display text-2xl sm:text-[1.75rem] font-medium text-[var(--text-primary)]">
                  {promoAndApp.appTitle}
                </h3>
                <p className="mt-3 text-sm sm:text-[15px] text-[var(--text-secondary)] leading-relaxed">
                  {promoAndApp.appDescription}
                </p>
              </div>

              {/* Branded App Store (white) & RuStore (#0077FF) buttons */}
              <div className="flex flex-col sm:flex-row lg:flex-col xl:flex-row gap-3">
                <a
                  href={promoAndApp.appStoreUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => onNotify('Открываем App Store для iOS', 'info')}
                  className="shimmer-btn shimmer-btn-dark flex-1 flex items-center justify-center gap-3 min-h-[56px] px-5 py-3 rounded-2xl bg-white text-[#0b0908] hover:bg-[#f4f4f6] shadow-[0_14px_34px_-14px_rgba(0,0,0,0.75)] hover:-translate-y-0.5"
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    aria-hidden="true"
                    className="relative z-10 w-6 h-6 shrink-0"
                  >
                    <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.97 6.33c.64-.78 1.08-1.86.96-2.94-.93.04-2.06.62-2.72 1.4-.58.68-1.1 1.78-.96 2.84 1.04.08 2.09-.52 2.72-1.3" />
                  </svg>
                  <div className="relative z-10 min-w-0 leading-tight text-left">
                    <div className="text-[10px] font-medium opacity-70">Скачать в</div>
                    <div className="text-sm font-semibold whitespace-nowrap">App Store</div>
                  </div>
                </a>

                <a
                  href={promoAndApp.ruStoreUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => onNotify('Открываем RuStore для Android', 'info')}
                  className="shimmer-btn flex-1 flex items-center justify-center gap-3 min-h-[56px] px-5 py-3 rounded-2xl bg-[#0077FF] text-white hover:bg-[#1a85ff] shadow-[0_14px_34px_-14px_rgba(0,119,255,0.5)] hover:-translate-y-0.5"
                >
                  {/* Branded RuStore stylized emblem */}
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    aria-hidden="true"
                    className="relative z-10 w-6 h-6 shrink-0"
                  >
                    <path
                      d="M4.5 7.5A3 3 0 0 1 7.5 4.5h9a3 3 0 0 1 3 3v9a3 3 0 0 1-3 3h-9a3 3 0 0 1-3-3v-9Z"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      fill="rgba(255,255,255,0.14)"
                    />
                    <path
                      d="M9 15.8V8.4h3.5a2.3 2.3 0 0 1 0 4.6H9m2.4 0 3.2 2.8"
                      stroke="currentColor"
                      strokeWidth="1.9"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                  <div className="relative z-10 min-w-0 leading-tight text-left">
                    <div className="text-[10px] font-medium opacity-85">Скачать в</div>
                    <div className="text-sm font-semibold whitespace-nowrap">RuStore</div>
                  </div>
                </a>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
