import { useRef, type PointerEvent } from 'react';
import { motion, useMotionTemplate, useMotionValue, useSpring } from 'framer-motion';
import { SHOP_CONFIG } from '../shopConfig';

/**
 * Минималистичная SVG-монограмма кофейни: тонкая стилизованная буква N
 * в стеклянном квадрате с мягким свечением и реакцией на движение курсора.
 */
export function LiquidLogo() {
  const ref = useRef<HTMLDivElement>(null);

  const rotateXRaw = useMotionValue(0);
  const rotateYRaw = useMotionValue(0);
  const lightXRaw = useMotionValue(30);
  const lightYRaw = useMotionValue(22);

  const rotateX = useSpring(rotateXRaw, { stiffness: 185, damping: 22, mass: 0.5 });
  const rotateY = useSpring(rotateYRaw, { stiffness: 185, damping: 22, mass: 0.5 });
  const lightX = useSpring(lightXRaw, { stiffness: 150, damping: 24 });
  const lightY = useSpring(lightYRaw, { stiffness: 150, damping: 24 });

  const sheen = useMotionTemplate`radial-gradient(110% 110% at ${lightX}% ${lightY}%, rgba(255, 248, 240, 0.28) 0%, rgba(212, 152, 96, 0.14) 36%, transparent 72%)`;

  const handleMove = (e: PointerEvent<HTMLDivElement>) => {
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    rotateYRaw.set((px - 0.5) * 24);
    rotateXRaw.set(-(py - 0.5) * 24);
    lightXRaw.set(px * 100);
    lightYRaw.set(py * 100);
  };

  const handleLeave = () => {
    rotateXRaw.set(0);
    rotateYRaw.set(0);
    lightXRaw.set(30);
    lightYRaw.set(22);
  };

  const letter = SHOP_CONFIG.brand.monogram || SHOP_CONFIG.brand.name.slice(0, 1);

  return (
    <div
      ref={ref}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      className="relative inline-flex items-center justify-center p-2 select-none"
      style={{ perspective: 720 }}
    >
      <motion.div
        style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
        className="relative w-16 h-16 sm:w-[70px] sm:h-[70px] rounded-[20px] flex items-center justify-center liquid-glass"
      >
        {/* Soft ambient warm backlight */}
        <div
          aria-hidden="true"
          className="absolute -inset-4 rounded-3xl bg-[#d49860]/16 blur-2xl pointer-events-none"
        />

        {/* Cursor-tracked specular sheen */}
        <motion.div
          aria-hidden="true"
          style={{ background: sheen }}
          className="absolute inset-0 rounded-[20px] pointer-events-none z-10"
        />

        {/* Minimalist thin-stroke monogram SVG */}
        <svg
          viewBox="0 0 64 64"
          className="relative z-20 w-9 h-9 sm:w-10 sm:h-10 overflow-visible"
          role="img"
          aria-label={`Монограмма кофейни ${SHOP_CONFIG.brand.name}`}
          style={{ transform: 'translateZ(14px)' }}
        >
          {letter === 'N' ? (
            <>
              <path
                d="M17 48V16L47 48V16"
                fill="none"
                stroke="url(#nota-chrome-grad)"
                strokeWidth="2.1"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              {/* Fine serif accent ticks for architectural poise */}
              <path
                d="M13 48H21M43 16H51"
                fill="none"
                stroke="rgba(255, 248, 240, 0.52)"
                strokeWidth="1.2"
                strokeLinecap="round"
              />
              <circle cx="32" cy="32" r="2" fill="#d49860" opacity="0.88" />
            </>
          ) : (
            <text
              x="32"
              y="43"
              textAnchor="middle"
              fill="url(#nota-chrome-grad)"
              fontFamily="Playfair Display, Georgia, serif"
              fontSize="34"
              fontWeight="500"
            >
              {letter}
            </text>
          )}
        </svg>
      </motion.div>
    </div>
  );
}
