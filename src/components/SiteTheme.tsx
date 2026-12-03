import type { ReactNode } from 'react';
import { Theme } from '@radix-ui/themes';

interface SiteThemeProps {
  children: ReactNode;
}

/** Root Radix Themes configuration inherited across both pages and portals. */
export function SiteTheme({ children }: SiteThemeProps) {
  return (
    <Theme
      accentColor="teal"
      grayColor="sage"
      radius="medium"
      scaling="100%"
      panelBackground="solid"
    >
      {children}
    </Theme>
  );
}
