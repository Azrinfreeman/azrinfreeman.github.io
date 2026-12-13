import { useEffect, useState } from 'react';
import type { ProjectItem } from '../types';

interface DemoSession {
  project: ProjectItem;
  origin: 'hero' | 'catalogue';
  trigger: HTMLElement;
  top: number;
  filterUrl?: string;
}

function confirmExit() {
  return window.confirm('End the demo? Unsaved progress may be lost.');
}

function restoreLaunch(session: DemoSession) {
  let target: HTMLElement | null = session.trigger;
  if (!target.isConnected || !target.getClientRects().length) {
    if (session.origin === 'hero') {
      const launch = session.project.mobileOk ? '.mobile-game .primary' : '.actions .primary';
      target = document.querySelector<HTMLElement>(`.showcase ${launch}`)
        ?? document.querySelector('.showcase .choices [aria-pressed="true"]');
    } else {
      const row = document.querySelector(`[data-row="${session.project.id}"]`);
      target = row?.querySelector<HTMLElement>('.launch:not([hidden])')
        ?? row?.querySelector<HTMLElement>('.details')
        ?? document.getElementById('projects');
    }
    target ??= document.getElementById('projects');
  }
  if (!target) {
    return;
  }
  if (target.id === 'projects') {
    target.focus({ preventScroll: true });
    target.scrollIntoView({ behavior: 'instant' });
    return;
  }
  const top = Math.max(16, Math.min(session.top, window.innerHeight - target.offsetHeight - 16));
  target.focus({ preventScroll: true });
  window.scrollBy({ top: target.getBoundingClientRect().top - top, behavior: 'instant' });
}

export function useDemoSession() {
  const [session, setSession] = useState<DemoSession | null>(null);

  function start(project: ProjectItem, trigger: HTMLElement, origin: DemoSession['origin']) {
    if (session && !confirmExit()) {
      return false;
    }
    // Switching players reuses the entry. Forward and refresh never start a demo.
    if (window.history.state?.study) {
      // The catalogue is already one Back away when launching from a local study.
      window.history.replaceState({ demo: true }, '', window.location.href);
    } else if (!session) {
      window.history.pushState({ demo: true }, '', window.location.href);
    }
    setSession({
      project,
      origin,
      trigger,
      top: trigger.getBoundingClientRect().top,
    });
    return true;
  }

  function leaveGame(restore: boolean) {
    if (!session) {
      return true;
    }
    if (restore) {
      window.history.back();
      return true;
    }
    if (!confirmExit()) {
      return false;
    }
    window.history.replaceState(null, '', window.location.href);
    setSession(null);
    return true;
  }

  function applyFilter(url: URL) {
    window.history.replaceState(window.history.state, '', url);
    if (session) {
      setSession({ ...session, filterUrl: url.href });
    }
  }

  useEffect(() => {
    if (!session) {
      return;
    }
    const current = session;
    const currentUrl = window.location.href;
    const previous = window.history.scrollRestoration;
    window.history.scrollRestoration = 'manual';

    function back() {
      if (!confirmExit()) {
        window.history.pushState({ demo: true }, '', currentUrl);
        requestAnimationFrame(() => document.querySelector('.inline-demo')?.scrollIntoView());
        return;
      }
      // Preserve filters chosen during play before the catalogue reads the Back destination.
      if (current.filterUrl) {
        window.history.replaceState(null, '', current.filterUrl);
      }
      setSession(null);
      requestAnimationFrame(() => restoreLaunch(current));
    }

    function escape(event: KeyboardEvent) {
      if (event.key === 'Escape' && !event.repeat && !document.fullscreenElement && !event.defaultPrevented) {
        window.history.back();
      }
    }

    window.addEventListener('popstate', back, true);
    window.addEventListener('keydown', escape);
    return () => {
      window.history.scrollRestoration = previous;
      window.removeEventListener('popstate', back, true);
      window.removeEventListener('keydown', escape);
    };
  }, [session]);

  return { session, start, leaveGame, applyFilter };
}
