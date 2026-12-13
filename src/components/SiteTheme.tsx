import type { ReactNode } from 'react';
import { Theme } from '@radix-ui/themes';
import type { ThemeMode } from '../types';

interface SiteThemeProps {
  children: ReactNode;
  playableTheme?: ThemeMode;
}

/** Root Radix Themes configuration inherited across both pages and portals. */
export function SiteTheme({ children, playableTheme }: SiteThemeProps) {
  return (
    <Theme
      accentColor={playableTheme === 'dark' ? 'amber' : 'teal'}
      grayColor="sage"
      radius="medium"
      scaling="100%"
      panelBackground="solid"
    >
      {children}
    </Theme>
  );
}
