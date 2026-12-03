import { useCallback, useState } from 'react';
import type { ThemeMode } from '../types';

function readInitialTheme(): ThemeMode {
  return document.documentElement.classList.contains('dark') ? 'dark' : 'light';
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

  const toggleTheme = useCallback(() => {
    const nextTheme: ThemeMode = theme === 'dark' ? 'light' : 'dark';
    applyTheme(nextTheme);
    setTheme(nextTheme);
  }, [theme]);

  return { theme, toggleTheme };
}
