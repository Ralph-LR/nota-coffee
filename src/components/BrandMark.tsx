/**
 * Минималистичный геометрический логотип кофейни «НОТА»:
 * плавная монолинейная форма, объединяющая кофейное зерно / каплю
 * и изящный стебель музыкальной ноты с тёплой акцентной точкой.
 */
interface BrandMarkProps {
  className?: string;
  strokeWidth?: number;
  monochrome?: boolean;
}

export function BrandMark({
  className = 'w-9 h-9',
  strokeWidth = 1.9,
  monochrome = false,
}: BrandMarkProps) {
  return (
    <svg
      viewBox="0 0 64 64"
      width="64"
      height="64"
      fill="none"
      preserveAspectRatio="xMidYMid meet"
      aria-hidden="true"
      className={`shrink-0 ${className}`}
    >
      {/* Musical note stem sweeping gracefully into coffee bean / drop head */}
      <path
        d="M36 11v31.2c0 6.5-5.7 11.3-12.5 10.6-5.7-.6-9.8-5.1-9.4-10.4.5-6.1 6-10.4 12.6-9.8 3.6.3 6.8 1.9 9.3 4.3"
        stroke={monochrome ? 'currentColor' : 'url(#nota-chrome-grad)'}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Delicate curved eighth-note flag echoing espresso steam */}
      <path
        d="M36 11c5.2 1.8 10.2 5.4 12.6 10.4 1.3 2.8 1.6 5.6 1 8.4"
        stroke={monochrome ? 'currentColor' : 'url(#nota-chrome-grad)'}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
      />
      {/* Subtle diagonal bean cleft line inside the note head */}
      <path
        d="M19.8 47.6c3.8-1.4 6.6-4.2 8.2-8.2"
        stroke={monochrome ? 'currentColor' : 'rgba(212, 152, 96, 0.85)'}
        strokeWidth={Math.max(1.2, strokeWidth * 0.72)}
        strokeLinecap="round"
        opacity={monochrome ? '0.65' : '1'}
      />
      {/* Warm amber focal dot at the apex of the note flag */}
      <circle
        cx="49.2"
        cy="30"
        r={monochrome ? '2.2' : '2.4'}
        fill={monochrome ? 'currentColor' : '#d49860'}
        opacity={monochrome ? '0.75' : '0.95'}
      />
    </svg>
  );
}
