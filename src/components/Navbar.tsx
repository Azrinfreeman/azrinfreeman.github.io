import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { PROFILE } from '../data/portfolio';
import type { ThemeMode } from '../types';

interface NavbarProps {
  theme: ThemeMode;
  onToggleTheme: () => void;
}

const NAV_LINKS = [
  { href: '#projects', label: 'Projects' },
  { href: '#playground', label: 'Playground' },
  { href: '#services', label: 'Services' },
  { href: '#process', label: 'How I work' },
  { href: '#contact', label: 'Contact' },
];

export function Navbar({ theme, onToggleTheme }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string | null>(null);
  const isDark = theme === 'dark';

  useEffect(() => {
    const sections = NAV_LINKS.map((link) => document.getElementById(link.href.slice(1))).filter(
      (element): element is HTMLElement => element !== null,
    );
    if (sections.length === 0) return;
    const observer = new IntersectionObserver(
      (entries) => {
        const topVisible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0];
        if (topVisible) setActiveSection(topVisible.target.id);
      },
      { rootMargin: '-15% 0px -55% 0px' },
    );
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return (
    <header className="divider sticky top-0 z-20 border-b bg-[var(--bg-canvas)]">
      <div className="page-width flex min-h-16 items-center justify-between gap-3">
        <a href="#top" className="inline-flex min-h-11 items-center gap-2 whitespace-nowrap font-bold">
          <span aria-hidden="true" className="grid size-7 place-items-center rounded-full bg-[var(--accent-fill)] font-display text-[var(--accent-on)]">A</span>
          {PROFILE.name}
        </a>

        <nav aria-label="Primary" className="hidden items-center gap-6 lg:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              data-active={activeSection === link.href.slice(1)}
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
          <a href="#estimate" className="button button-primary hidden whitespace-nowrap lg:inline-flex">Estimate a project</a>
        </div>
      </div>

      <nav
        id="mobile-navigation"
        aria-label="Mobile navigation"
        hidden={!menuOpen}
        className="divider border-t bg-[var(--bg-surface)] lg:hidden"
      >
        <div className="page-width py-2">
          {[...NAV_LINKS, { href: '#estimate', label: 'Estimate a project' }].map((link) => (
            <a
              key={link.href}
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
