import { useEffect, useState } from 'react';
import { SHOP_CONFIG } from '../shopConfig';

interface StatusInfo {
  isOpen: boolean;
  label: string;
}

function getMoscowHourAndMinute(timezone: string): { hour: number; minute: number } {
  try {
    const parts = new Intl.DateTimeFormat('en-GB', {
      timeZone: timezone,
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
    }).formatToParts(new Date());
    const hour = Number(parts.find((p) => p.type === 'hour')?.value ?? '12');
    const minute = Number(parts.find((p) => p.type === 'minute')?.value ?? '0');
    return { hour: hour === 24 ? 0 : hour, minute };
  } catch {
    const now = new Date();
    return { hour: now.getHours(), minute: now.getMinutes() };
  }
}

function computeStatus(): StatusInfo {
  const { openHour, closeHour, timezone } = SHOP_CONFIG.location;
  const { hour } = getMoscowHourAndMinute(timezone);
  const openStr = `${String(openHour).padStart(2, '0')}:00`;
  const closeStr = `${String(closeHour).padStart(2, '0')}:00`;
  const isOpen = hour >= openHour && hour < closeHour;

  return {
    isOpen,
    label: isOpen ? `Открыто до ${closeStr}` : `Закрыто до ${openStr}`,
  };
}

/**
 * Индикатор статуса работы в реальном времени по московскому времени.
 */
export function LiveStatusBadge() {
  const [status, setStatus] = useState<StatusInfo>(() => computeStatus());

  useEffect(() => {
    const interval = window.setInterval(() => {
      setStatus(computeStatus());
    }, 60_000);
    return () => window.clearInterval(interval);
  }, []);

  return (
    <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/[0.04] border border-white/[0.09] backdrop-blur-xl text-[11px] font-medium text-[#d4c8ba] tabular-nums whitespace-nowrap">
      <span className="relative flex w-2 h-2 shrink-0" aria-hidden="true">
        <span
          className={`absolute inline-flex h-full w-full rounded-full opacity-75 motion-safe:animate-ping ${
            status.isOpen ? 'bg-emerald-400' : 'bg-[#d49860]'
          }`}
        />
        <span
          className={`relative inline-flex rounded-full h-2 w-2 ${
            status.isOpen ? 'bg-emerald-400' : 'bg-[#d49860]'
          }`}
        />
      </span>
      <span>{status.label}</span>
    </span>
  );
}
