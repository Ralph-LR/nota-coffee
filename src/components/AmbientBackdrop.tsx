import { motion, useScroll, useTransform } from 'framer-motion';

/**
 * Многослойный живой фон (#090909): мягко переливающиеся радиальные пятна
 * (тёплый эспрессо / янтарь / графит) с деликатным параллаксом при скролле
 * и едва заметной архитектурной сеткой 1px.
 */
export function AmbientBackdrop() {
  const { scrollYProgress } = useScroll();
  const warmShiftY = useTransform(scrollYProgress, [0, 1], ['0vh', '16vh']);
  const amberShiftY = useTransform(scrollYProgress, [0, 1], ['0vh', '-18vh']);
  const graphiteShiftX = useTransform(scrollYProgress, [0, 1], ['-3vw', '6vw']);

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 -z-10 pointer-events-none overflow-hidden bg-[#090909]"
    >
      {/* Slowly drifting & scroll-responsive ambient light layers */}
      <motion.div
        style={{ y: warmShiftY }}
        className="absolute -top-[16%] -left-[12%] w-[68vw] h-[68vw] max-w-[980px] max-h-[980px]"
      >
        <div className="ambient-drift-1 w-full h-full rounded-full bg-[radial-gradient(circle,rgba(128,74,34,0.34)_0%,rgba(68,38,18,0.14)_42%,transparent_72%)] blur-[95px]" />
      </motion.div>

      <motion.div
        style={{ y: amberShiftY }}
        className="absolute top-[22%] -right-[14%] w-[62vw] h-[62vw] max-w-[880px] max-h-[880px]"
      >
        <div className="ambient-drift-2 w-full h-full rounded-full bg-[radial-gradient(circle,rgba(212,148,82,0.22)_0%,rgba(128,82,42,0.09)_44%,transparent_74%)] blur-[105px]" />
      </motion.div>

      <motion.div
        style={{ x: graphiteShiftX }}
        className="absolute -bottom-[20%] left-[14%] w-[66vw] h-[66vw] max-w-[940px] max-h-[940px]"
      >
        <div className="ambient-drift-3 w-full h-full rounded-full bg-[radial-gradient(circle,rgba(166,112,62,0.2)_0%,rgba(54,48,44,0.12)_48%,transparent_76%)] blur-[110px]" />
      </motion.div>

      {/* Subtle 1px architectural grid (white/[0.032]) fading gently toward edges */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(255,255,255,0.032) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.032) 1px, transparent 1px)',
          backgroundSize: '72px 72px',
          maskImage:
            'radial-gradient(ellipse 92% 78% at 50% 28%, rgba(0,0,0,0.95) 0%, rgba(0,0,0,0.48) 58%, rgba(0,0,0,0.14) 100%)',
          WebkitMaskImage:
            'radial-gradient(ellipse 92% 78% at 50% 28%, rgba(0,0,0,0.95) 0%, rgba(0,0,0,0.48) 58%, rgba(0,0,0,0.14) 100%)',
        }}
      />
    </div>
  );
}
