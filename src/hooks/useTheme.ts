import { useCallback, useState } from 'react';
import type { ThemeMode } from '../types';

function readInitialTheme(): ThemeMode {
  return document.documentElement.classList.contains('dark') ? 'dark' : 'light';
}

function applyTheme(nextTheme: ThemeMode) {
  document.documentElement.classList.toggle('dark', nextTheme === 'dark');
  const themeColor = document.querySelector<HTMLMetaElement>('meta[name="theme-color"]');
  if (themeColor) {
    themeColor.content = getComputedStyle(document.documentElement).getPropertyValue('--bg-canvas').trim();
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
