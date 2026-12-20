import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Check, Copy, Phone } from 'lucide-react';
import { SHOP_CONFIG, type LegalDocId } from '../shopConfig';
import { BrandMark } from './BrandMark';
import { InteractiveMap } from './InteractiveMap';
import { Reveal } from './Reveal';

interface ContactsSectionProps {
  onOpenLegal: (docId: LegalDocId) => void;
  onOpenOrdersPanel: () => void;
}

export function ContactsSection({ onOpenLegal, onOpenOrdersPanel }: ContactsSectionProps) {
  const [copied, setCopied] = useState(false);
  const copyTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current) {
        window.clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  const fullAddress = `${SHOP_CONFIG.location.city}, ${SHOP_CONFIG.location.streetAddress}`;

  const handleCopyAddress = async () => {
    try {
      await navigator.clipboard.writeText(fullAddress);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = fullAddress;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      try {
        document.execCommand('copy');
      } finally {
        document.body.removeChild(textarea);
      }
    }

    setCopied(true);
    if (copyTimerRef.current) {
      window.clearTimeout(copyTimerRef.current);
    }
    copyTimerRef.current = window.setTimeout(() => {
      setCopied(false);
    }, 2000);
  };

  return (
    <>
      <section
        id="contacts"
        className="relative py-28 md:py-36 scroll-mt-20 border-t border-[var(--border-hairline)] overflow-hidden"
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <div className="max-w-xl">
              <p className="text-xs font-medium tracking-[0.18em] text-[var(--accent)] mb-4">
                КОНТАКТЫ И МАРШРУТ
              </p>
              <h2
                className="font-display font-medium text-[var(--text-primary)] leading-[1.05] tracking-[-0.025em] text-balance"
                style={{ fontSize: 'clamp(2.3rem, 4.4vw, 3.8rem)' }}
              >
                Как добраться
              </h2>
            </div>

            <a
              href={SHOP_CONFIG.location.yandexRouteUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="shimmer-btn shimmer-btn-dark liquid-btn-primary inline-flex items-center justify-center gap-2 min-h-[50px] px-7 py-3 rounded-full text-sm font-semibold self-start md:self-auto whitespace-nowrap shrink-0"
            >
              <span className="relative z-10 inline-flex items-center gap-2">
                <span>Построить маршрут</span>
                <ArrowUpRight className="w-4 h-4" />
              </span>
            </a>
          </Reveal>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-stretch">
            {/* Address, hours, phone & branded contact buttons */}
            <Reveal className="lg:col-span-5 rounded-[2rem] liquid-glass p-7 sm:p-10 flex flex-col justify-between gap-9">
              <div className="relative z-10 space-y-6">
                <div className="pb-6 border-b border-[var(--border-hairline)]">
                  <div className="flex items-center justify-between gap-3">
                    <p className="text-xs text-[var(--text-muted)]">Адрес</p>
                    <button
                      type="button"
                      onClick={handleCopyAddress}
                      className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium border cursor-pointer whitespace-nowrap shrink-0 surface-transition ${
                        copied
                          ? 'bg-[#d49860]/18 border-[#d49860]/45 text-[#f3caa0]'
                          : 'bg-white/[0.04] border-white/[0.1] text-[#cfc3b6] hover:bg-white/[0.08] hover:border-white/25 hover:text-[#f6f2ed]'
                      }`}
                    >
                      {copied ? (
                        <>
                          <Check className="w-3.5 h-3.5 shrink-0" />
                          <span>Скопировано</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5 shrink-0" />
                          <span>Скопировать адрес</span>
                        </>
                      )}
                    </button>
                  </div>
                  <p className="mt-2 font-display text-2xl sm:text-[1.75rem] font-medium text-[var(--text-primary)] leading-snug">
                    {fullAddress}
                  </p>
                  <p className="mt-1.5 text-sm text-[var(--text-secondary)]">
                    {SHOP_CONFIG.location.landmark}
                  </p>
                  <p className="mt-2 text-xs text-[var(--text-muted)]">
                    м. {SHOP_CONFIG.location.metro.join(' · ')}
                  </p>
                </div>

                <div className="pb-6 border-b border-[var(--border-hairline)]">
                  <p className="text-xs text-[var(--text-muted)]">Часы работы</p>
                  <p className="mt-2 text-base sm:text-lg font-semibold text-[var(--text-primary)] tabular-nums">
                    {SHOP_CONFIG.location.hours}
                  </p>
                  <p className="mt-1 text-sm text-[var(--text-secondary)]">
                    {SHOP_CONFIG.location.hoursNote}
                  </p>
                </div>

                <div>
                  <p className="text-xs text-[var(--text-muted)]">Телефон и почта</p>
                  <a
                    href={SHOP_CONFIG.contacts.phoneHref}
                    className="mt-2 inline-flex items-center gap-2 text-lg font-semibold text-[var(--text-primary)] hover:text-[var(--accent)] surface-transition tabular-nums"
                  >
                    <Phone className="w-4 h-4 text-[var(--accent)]" />
                    <span>{SHOP_CONFIG.contacts.phoneDisplay}</span>
                  </a>
                  <p className="mt-1 text-sm text-[var(--text-secondary)]">
                    {SHOP_CONFIG.contacts.email}
                  </p>
                </div>
              </div>

              {/* Branded contact & map buttons with original SVG logos */}
              <div className="relative z-10 flex flex-col gap-2.5">
                <a
                  href={SHOP_CONFIG.location.yandexMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="shimmer-btn shimmer-btn-dark w-full inline-flex items-center justify-center gap-2.5 min-h-[48px] px-5 py-2.5 rounded-full text-sm font-semibold bg-[#f6f2ed] text-[#110d0a] hover:bg-white shadow-[0_12px_28px_-14px_rgba(0,0,0,0.75)] whitespace-nowrap"
                >
                  <svg
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                    className="relative z-10 w-5 h-5 shrink-0"
                  >
                    <path
                      d="M12 2C7.58 2 4 5.48 4 9.78c0 5.36 6.84 11.42 7.13 11.67a1.32 1.32 0 0 0 1.74 0C13.16 21.2 20 15.14 20 9.78 20 5.48 16.42 2 12 2Z"
                      fill="#FC3F1D"
                    />
                    <circle cx="12" cy="9.6" r="3.4" fill="#FFFFFF" />
                  </svg>
                  <span className="relative z-10">Открыть в Яндекс Картах</span>
                </a>

                <div className="grid grid-cols-2 gap-2.5">
                  <a
                    href={SHOP_CONFIG.contacts.telegramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="shimmer-btn inline-flex items-center justify-center gap-2 min-h-[46px] px-4 py-2.5 rounded-full text-sm font-semibold bg-[#229ED9] text-white hover:bg-[#2caae6] shadow-[0_12px_28px_-14px_rgba(34,158,217,0.5)] whitespace-nowrap"
                  >
                    <svg
                      viewBox="0 0 24 24"
                      fill="currentColor"
                      aria-hidden="true"
                      className="relative z-10 w-4 h-4 shrink-0"
                    >
                      <path d="M21.94 4.66a1.15 1.15 0 0 0-1.63-.15L2.6 11.65a1 1 0 0 0 .1 1.88l4.53 1.46 1.7 5.26a1 1 0 0 0 1.66.41l2.58-2.45 4.44 3.25a1.15 1.15 0 0 0 1.8-.69l2.74-15.14a1.15 1.15 0 0 0-.21-.97Zm-4.13 3.28-7.43 6.67a.6.6 0 0 0-.19.35l-.36 2.81-1.08-3.34 8.79-5.58a.25.25 0 0 1 .27.4Z" />
                    </svg>
                    <span className="relative z-10">Telegram</span>
                  </a>

                  <a
                    href={SHOP_CONFIG.contacts.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="shimmer-btn inline-flex items-center justify-center gap-2 min-h-[46px] px-4 py-2.5 rounded-full text-sm font-semibold bg-[#25D366] text-[#082411] hover:bg-[#2ee070] shadow-[0_12px_28px_-14px_rgba(37,211,102,0.45)] whitespace-nowrap"
                  >
                    <svg
                      viewBox="0 0 24 24"
                      fill="currentColor"
                      aria-hidden="true"
                      className="relative z-10 w-4 h-4 shrink-0"
                    >
                      <path d="M12.04 2a9.9 9.9 0 0 0-8.46 15.04L2 22l5.12-1.52A9.9 9.9 0 1 0 12.04 2Zm0 18.08a8.18 8.18 0 0 1-4.17-1.14l-.3-.18-3.04.9.92-2.96-.2-.3a8.18 8.18 0 1 1 6.79 3.68Zm4.49-6.12c-.25-.12-1.46-.72-1.69-.8-.22-.08-.39-.12-.55.12-.16.25-.63.8-.78.96-.14.16-.29.18-.53.06a6.72 6.72 0 0 1-1.98-1.22 7.45 7.45 0 0 1-1.37-1.7c-.14-.25-.02-.38.1-.5.11-.11.25-.29.37-.43.12-.14.16-.25.25-.41.08-.16.04-.31-.02-.43-.06-.12-.55-1.34-.76-1.83-.2-.48-.4-.41-.55-.42h-.47c-.16 0-.43.06-.65.31-.22.25-.86.84-.86 2.05s.88 2.38 1 2.55c.12.16 1.73 2.65 4.2 3.71.59.25 1.04.4 1.4.52.59.19 1.12.16 1.54.1.47-.07 1.46-.6 1.66-1.17.2-.57.2-1.06.14-1.17-.06-.1-.22-.16-.47-.29Z" />
                    </svg>
                    <span className="relative z-10">WhatsApp</span>
                  </a>
                </div>
              </div>
            </Reveal>

            {/* Interactive Russian Yandex Maps widget */}
            <Reveal delayMs={90} className="lg:col-span-7 flex flex-col">
              <div className="relative flex-1 min-h-[420px] lg:min-h-[540px] rounded-[2rem] overflow-hidden liquid-glass bg-[#0e0c0a]">
                <InteractiveMap />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Legal footer & giant VesperX / SpaceX wordmark */}
      <footer className="relative border-t border-[var(--border-hairline)] pt-16 overflow-hidden bg-transparent">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 pb-10 border-b border-[var(--border-hairline)]">
            <div className="flex flex-col sm:flex-row sm:items-baseline gap-2 sm:gap-5">
              <a
                href="#top"
                className="inline-flex items-center gap-2.5 font-display text-2xl tracking-[0.2em] font-semibold text-[#f6f2ed] whitespace-nowrap"
              >
                <span className="w-8 h-8 rounded-xl bg-white/[0.06] border border-white/[0.12] flex items-center justify-center shrink-0">
                  <BrandMark className="w-5 h-5" strokeWidth={2.4} />
                </span>
                <span>{SHOP_CONFIG.brand.name}</span>
              </a>
              <span className="text-xs sm:text-sm text-[var(--text-muted)]">
                {SHOP_CONFIG.location.city}, {SHOP_CONFIG.location.streetAddress}
              </span>
            </div>

            <nav
              aria-label="Навигация в подвале"
              className="flex flex-wrap items-center gap-7 text-sm text-[var(--text-secondary)]"
            >
              {SHOP_CONFIG.navigation.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="hover:text-[#f6f2ed] surface-transition whitespace-nowrap"
                >
                  {item.label}
                </a>
              ))}
            </nav>
          </div>

          {/* 152-FZ legal links & entity details */}
          <div className="pt-8 pb-10 flex flex-col lg:flex-row lg:items-center justify-between gap-5 text-xs text-[var(--text-muted)]">
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2.5">
              <button
                type="button"
                onClick={() => onOpenLegal('privacy')}
                className="hover:text-[#f5f1ec] surface-transition cursor-pointer text-left underline decoration-white/15 underline-offset-4 hover:decoration-white/50"
              >
                Политика конфиденциальности (152-ФЗ)
              </button>
              <button
                type="button"
                onClick={() => onOpenLegal('offer')}
                className="hover:text-[#f5f1ec] surface-transition cursor-pointer text-left underline decoration-white/15 underline-offset-4 hover:decoration-white/50"
              >
                Пользовательское соглашение / Оферта
              </button>
              <button
                type="button"
                onClick={() => onOpenLegal('consent')}
                className="hover:text-[#f5f1ec] surface-transition cursor-pointer text-left underline decoration-white/15 underline-offset-4 hover:decoration-white/50"
              >
                Согласие на обработку ПДн
              </button>
              <button
                type="button"
                onClick={onOpenOrdersPanel}
                className="hover:text-[#e6c89d] surface-transition cursor-pointer text-left text-[#9e9286] underline decoration-white/15 underline-offset-4 hover:decoration-[#d49860]/50"
              >
                Панель заказов
              </button>
            </div>

            <p className="tabular-nums text-[#85786b]">
              {SHOP_CONFIG.legal.entityName} · ИНН {SHOP_CONFIG.legal.inn} · ОГРНИП{' '}
              {SHOP_CONFIG.legal.ogrnip} · Все права защищены © {SHOP_CONFIG.legal.copyrightYear}
            </p>
          </div>
        </div>

        {/* Giant VesperX / SpaceX full-width minimalist wordmark */}
        <div
          aria-hidden="true"
          className="relative w-full overflow-hidden select-none pt-4 pb-6 sm:pt-8 sm:pb-8 flex flex-col items-center"
        >
          <span
            className="font-sans font-semibold tracking-[-0.045em] leading-[0.82] whitespace-nowrap text-center bg-clip-text text-transparent block"
            style={{
              fontSize: 'clamp(3.1rem, 13.8vw, 14.5rem)',
              backgroundImage:
                'linear-gradient(180deg, rgba(246, 242, 237, 0.17) 0%, rgba(246, 242, 237, 0.06) 58%, rgba(246, 242, 237, 0.01) 100%)',
            }}
          >
            {SHOP_CONFIG.brand.footerWordmark}
          </span>

          {/* Thin shimmering ambient light line under NOTA COFFEE */}
          <div className="relative mt-5 sm:mt-7 w-full max-w-5xl h-px bg-white/[0.06] overflow-hidden">
            <div className="footer-light-beam absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-[#e2a973]/90 to-transparent" />
          </div>
          <div className="mt-[-1px] w-full max-w-2xl h-6 bg-[radial-gradient(ellipse_at_center,rgba(212,152,96,0.18)_0%,transparent_72%)] pointer-events-none" />
        </div>
      </footer>
    </>
  );
}
