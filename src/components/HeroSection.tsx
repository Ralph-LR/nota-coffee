import { useRef, type PointerEvent } from 'react';
import { motion, useMotionTemplate, useMotionValue, useSpring } from 'framer-motion';
import { ArrowDownRight } from 'lucide-react';
import { SHOP_CONFIG } from '../shopConfig';
import { LiquidLogo } from './LiquidLogo';
import { LiveStatusBadge } from './LiveStatusBadge';

const APPLE_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

interface HeroSectionProps {
  isShopOpen: boolean;
  shopStatusLabel: string;
}

export function HeroSection({ isShopOpen, shopStatusLabel }: HeroSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const pointerX = useMotionValue(50);
  const pointerY = useMotionValue(40);
  const smoothX = useSpring(pointerX, { stiffness: 65, damping: 24, mass: 1 });
  const smoothY = useSpring(pointerY, { stiffness: 65, damping: 24, mass: 1 });

  const cursorGlow = useMotionTemplate`radial-gradient(640px circle at ${smoothX}% ${smoothY}%, rgba(212, 152, 96, 0.14) 0%, rgba(154, 102, 58, 0.05) 38%, transparent 72%)`;

  const handlePointerMove = (e: PointerEvent<HTMLElement>) => {
    const rect = sectionRef.current?.getBoundingClientRect();
    if (!rect) return;
    pointerX.set(((e.clientX - rect.left) / rect.width) * 100);
    pointerY.set(((e.clientY - rect.top) / rect.height) * 100);
  };

  return (
    <section
      id="top"
      ref={sectionRef}
      onPointerMove={handlePointerMove}
      className="relative min-h-[100svh] flex flex-col justify-center overflow-hidden bg-transparent"
    >
      {/* Pure dark canvas with subtle warm radial light reacting to cursor */}
      <motion.div
        aria-hidden="true"
        style={{ background: cursorGlow }}
        className="absolute inset-0 pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-[42vh] pointer-events-none bg-gradient-to-b from-[#17120e]/45 to-transparent"
      />

      {/* Centered architectural hero focal stack */}
      <div className="relative z-10 w-full max-w-5xl mx-auto px-5 sm:px-8 pt-24 pb-16 text-center flex flex-col items-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.92, y: 12 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.9, ease: APPLE_EASE }}
          className="mb-7"
        >
          <LiquidLogo />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.08, ease: APPLE_EASE }}
          className="flex flex-wrap items-center justify-center gap-3"
        >
          <p className="text-[11px] sm:text-xs font-medium tracking-[0.22em] text-[#bfb3a6] tabular-nums">
            {SHOP_CONFIG.brand.heroKicker}
          </p>
          <div className="lg:hidden">
            <LiveStatusBadge isOpen={isShopOpen} label={shopStatusLabel} />
          </div>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 26 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.95, delay: 0.16, ease: APPLE_EASE }}
          className="mt-7 font-display font-medium text-[#f8f4ef] leading-[1.01] tracking-[-0.03em] text-balance max-w-4xl"
          style={{ fontSize: 'clamp(2.8rem, 6.8vw, 5.75rem)' }}
        >
          {SHOP_CONFIG.brand.heroHeadline}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.28, ease: APPLE_EASE }}
          className="mt-7 text-base sm:text-lg text-[#a99e92] leading-relaxed max-w-xl mx-auto"
        >
          {SHOP_CONFIG.brand.heroSubtitle}
        </motion.p>

        {/* Two contrasting shimmer buttons */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.36, ease: APPLE_EASE }}
          className="mt-11 flex flex-wrap items-center justify-center gap-4"
        >
          <a
            href="#menu"
            className="shimmer-btn shimmer-btn-dark inline-flex items-center justify-center gap-2 min-h-[54px] px-8 py-3.5 rounded-full text-sm font-semibold bg-[#f6f2ed] text-[#0f0c0a] hover:bg-white shadow-[0_20px_48px_-16px_rgba(0,0,0,0.78)] whitespace-nowrap shrink-0"
          >
            <span className="relative z-10 inline-flex items-center gap-2">
              <span>Смотреть меню</span>
              <ArrowDownRight className="w-4 h-4" />
            </span>
          </a>

          <a
            href="#contacts"
            className="shimmer-btn liquid-glass-btn inline-flex items-center justify-center min-h-[54px] px-8 py-3.5 rounded-full text-sm font-medium text-[#f5f1ec] hover:text-white whitespace-nowrap shrink-0"
          >
            <span className="relative z-10">Как добраться</span>
          </a>
        </motion.div>
      </div>
    </section>
  );
}
