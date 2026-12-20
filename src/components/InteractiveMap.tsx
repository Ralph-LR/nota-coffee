import { useState } from 'react';
import { ArrowUpRight, MapPin } from 'lucide-react';
import { SHOP_CONFIG } from '../shopConfig';

/**
 * Чистый интерактивный виджет Яндекс Карт по адресу «Москва, ул. Покровка, 17, стр. 1»
 * без рекламных карточек и всплывающих баннеров.
 */
export function InteractiveMap() {
  const [darkFilter, setDarkFilter] = useState(true);
  const [lng, lat] = SHOP_CONFIG.location.coords;
  const fullAddress = `${SHOP_CONFIG.location.city}, ${SHOP_CONFIG.location.streetAddress}`;

  // Clean coordinate pin without commercial oid popup cards or promo overlays
  const embedUrl = `https://yandex.ru/map-widget/v1/?ll=${lng}%2C${lat}&z=16&pt=${lng}%2C${lat}%2Cpm2dgm&lang=ru_RU&l=map`;

  return (
    <div className="relative w-full h-full min-h-[420px] lg:min-h-[540px] bg-[#0e0c0a] overflow-hidden">
      {/* Subtle loading base */}
      <div
        aria-hidden="true"
        className="absolute inset-0 flex flex-col items-center justify-center gap-3 text-[#8c7f72] bg-[#0e0c0a]"
      >
        <MapPin className="w-6 h-6 text-[#d49860]/70" strokeWidth={1.6} />
        <span className="text-xs tracking-[0.12em] uppercase">{fullAddress}</span>
      </div>

      {/* Live clean interactive Yandex Maps iframe */}
      <iframe
        title={`Карта — ${SHOP_CONFIG.brand.name}, ${fullAddress}`}
        src={embedUrl}
        loading="lazy"
        allowFullScreen
        referrerPolicy="no-referrer-when-downgrade"
        className="relative z-10 w-full h-full min-h-[420px] lg:min-h-[540px] border-0 transition-[filter] duration-500"
        style={{
          filter: darkFilter
            ? 'invert(0.92) hue-rotate(180deg) saturate(0.72) contrast(0.96) brightness(0.88)'
            : 'none',
        }}
      />

      {/* Soft dark vignette around edges for seamless integration */}
      <div
        aria-hidden="true"
        className="absolute inset-0 z-20 pointer-events-none"
        style={{ boxShadow: 'inset 0 0 64px rgba(9, 9, 9, 0.58)' }}
      />

      {/* Minimal map control pills */}
      <div className="absolute top-4 right-4 z-30 flex items-center gap-2">
        <button
          type="button"
          onClick={() => setDarkFilter((prev) => !prev)}
          className="px-3.5 py-2 rounded-full bg-[#0e0c0a]/90 md:backdrop-blur-sm border border-white/[0.14] text-[11px] font-medium text-[#f5f1ec] hover:border-[#d49860]/60 transition-colors cursor-pointer whitespace-nowrap shadow-[0_10px_28px_-10px_rgba(0,0,0,0.8)]"
        >
          {darkFilter ? 'Светлая карта' : 'Тёмная карта'}
        </button>

        <a
          href={SHOP_CONFIG.location.yandexMapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Открыть «${fullAddress}» в Яндекс Картах`}
          className="w-9 h-9 rounded-full bg-[#0e0c0a]/90 md:backdrop-blur-sm border border-white/[0.14] text-[#f5f1ec] hover:border-[#d49860]/60 hover:text-[#e6b384] transition-colors inline-flex items-center justify-center shadow-[0_10px_28px_-10px_rgba(0,0,0,0.8)]"
        >
          <ArrowUpRight className="w-4 h-4" />
        </a>
      </div>
    </div>
  );
}
