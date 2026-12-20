import { useEffect } from 'react';

/**
 * Нативный плавный скролл без тяжёлого JS-цикла (Lenis отключён).
 * Обрабатывает плавные переходы по якорям с учётом высоты шапки
 * и корректно блокирует прокрутку страницы, пока открыта модалка.
 */
export function useLenisScroll(paused: boolean) {
  useEffect(() => {
    const onAnchorClick = (event: MouseEvent) => {
      const target = event.target as HTMLElement | null;
      const anchor = target?.closest('a[href^="#"]') as HTMLAnchorElement | null;
      if (!anchor) return;
      const href = anchor.getAttribute('href');
      if (!href || href === '#') return;
      const el = document.querySelector(href);
      if (!el) return;

      event.preventDefault();
      const prefersReduced =
        typeof window !== 'undefined' &&
        window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
      const behavior: ScrollBehavior = prefersReduced ? 'auto' : 'smooth';

      if (href === '#top') {
        window.scrollTo({ top: 0, behavior });
        return;
      }

      const headerOffset = 88;
      const top = el.getBoundingClientRect().top + window.scrollY - headerOffset;
      window.scrollTo({ top: Math.max(0, top), behavior });
    };

    document.addEventListener('click', onAnchorClick);
    return () => {
      document.removeEventListener('click', onAnchorClick);
    };
  }, []);

  useEffect(() => {
    if (paused) {
      document.documentElement.style.overflow = 'hidden';
      document.body.style.overflow = 'hidden';
    } else {
      document.documentElement.style.overflow = '';
      document.body.style.overflow = '';
    }
  }, [paused]);
}
