import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { PROFILE } from '../data/profile';
import type { ThemeMode } from '../types';

export interface NavbarLink {
  href: string;
  label: string;
}

export interface NavbarCta {
  href: string;
  label: string;
}

interface NavbarProps {
  theme: ThemeMode;
  onToggleTheme: () => void;
  brandHref?: string;
  links: NavbarLink[];
  cta?: NavbarCta;
}

export function Navbar({ theme, onToggleTheme, brandHref = '#top', links, cta }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string | null>(null);
  const isDark = theme === 'dark';

  useEffect(() => {
    const inPageLinks = links
      .filter((link) => link.href.startsWith('#'))
      .map((link) => document.getElementById(link.href.slice(1)))
      .filter((element): element is HTMLElement => element !== null);
    if (inPageLinks.length === 0) return;
    const observer = new IntersectionObserver(
      (entries) => {
        const topVisible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0];
        if (topVisible) setActiveSection(topVisible.target.id);
      },
      { rootMargin: '-15% 0px -55% 0px' },
    );
    inPageLinks.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [links]);

  const mobileLinks: NavbarLink[] =
    cta && !links.some((link) => link.href === cta.href) ? [...links, cta] : [...links];

  return (
    <header className="divider sticky top-0 z-20 border-b bg-[var(--bg-canvas)]">
      <div className="page-width flex min-h-16 items-center justify-between gap-3">
        <a href={brandHref} className="inline-flex min-h-11 items-center gap-2 whitespace-nowrap font-bold">
          <span aria-hidden="true" className="grid size-7 place-items-center rounded-full bg-[var(--accent-fill)] font-display text-[var(--accent-on)]">A</span>
          {PROFILE.name}
        </a>

        <nav aria-label="Primary" className="hidden items-center gap-6 lg:flex">
          {links.map((link) => (
            <a
              key={`${link.href}-${link.label}`}
              href={link.href}
              data-active={link.href.startsWith('#') && activeSection === link.href.slice(1)}
              className="nav-link inline-flex min-h-11 items-center whitespace-nowrap text-sm font-semibold"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onToggleTheme}
            role="switch"
            aria-label="Dark mode"
            aria-checked={isDark}
            className="inline-flex min-h-11 items-center gap-1.5 px-1 text-sm font-semibold"
          >
            <span className="theme-track" aria-hidden="true" />
            <span>Dark mode</span>
          </button>
          <button
            type="button"
            onClick={() => setMenuOpen((previous) => !previous)}
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            className="button w-11 lg:hidden"
          >
            {menuOpen ? <X size={18} aria-hidden="true" /> : <Menu size={18} aria-hidden="true" />}
          </button>
          {cta && (
            <a href={cta.href} className="button button-primary hidden whitespace-nowrap lg:inline-flex">{cta.label}</a>
          )}
        </div>
      </div>

      <nav
        id="mobile-navigation"
        aria-label="Mobile navigation"
        hidden={!menuOpen}
        className="divider border-t bg-[var(--bg-surface)] lg:hidden"
      >
        <div className="page-width py-2">
          {mobileLinks.map((link) => (
            <a
              key={`${link.href}-${link.label}`}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="flex min-h-11 items-center text-sm font-medium hover:underline"
            >
              {link.label}
            </a>
          ))}
        </div>
      </nav>
    </header>
  );
}
