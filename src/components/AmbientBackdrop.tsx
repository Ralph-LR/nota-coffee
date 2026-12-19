/**
 * Многослойный живой фон (#090909): очень медленно движущиеся радиальные пятна
 * (тёплый эспрессо / янтарь / графит) и едва заметная архитектурная сетка 1px.
 */
export function AmbientBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 -z-10 pointer-events-none overflow-hidden bg-[#090909]"
    >
      {/* Slowly drifting muted ambient light layers */}
      <div className="ambient-drift-1 absolute -top-[18%] -left-[12%] w-[64vw] h-[64vw] max-w-[920px] max-h-[920px] rounded-full bg-[radial-gradient(circle,rgba(92,52,24,0.22)_0%,rgba(54,32,16,0.08)_42%,transparent_72%)] blur-[90px]" />
      <div className="ambient-drift-2 absolute top-[28%] -right-[16%] w-[58vw] h-[58vw] max-w-[820px] max-h-[820px] rounded-full bg-[radial-gradient(circle,rgba(196,132,72,0.12)_0%,rgba(110,72,38,0.05)_44%,transparent_74%)] blur-[105px]" />
      <div className="ambient-drift-3 absolute -bottom-[22%] left-[18%] w-[62vw] h-[62vw] max-w-[880px] max-h-[880px] rounded-full bg-[radial-gradient(circle,rgba(68,68,74,0.18)_0%,rgba(34,34,38,0.06)_48%,transparent_76%)] blur-[110px]" />

      {/* Subtle 1px architectural grid (white/[0.03]) fading gently toward bottom edges */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.03) 1px, transparent 1px)',
          backgroundSize: '72px 72px',
          maskImage:
            'radial-gradient(ellipse 88% 72% at 50% 24%, rgba(0,0,0,0.95) 0%, rgba(0,0,0,0.45) 58%, rgba(0,0,0,0.12) 100%)',
          WebkitMaskImage:
            'radial-gradient(ellipse 88% 72% at 50% 24%, rgba(0,0,0,0.95) 0%, rgba(0,0,0,0.45) 58%, rgba(0,0,0,0.12) 100%)',
        }}
      />
    </div>
  );
}
