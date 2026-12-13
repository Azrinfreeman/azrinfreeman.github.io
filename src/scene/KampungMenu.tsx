import { useEffect, useRef, useState, type ReactNode } from 'react';
import { Cross2Icon } from '@radix-ui/react-icons';
import { Dialog, Flex, IconButton } from '@radix-ui/themes';
import { SiteTheme } from '../components/SiteTheme';
import { PROFILE } from '../data/profile';
import type { ThemeMode } from '../types';
import { KampungViewer } from './KampungViewer';
import { KAMPUNG_SECTIONS, SECTION_HASHES, type KampungSection } from './kampungNavigation';
import type { KampungLighting } from './kampungScenery';
import './kampungMenu.css';

function sectionFromAddress(): KampungSection | null {
  const hash = window.location.hash;
  switch (hash) {
    case '#projects': return 'projects';
    case '#playground': return 'backend';
    case '#experience':
    case '#stack': return 'experience';
    case '#about':
    case '#contact': return 'about';
    default: return new URLSearchParams(window.location.search).has('category') ? 'projects' : null;
  }
}

export function KampungMenu({ theme, toggleTheme, renderSection, onAddressChange, dismissProject }: {
  theme: ThemeMode;
  toggleTheme: () => void;
  renderSection: (section: KampungSection) => ReactNode;
  onAddressChange: () => void;
  dismissProject?: () => void;
}) {
  const [activeSection, setActiveSection] = useState(sectionFromAddress);
  const [lastSection, setLastSection] = useState<KampungSection>(activeSection ?? 'projects');
  const opener = useRef<HTMLElement | null>(null);
  const active = KAMPUNG_SECTIONS.find(({ id }) => id === (activeSection ?? lastSection))!;

  useEffect(() => {
    function syncAddress() {
      onAddressChange();
      const section = sectionFromAddress();
      setActiveSection(section);
      if (section) {
        setLastSection(section);
      }
    }
    window.addEventListener('popstate', syncAddress);
    window.addEventListener('hashchange', syncAddress);
    return () => {
      window.removeEventListener('popstate', syncAddress);
      window.removeEventListener('hashchange', syncAddress);
    };
  }, [onAddressChange]);

  function openSection(section: KampungSection, trigger: HTMLElement) {
    opener.current = trigger;
    const url = new URL(window.location.href);
    url.hash = SECTION_HASHES[section];
    window.history.pushState({ ...window.history.state, kampungPanel: true }, '', url);
    setLastSection(section);
    setActiveSection(section);
  }

  function closeSection() {
    setActiveSection(null);
    if (window.history.state?.kampungPanel) {
      window.history.back();
      return;
    }
    const url = new URL(window.location.href);
    url.hash = '';
    url.searchParams.delete('category');
    window.history.replaceState(window.history.state, '', url);
  }

  function syncLighting(lighting: KampungLighting) {
    if ((lighting === 'day' && theme === 'dark') || (lighting === 'night' && theme === 'light')) {
      toggleTheme();
    }
  }

  return (
    <SiteTheme>
      <KampungViewer
        menu={{ name: PROFILE.name, resumeUrl: PROFILE.resumeUrl, openSection }}
        initialLighting={theme === 'dark' ? 'night' : 'day'}
        onLightingChange={syncLighting}
        paused={activeSection !== null}
      />
      <Dialog.Root open={activeSection !== null} onOpenChange={(open) => {
        if (!open && !dismissProject) {
          closeSection();
        }
      }}>
        <Dialog.Content
          className="kampung-drawer"
          maxWidth="unset"
          onOpenAutoFocus={() => {
            const hash = window.location.hash;
            if (hash === '#stack' || hash === '#contact') {
              requestAnimationFrame(() => document.getElementById(hash.slice(1))?.scrollIntoView());
            }
          }}
          onEscapeKeyDown={(event) => {
            if (dismissProject) {
              event.preventDefault();
              dismissProject();
            }
          }}
          onCloseAutoFocus={(event) => {
            event.preventDefault();
            const fallback = document.getElementById(`kampung-menu-${lastSection}`);
            const trigger = opener.current;
            if (trigger?.isConnected && !trigger.classList.contains('kampung-landmark') && trigger.getClientRects().length) {
              trigger.focus({ preventScroll: true });
            } else {
              fallback?.focus({ preventScroll: true });
            }
          }}
        >
          <Flex className="kampung-drawer-header" align="center" justify="between" gap="4">
            <Dialog.Title mb="0">{active.label}</Dialog.Title>
            <Dialog.Close>
              <IconButton type="button" variant="ghost" size="3" aria-label="Close portfolio panel">
                <Cross2Icon aria-hidden="true" />
              </IconButton>
            </Dialog.Close>
          </Flex>
          <Dialog.Description color="gray" mb="5">{active.description}</Dialog.Description>
          {renderSection(active.id)}
        </Dialog.Content>
      </Dialog.Root>
    </SiteTheme>
  );
}
