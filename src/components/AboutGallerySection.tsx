import { useEffect, useRef, useState } from 'react';
import { animate, motion, useInView } from 'framer-motion';
import { SHOP_CONFIG, type GalleryItem } from '../shopConfig';
import { ResilientImage } from './ResilientImage';
import { Reveal } from './Reveal';

/**
 * Плавная анимация счётчика при прокрутке до блока (count-up от 0):
 * поддерживает целые числа («85+», «1 раз»), дробные («5.0») и время («07:30»).
 */
function AnimatedFactValue({ value, delay = 0 }: { value: string; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.35 });
  const [display, setDisplay] = useState(() => {
    const trimmed = value.trim();
    if (/^\d{1,2}:\d{2}$/.test(trimmed)) return '00:00';
    const match = trimmed.match(/^([^\d]*)(\d+(?:\.\d+)?)(.*)$/);
    if (!match) return trimmed;
    const [, prefix, numStr, suffix] = match;
    const decimals = numStr.includes('.') ? numStr.split('.')[1].length : 0;
    return `${prefix}${(0).toFixed(decimals)}${suffix}`;
  });

  useEffect(() => {
    if (!isInView) return;
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setDisplay(value);
      return;
    }

    const trimmed = value.trim();

    // Time format (e.g. "07:30")
    const timeMatch = trimmed.match(/^(\d{1,2}):(\d{2})$/);
    if (timeMatch) {
      const targetMinutes = Number(timeMatch[1]) * 60 + Number(timeMatch[2]);
      const controls = animate(0, targetMinutes, {
        duration: 1.45,
        delay,
        ease: [0.16, 1, 0.3, 1],
        onUpdate: (latest) => {
          const rounded = Math.round(latest);
          const hh = String(Math.floor(rounded / 60)).padStart(2, '0');
          const mm = String(rounded % 60).padStart(2, '0');
          setDisplay(`${hh}:${mm}`);
        },
      });
      return () => controls.stop();
    }

    // Numeric format with optional prefix/suffix (e.g. "85+", "1 раз", "5.0")
    const numMatch = trimmed.match(/^([^\d]*)(\d+(?:\.\d+)?)(.*)$/);
    if (!numMatch) {
      setDisplay(value);
      return;
    }
    const [, prefix, numStr, suffix] = numMatch;
    const target = Number(numStr);
    const decimals = numStr.includes('.') ? numStr.split('.')[1].length : 0;

    const controls = animate(0, target, {
      duration: 1.35,
      delay,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (latest) => {
        setDisplay(`${prefix}${latest.toFixed(decimals)}${suffix}`);
      },
    });

    return () => controls.stop();
  }, [isInView, value, delay]);

  const renderFormatted = (text: string) => {
    const wordMatch = text.match(/^(\S+)\s+([а-яёa-z]+)$/i);
    if (wordMatch) {
      return (
        <>
          <span>{wordMatch[1]}</span>{' '}
          <i className="italic font-normal tracking-[-0.01em]">{wordMatch[2]}</i>
        </>
      );
    }
    return text;
  };

  return (
    <div
      ref={ref}
      className="font-display text-4xl sm:text-5xl font-medium leading-[1.04] tracking-[-0.025em] tabular-nums bg-gradient-to-br from-[#e2b687] via-[#c48b6e] to-[#8f5e4f] bg-clip-text text-transparent inline-block"
    >
      {renderFormatted(display)}
    </div>
  );
}

/**
 * Архитектурная Bento-карточка пространства в стиле dark glassmorphism:
 * едва заметная сетка 1px, мягкий hover-shimmer, крупный полупрозрачный номер
 * и поддержка реального фото через опциональный photoUrl.
 */
