import { Star } from 'lucide-react';
import { SHOP_CONFIG } from '../shopConfig';
import { Reveal } from './Reveal';

export function ReviewsSection() {
  return (
    <section
      id="reviews"
      className="relative py-28 md:py-36 scroll-mt-20 border-t border-[var(--border-hairline)] overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="ambient-orb w-[460px] h-[460px] -top-20 -right-32 bg-[#c98a52]"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8">
        <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 border-b border-[var(--border-hairline)]">
          <div className="max-w-xl">
            <p className="text-xs font-medium tracking-[0.18em] text-[var(--accent)] mb-4">
              ОТЗЫВЫ ГОСТЕЙ
            </p>
            <h2
              className="font-display font-medium text-[var(--text-primary)] leading-[1.05] tracking-[-0.025em] text-balance"
              style={{ fontSize: 'clamp(2.3rem, 4.4vw, 3.8rem)' }}
            >
              Что говорят гости
            </h2>
          </div>

          <a
            href={SHOP_CONFIG.location.yandexMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2.5 self-start md:self-auto px-4 py-2.5 rounded-full liquid-glass border border-white/[0.12] hover:border-[#d49860]/45 surface-transition whitespace-nowrap shrink-0"
          >
            <Star className="w-4 h-4 text-[#d49860] fill-[#d49860] shrink-0" />
            <span className="text-sm font-medium text-[#f6f2ed] tabular-nums">
              {SHOP_CONFIG.rating.value} на {SHOP_CONFIG.rating.source}
            </span>
          </a>
        </Reveal>

        <div className="mt-14 grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-7">
          {SHOP_CONFIG.reviews.map((review, idx) => (
            <Reveal
              key={review.id}
              delayMs={idx * 70}
              className="flex"
            >
              <article className="relative w-full flex flex-col justify-between gap-8 rounded-3xl liquid-glass p-7 sm:p-8 surface-transition hover:-translate-y-1">
                <span className="liquid-refract-edge" aria-hidden="true" />

                <div className="relative z-10 space-y-5">
                  <div
                    className="flex items-center gap-1"
                    aria-label={`Оценка ${review.rating} из 5`}
                  >
                    {Array.from({ length: review.rating }).map((_, starIdx) => (
                      <Star
                        key={starIdx}
                        className="w-3.5 h-3.5 text-[#d49860] fill-[#d49860]"
                        strokeWidth={1.6}
                      />
                    ))}
                  </div>

                  <p className="text-[15px] text-[#e8dfd5] leading-[1.68]">
                    {review.text}
                  </p>
                </div>

                <div className="relative z-10 pt-5 border-t border-[var(--border-hairline)] flex items-baseline justify-between gap-3">
                  <span className="font-display text-base font-medium text-[#f6f2ed]">
                    {review.author}
                  </span>
                  <span className="text-xs text-[var(--text-muted)] tabular-nums whitespace-nowrap">
                    {review.date}
                  </span>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
