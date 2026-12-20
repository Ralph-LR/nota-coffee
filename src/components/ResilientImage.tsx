import { useEffect, useState } from 'react';
import { BrandMark } from './BrandMark';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  containerClassName?: string;
  loading?: 'eager' | 'lazy';
  /** Единая кинематографичная тёмная цветокоррекция кофейни */
  cinematic?: boolean;
  /** Размер логотипа на тёмной стеклянной заглушке */
  markSize?: 'sm' | 'md' | 'lg';
}

const MARK_SIZE_CLASSES: Record<NonNullable<ResilientImageProps['markSize']>, string> = {
  sm: 'w-10 h-10',
  md: 'w-12 h-12',
  lg: 'w-16 h-16 sm:w-20 sm:h-20',
};

export function ResilientImage({
  src,
  alt,
  className = 'w-full h-full object-cover',
  containerClassName = '',
  loading = 'lazy',
  cinematic = true,
  markSize = 'md',
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    setHasError(false);
  }, [src]);

  if (!src || hasError) {
    return (
      <div
        className={`relative flex items-center justify-center overflow-hidden bg-gradient-to-br from-[#161310] via-[#100d0b] to-[#0a0807] ${containerClassName}`}
        role="img"
        aria-label={alt}
      >
        {/* Barely visible architectural 1px grid on glass fallback */}
        <div
          aria-hidden="true"
          className="absolute inset-0 opacity-75 pointer-events-none"
          style={{
            backgroundImage:
              'linear-gradient(to right, rgba(255,255,255,0.028) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.028) 1px, transparent 1px)',
            backgroundSize: '36px 36px',
            maskImage:
              'radial-gradient(ellipse 80% 80% at 50% 50%, rgba(0,0,0,0.9) 0%, rgba(0,0,0,0.2) 70%, transparent 100%)',
            WebkitMaskImage:
              'radial-gradient(ellipse 80% 80% at 50% 50%, rgba(0,0,0,0.9) 0%, rgba(0,0,0,0.2) 70%, transparent 100%)',
          }}
        />
        <div
          aria-hidden="true"
          className="absolute w-36 h-36 rounded-full bg-[radial-gradient(circle,rgba(212,152,96,0.12)_0%,transparent_72%)] pointer-events-none"
        />
        <BrandMark
          className={`${MARK_SIZE_CLASSES[markSize]} opacity-65`}
          strokeWidth={1.65}
        />
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      decoding="async"
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
      style={
        cinematic
          ? { filter: 'brightness(0.88) contrast(1.05) saturate(0.85)' }
          : undefined
      }
    />
  );
}
