import { useRef, type PointerEvent } from 'react';
import { motion, useMotionTemplate, useMotionValue, useSpring } from 'framer-motion';
import { SHOP_CONFIG } from '../shopConfig';
import { BrandMark } from './BrandMark';

/**
 * Стеклянная эмблема кофейни с новым геометрическим логотипом (кофейное зерно + нота),
 * мягким свечением и реакцией на движение курсора.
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

  const sheen = useMotionTemplate`radial-gradient(110% 110% at ${lightX}% ${lightY}%, rgba(255, 248, 240, 0.28) 0%, rgba(212, 152, 96, 0.16) 36%, transparent 72%)`;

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

  return (
    <div
      ref={ref}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      className="relative inline-flex items-center justify-center p-2 select-none"
      style={{ perspective: 720 }}
      aria-label={`Логотип кофейни ${SHOP_CONFIG.brand.name}`}
    >
      <motion.div
        style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
        className="relative w-16 h-16 sm:w-[74px] sm:h-[74px] rounded-[22px] flex items-center justify-center liquid-glass"
      >
        {/* Soft ambient warm backlight */}
        <div
          aria-hidden="true"
          className="absolute -inset-5 rounded-3xl bg-[#d49860]/20 blur-2xl pointer-events-none"
        />

        {/* Cursor-tracked specular sheen */}
        <motion.div
          aria-hidden="true"
          style={{ background: sheen }}
          className="absolute inset-0 rounded-[22px] pointer-events-none z-10"
        />

        {/* Geometric coffee bean + musical note mark */}
        <div className="relative z-20" style={{ transform: 'translateZ(16px)' }}>
          <BrandMark className="w-10 h-10 sm:w-11 sm:h-11" strokeWidth={2.05} />
        </div>
      </motion.div>
    </div>
  );
}
