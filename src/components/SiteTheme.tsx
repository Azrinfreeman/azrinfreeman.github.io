import type { ReactNode } from 'react';
import { Theme } from '@radix-ui/themes';
import type { ThemeMode } from '../types';

interface SiteThemeProps {
  children: ReactNode;
  playableTheme?: ThemeMode;
  look?: 'senja';
}

/** Root Radix Themes configuration inherited across both pages and portals. */
export function SiteTheme({ children, playableTheme, look }: SiteThemeProps) {
  const senja = look === 'senja';
  const dayAccent = senja ? 'crimson' : 'teal';
  return (
    <Theme
      accentColor={playableTheme === 'dark' ? 'amber' : dayAccent}
      grayColor={senja ? 'mauve' : 'sage'}
      radius={senja ? 'large' : 'medium'}
      scaling="100%"
      panelBackground={senja ? 'translucent' : 'solid'}
    >
      {children}
    </Theme>
  );
}
