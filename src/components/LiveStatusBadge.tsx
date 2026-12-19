interface LiveStatusBadgeProps {
  isOpen: boolean;
  label: string;
}

/**
 * Индикатор статуса работы в реальном времени по московскому времени.
 * Открыто (08:00–22:00): пульсирующая зелёная точка.
 * Закрыто (до 08:00 / после 22:00): приглушённая янтарно-серая точка.
 */
export function LiveStatusBadge({ isOpen, label }: LiveStatusBadgeProps) {
  return (
    <span
      className={`inline-flex items-center gap-2 px-3 py-1 rounded-full border backdrop-blur-xl text-[11px] font-medium tabular-nums whitespace-nowrap transition-colors duration-300 ${
        isOpen
          ? 'bg-emerald-500/[0.08] border-emerald-400/[0.25] text-[#e7efe9]'
          : 'bg-white/[0.04] border-white/[0.1] text-[#b8aca0]'
      }`}
    >
      <span className="relative flex w-2 h-2 shrink-0" aria-hidden="true">
        {isOpen && (
          <span className="absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75 motion-safe:animate-ping" />
        )}
        <span
          className={`relative inline-flex rounded-full h-2 w-2 ${
            isOpen ? 'bg-emerald-400' : 'bg-[#c48d59]/75'
          }`}
        />
      </span>
      <span>{label}</span>
    </span>
  );
}