function SpaceBentoCard({
  item,
  featured = false,
}: {
  item: GalleryItem;
  featured?: boolean;
}) {
  const hasPhoto = Boolean(item.photoUrl && item.photoUrl.trim().length > 0);

  return (
    <motion.article
      initial={{ opacity: 0, y: 26 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.14 }}
      transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
      className={`group relative h-full flex flex-col justify-between rounded-[2rem] overflow-hidden liquid-glass surface-transition hover:-translate-y-1 ${
        featured ? 'min-h-[320px] lg:min-h-[480px]' : 'min-h-[228px]'
      }`}
    >
      <span className="liquid-refract-edge" aria-hidden="true" />

      {/* Optional real photograph with clean bottom dark gradient scrim */}
      {hasPhoto ? (
        <>
          <ResilientImage
            src={item.photoUrl!}
            alt={item.alt || item.title}
            className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
            containerClassName="absolute inset-0 w-full h-full"
            markSize={featured ? 'lg' : 'md'}
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#090909]/92 via-[#090909]/48 to-[#090909]/14 pointer-events-none"
          />
        </>
      ) : (
        /* Barely visible architectural 1px grid behind dark glass */
        <div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none opacity-85"
          style={{
            backgroundImage:
              'linear-gradient(to right, rgba(255,255,255,0.032) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.032) 1px, transparent 1px)',
            backgroundSize: featured ? '44px 44px' : '36px 36px',
            maskImage:
              'radial-gradient(ellipse 92% 90% at 75% 22%, rgba(0,0,0,0.95) 0%, rgba(0,0,0,0.4) 62%, transparent 100%)',
            WebkitMaskImage:
              'radial-gradient(ellipse 92% 90% at 75% 22%, rgba(0,0,0,0.95) 0%, rgba(0,0,0,0.4) 62%, transparent 100%)',
          }}
        />
      )}

      {/* Subtle warm ambient corner glow on hover */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -right-24 w-64 h-64 rounded-full bg-[radial-gradient(circle,rgba(212,152,96,0.16)_0%,transparent_70%)] opacity-0 group-hover:opacity-100 transition-opacity duration-700"
      />

      {/* Soft diagonal shimmer sweep on hover */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div className="absolute -inset-y-12 -left-1/3 w-2/3 rotate-12 bg-gradient-to-r from-transparent via-white/[0.06] to-transparent -translate-x-[140%] group-hover:translate-x-[260%] motion-reduce:hidden transition-transform duration-1000 ease-out" />
      </div>

      {/* Large translucent background index numeral */}
      <span
        aria-hidden="true"
        className={`pointer-events-none select-none font-display font-medium leading-none tracking-tighter text-white/[0.045] group-hover:text-white/[0.075] transition-colors duration-500 absolute right-6 sm:right-8 -top-3 ${
          featured ? 'text-[8rem] sm:text-[10.5rem]' : 'text-[5.8rem] sm:text-[7rem]'
        }`}
      >
        {item.index}
      </span>

      {/* Top minimal kicker index */}
      <div className="relative z-10 p-7 sm:p-9 pb-0">
        <span className="text-[11px] font-medium tracking-[0.2em] text-[#d49860] tabular-nums">
          {item.index}
        </span>
      </div>

      {/* Clean bottom copy block */}
      <div className="relative z-10 p-7 sm:p-9 pt-12">
        <h4
          className={`font-display font-medium text-[#f8f4ef] leading-[1.12] tracking-[-0.02em] text-balance ${
            featured ? 'text-3xl sm:text-[2.45rem]' : 'text-2xl sm:text-[1.75rem]'
          }`}
        >
          {item.title}
        </h4>
        <p
          className={`mt-3 text-[#c2b6a8] leading-relaxed ${
            featured ? 'text-sm sm:text-base max-w-lg' : 'text-sm max-w-md'
          }`}
        >
          {item.caption}
        </p>

        {item.meta.length > 0 && (
          <div className="mt-6 pt-4 border-t border-white/[0.08] flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs text-[#9c9084]">
            {item.meta.map((tag, idx) => (
              <div key={tag} className="inline-flex items-center gap-3">
                {idx > 0 && (
                  <span className="w-1 h-1 rounded-full bg-white/25 shrink-0" aria-hidden="true" />
                )}
                <span>{tag}</span>
              </div>
            ))}
          </div>
        )}
      </div>
    </motion.article>
  );
}

export function AboutGallerySection() {
  const [primarySpace, secondSpace, thirdSpace] = SHOP_CONFIG.interior;

  return (
    <section
      id="about"
      className="relative py-28 md:py-36 scroll-mt-20 border-t border-[var(--border-hairline)] overflow-hidden"
    >
      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-20 items-start">
          <Reveal className="lg:col-span-6">
            <p className="text-xs font-medium tracking-[0.18em] text-[var(--accent)] mb-4">
              АТМОСФЕРА И О НАС
            </p>
            <h2
              className="font-display font-medium text-[var(--text-primary)] leading-[1.06] tracking-[-0.02em] text-balance"
              style={{ fontSize: 'clamp(2.3rem, 4.2vw, 3.6rem)' }}
            >
              {SHOP_CONFIG.about.title}
            </h2>
            <p className="mt-7 text-base sm:text-lg text-[var(--text-primary)] leading-relaxed">
              {SHOP_CONFIG.about.lead}
            </p>
            <p className="mt-5 text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed max-w-[60ch]">
              {SHOP_CONFIG.about.story}
            </p>
          </Reveal>

          {/* 4 animated count-up facts: editorial serif 2x2 grid */}
          <div className="lg:col-span-6 grid grid-cols-2 border border-white/10 rounded-3xl bg-[#121212]/70 overflow-hidden">
            {SHOP_CONFIG.about.facts.map((fact, idx) => (
              <Reveal
                key={fact.label}
                delayMs={idx * 70}
                className={`p-5 sm:p-6 md:p-8 flex flex-col justify-between ${
                  idx % 2 === 1 ? 'border-l border-white/10' : ''
                } ${idx >= 2 ? 'border-t border-white/10' : ''}`}
              >
                <AnimatedFactValue value={fact.value} delay={idx * 0.08} />
                <div className="mt-4 sm:mt-5">
                  <div className="font-sans text-[11px] sm:text-xs font-medium uppercase tracking-[0.12em] text-[#f2ece4] leading-snug">
                    {fact.label}
                  </div>
                  <p className="mt-2 font-sans text-xs sm:text-[13px] text-[#9e9286] leading-relaxed">
                    {fact.detail}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        {/* Architectural dark glassmorphism Bento block (no AI photos) */}
        <div id="gallery" className="mt-24 md:mt-32 scroll-mt-24">
          <Reveal className="flex flex-wrap items-baseline justify-between gap-4 mb-10">
            <h3 className="font-display text-3xl sm:text-4xl font-medium text-[var(--text-primary)] tracking-[-0.015em]">
              Внутри кофейни
            </h3>
            <p className="text-xs sm:text-sm text-[var(--text-muted)]">
              {SHOP_CONFIG.location.streetAddress} · {SHOP_CONFIG.location.landmark}
            </p>
          </Reveal>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 md:gap-6 items-stretch">
            {primarySpace && (
              <Reveal className="lg:col-span-7 lg:row-span-2 flex flex-col">
                <SpaceBentoCard item={primarySpace} featured />
              </Reveal>
            )}

            {secondSpace && (
              <Reveal delayMs={80} className="lg:col-span-5 flex flex-col">
                <SpaceBentoCard item={secondSpace} />
              </Reveal>
            )}

            {thirdSpace && (
              <Reveal delayMs={140} className="lg:col-span-5 flex flex-col">
                <SpaceBentoCard item={thirdSpace} />
              </Reveal>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
