/**
 * Невидимые SVG-фильтры для оптического преломления краёв Liquid Glass
 * и жидко-хромированного логотипа с зеркальным светом + слой плёночного зерна.
 */
export function LiquidGlassDefs() {
  return (
    <>
      <svg
        aria-hidden="true"
        focusable="false"
        width="0"
        height="0"
        style={{ position: 'absolute', width: 0, height: 0, overflow: 'hidden' }}
      >
        <defs>
          {/* Мягкое оптическое преломление для краёв стеклянных карточек и кнопок */}
          <filter
            id="liquid-glass-refract"
            x="-10%"
            y="-10%"
            width="120%"
            height="120%"
            colorInterpolationFilters="sRGB"
          >
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.012 0.018"
              numOctaves="2"
              seed="7"
              result="noise"
            />
            <feGaussianBlur in="noise" stdDeviation="2.4" result="smoothNoise" />
            <feDisplacementMap
              in="SourceGraphic"
              in2="smoothNoise"
              scale="18"
              xChannelSelector="R"
              yChannelSelector="G"
            />
          </filter>

          {/* Стеклянно-хромированный фильтр с переливом света для Liquid Logo */}
          <filter
            id="liquid-chrome-logo"
            x="-25%"
            y="-25%"
            width="150%"
            height="150%"
            colorInterpolationFilters="sRGB"
          >
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.018 0.024"
              numOctaves="3"
              seed="11"
              result="liquidNoise"
            >
              <animate
                attributeName="baseFrequency"
                values="0.018 0.024;0.026 0.016;0.018 0.024"
                dur="11s"
                repeatCount="indefinite"
              />
            </feTurbulence>
            <feGaussianBlur in="liquidNoise" stdDeviation="1.4" result="softWaves" />
            <feDisplacementMap
              in="SourceGraphic"
              in2="softWaves"
              scale="7"
              xChannelSelector="R"
              yChannelSelector="G"
              result="displaced"
            />
            <feSpecularLighting
              in="softWaves"
              surfaceScale="3.2"
              specularConstant="1.15"
              specularExponent="22"
              lightingColor="#fff4e6"
              result="specLight"
            >
              <fePointLight x="-80" y="-60" z="140">
                <animate
                  attributeName="x"
                  values="-80;180;-80"
                  dur="9s"
                  repeatCount="indefinite"
                />
                <animate
                  attributeName="y"
                  values="-60;110;-60"
                  dur="12s"
                  repeatCount="indefinite"
                />
              </fePointLight>
            </feSpecularLighting>
            <feComposite in="specLight" in2="displaced" operator="in" result="specMask" />
            <feBlend in="displaced" in2="specMask" mode="screen" />
          </filter>

          {/* Хромированный градиент для стеклянного кольца логотипа */}
          <linearGradient id="nota-chrome-grad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.96" />
            <stop offset="28%" stopColor="#e7d4bf" stopOpacity="0.88" />
            <stop offset="52%" stopColor="#8d7865" stopOpacity="0.72" />
            <stop offset="78%" stopColor="#f5e6d6" stopOpacity="0.95" />
            <stop offset="100%" stopColor="#c98a52" stopOpacity="0.9" />
          </linearGradient>

          <radialGradient id="nota-glass-core" cx="35%" cy="28%" r="72%">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.45" />
            <stop offset="45%" stopColor="#e2b483" stopOpacity="0.16" />
            <stop offset="100%" stopColor="#140f0c" stopOpacity="0.6" />
          </radialGradient>
        </defs>
      </svg>

      {/* Деликатное плёночное зерно поверх всего холста */}
      <div className="film-grain" aria-hidden="true" />
    </>
  );
}
