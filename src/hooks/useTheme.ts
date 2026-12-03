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
    const themeRoot = document.querySelector('.radix-themes') ?? root;
    const computedBg = getComputedStyle(themeRoot).getPropertyValue('--color-background').trim();
    if (computedBg) {
      themeColor.content = computedBg;
    } else {
      themeColor.content = nextTheme === 'dark' ? '#111210' : '#ffffff';
    }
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
