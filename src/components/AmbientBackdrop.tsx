/**
 * Лёгкий многослойный фон (#090909) без тяжёлого filter: blur() и JS-анимаций:
 * мягкие радиальные градиенты через чистый CSS и едва заметная архитектурная сетка 1px.
 */
export function AmbientBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 -z-10 pointer-events-none overflow-hidden bg-[#090909]"
      style={{
        backgroundImage: [
          'radial-gradient(62% 54% at 10% 6%, rgba(128, 74, 34, 0.24) 0%, rgba(68, 38, 18, 0.08) 42%, transparent 72%)',
          'radial-gradient(54% 48% at 92% 38%, rgba(212, 148, 82, 0.14) 0%, rgba(128, 82, 42, 0.05) 45%, transparent 74%)',
          'radial-gradient(58% 50% at 50% 96%, rgba(166, 112, 62, 0.13) 0%, rgba(54, 48, 44, 0.06) 46%, transparent 76%)',
        ].join(', '),
      }}
    >
      {/* Subtle 1px architectural grid fading gently toward edges */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.03) 1px, transparent 1px)',
          backgroundSize: '72px 72px',
          maskImage:
            'radial-gradient(ellipse 92% 78% at 50% 28%, rgba(0,0,0,0.9) 0%, rgba(0,0,0,0.42) 58%, rgba(0,0,0,0.12) 100%)',
          WebkitMaskImage:
            'radial-gradient(ellipse 92% 78% at 50% 28%, rgba(0,0,0,0.9) 0%, rgba(0,0,0,0.42) 58%, rgba(0,0,0,0.12) 100%)',
        }}
      />
    </div>
  );
}
