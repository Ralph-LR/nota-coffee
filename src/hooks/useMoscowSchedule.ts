import { useEffect, useMemo, useState } from 'react';
import { SHOP_CONFIG } from '../shopConfig';

interface ClockTime {
  hour: number;
  minute: number;
}

export interface MoscowSchedule {
  isShopOpen: boolean;
  shopStatusLabel: string;
}

function getRealMoscowTime(timezone: string): ClockTime {
  try {
    const parts = new Intl.DateTimeFormat('en-GB', {
      timeZone: timezone,
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
    }).formatToParts(new Date());
    const rawHour = Number(parts.find((p) => p.type === 'hour')?.value ?? '12');
    const minute = Number(parts.find((p) => p.type === 'minute')?.value ?? '0');
    return { hour: rawHour === 24 ? 0 : rawHour, minute };
  } catch {
    const now = new Date();
    return { hour: now.getHours(), minute: now.getMinutes() };
  }
}

const formatHour = (h: number) => `${String(h).padStart(2, '0')}:00`;

/**
 * Автоматический статус работы кофейни по московскому времени (Europe/Moscow).
 * Часы работы берутся из SHOP_CONFIG.location (по умолчанию 08:00–22:00).
 */
export function useMoscowSchedule(): MoscowSchedule {
  const { openHour, closeHour, timezone } = SHOP_CONFIG.location;
  const [realTime, setRealTime] = useState<ClockTime>(() => getRealMoscowTime(timezone));

  useEffect(() => {
    const timer = window.setInterval(() => {
      setRealTime(getRealMoscowTime(timezone));
    }, 30_000);
    return () => window.clearInterval(timer);
  }, [timezone]);

  return useMemo(() => {
    const openStr = formatHour(openHour);
    const closeStr = formatHour(closeHour);
    const isShopOpen = realTime.hour >= openHour && realTime.hour < closeHour;

    return {
      isShopOpen,
      shopStatusLabel: isShopOpen ? `Открыто до ${closeStr}` : `Откроемся в ${openStr}`,
    };
  }, [realTime, openHour, closeHour]);
}
