import { lazy, Suspense, useEffect, useRef } from 'react';
import { PROFILE } from '../data/profile';
import type { KampungSection } from '../scene/kampungNavigation';
import type { ThemeMode } from '../types';

const Yard = import.meta.env.DEV ? lazy(() => import('../scene/KampungViewer').then((module) => ({
  default: module.KampungViewer,
}))) : null;

interface TourProps {
  open: boolean;
  setOpen: (open: boolean) => void;
  theme: ThemeMode;
  stop: KampungSection | null;
  setStop: (section: KampungSection) => void;
}

export function PortfolioTour({ open, setOpen, theme, stop, setStop }: TourProps) {
  const dialog = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    function syncTour() {
      setOpen(Boolean(window.history.state?.tour));
    }
    window.addEventListener('popstate', syncTour);
    return () => window.removeEventListener('popstate', syncTour);
  }, [setOpen]);

  useEffect(() => {
    if (open) {
      dialog.current?.showModal();
      document.getElementById(`kampung-menu-${stop ?? 'projects'}`)?.focus();
    } else {
      dialog.current?.close();
    }
  }, [open, stop]);

  function openSection(section: KampungSection) {
    const destination = section === 'backend' ? 'replay' : section;
    const url = new URL(window.location.href);
    url.hash = destination;
    window.history.replaceState(null, '', url);
    setStop(section);
    setOpen(false);
    dialog.current?.close();
    requestAnimationFrame(() => {
      const target = document.getElementById(destination);
      target?.focus({ preventScroll: true });
      target?.scrollIntoView({ behavior: 'instant' });
    });
  }

  function backToPortfolio() {
    window.history.back();
  }

  return (
    <>
      <dialog ref={dialog} className="portfolio-tour" aria-label="Kampung tour" onCancel={(event) => {
        event.preventDefault();
        backToPortfolio();
      }}>
        {Yard && (open || stop) && (
          <Suspense fallback={<button onClick={backToPortfolio}>Back to portfolio</button>}>
            <Yard
              menu={{ name: PROFILE.name, resumeUrl: PROFILE.resumeUrl, openSection, backToPortfolio }}
              initialLighting={theme === 'dark' ? 'night' : 'day'}
              paused={!open}
            />
          </Suspense>
        )}
      </dialog>
    </>
  );
}
