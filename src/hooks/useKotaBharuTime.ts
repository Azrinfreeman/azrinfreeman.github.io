import { useEffect, useState } from 'react';

export interface KotaBharuTime {
  greeting: string;
  time: string;
}

function readKotaBharuTime(): KotaBharuTime | null {
  try {
    const now = new Date();
    const timeFormatter = new Intl.DateTimeFormat('en-MY', {
      timeZone: 'Asia/Kuala_Lumpur',
      hour: 'numeric',
      minute: '2-digit',
      hour12: true,
    });
    const hourFormatter = new Intl.DateTimeFormat('en-MY', {
      timeZone: 'Asia/Kuala_Lumpur',
      hour: 'numeric',
      hourCycle: 'h23',
    });
    const hourPart = hourFormatter.formatToParts(now).find((part) => part.type === 'hour');
    const hour = hourPart ? Number.parseInt(hourPart.value, 10) : Number.NaN;
    if (Number.isNaN(hour)) {
      return null;
    }

    let greeting = 'Selamat malam';
    if (hour >= 5 && hour < 12) {
      greeting = 'Selamat pagi';
    } else if (hour >= 12 && hour < 15) {
      greeting = 'Selamat tengah hari';
    } else if (hour >= 15 && hour < 19) {
      greeting = 'Selamat petang';
    }

    return {
      greeting,
      time: timeFormatter.format(now),
    };
  } catch {
    return null;
  }
}

export function useKotaBharuTime() {
  const [clock, setClock] = useState<KotaBharuTime | null>(readKotaBharuTime);

  useEffect(() => {
    function sync() {
      setClock(readKotaBharuTime());
    }
    function handleVisibility() {
      if (document.visibilityState === 'visible') {
        sync();
      }
    }

    const timer = window.setInterval(sync, 60000);
    document.addEventListener('visibilitychange', handleVisibility);
    return () => {
      window.clearInterval(timer);
      document.removeEventListener('visibilitychange', handleVisibility);
    };
  }, []);

  return clock;
}
