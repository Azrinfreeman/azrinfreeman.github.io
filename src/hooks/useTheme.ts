import { useCallback, useState } from 'react';
import type { ThemeMode } from '../types';

export type SkyMode = 'day' | 'petang' | 'night';

function readInitialTheme(): ThemeMode {
  return document.documentElement.classList.contains('dark') ? 'dark' : 'light';
}

function readInitialSky(initialTheme: ThemeMode): SkyMode {
  if (initialTheme === 'light') {
    return 'day';
  }
  try {
    if (localStorage.getItem('sky') === 'petang') {
      return 'petang';
    }
  } catch {
    // Default to night sky when browser storage is unavailable.
  }
  return 'night';
}

function writeSkyStorage(nextSky: SkyMode) {
  try {
    localStorage.setItem('sky', nextSky);
  } catch {
    // The current page can still switch sky modes without browser storage.
  }
}

function applyTheme(nextTheme: ThemeMode) {
  const root = document.documentElement;
  root.classList.toggle('dark', nextTheme === 'dark');
  root.classList.toggle('light', nextTheme === 'light');
  root.style.colorScheme = nextTheme;

  const themeColor = document.querySelector<HTMLMetaElement>('meta[name="theme-color"]');
  if (themeColor) {
    // Radix sage --color-background as sRGB hex. The meta tag needs a plain colour, and
    // index.html and hire/index.html set the same values before first paint.
    themeColor.content = nextTheme === 'dark' ? '#101211' : '#ffffff';
  }

  try {
    localStorage.setItem('theme', nextTheme);
  } catch {
    // The current page can still switch themes without browser storage.
  }
}

export function useTheme() {
  const [theme, setTheme] = useState<ThemeMode>(readInitialTheme);
  const [sky, setSky] = useState<SkyMode>(() => readInitialSky(readInitialTheme()));

  const toggleTheme = useCallback(() => {
    const nextTheme: ThemeMode = theme === 'dark' ? 'light' : 'dark';
    const nextSky: SkyMode = nextTheme === 'light' ? 'day' : 'night';
    applyTheme(nextTheme);
    writeSkyStorage(nextSky);
    setTheme(nextTheme);
    setSky(nextSky);
  }, [theme]);

  const cycleSky = useCallback(() => {
    let nextSky: SkyMode = 'day';
    if (sky === 'day') {
      nextSky = 'petang';
    } else if (sky === 'petang') {
      nextSky = 'night';
    }
    const nextTheme: ThemeMode = nextSky === 'day' ? 'light' : 'dark';
    applyTheme(nextTheme);
    writeSkyStorage(nextSky);
    setTheme(nextTheme);
    setSky(nextSky);
    return nextSky;
  }, [sky]);

  return { theme, toggleTheme, sky, cycleSky };
}
