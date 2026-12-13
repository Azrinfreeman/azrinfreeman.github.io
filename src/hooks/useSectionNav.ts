import { useEffect, useRef } from 'react';

// Keep the current section independent of the URL, which also stores project filters.
export function useSectionNav() {
  const nav = useRef<HTMLElement>(null);

  useEffect(() => {
    const links = nav.current?.querySelectorAll<HTMLAnchorElement>('a[href^="#"]');
    if (!links) {
      return;
    }
    let current: HTMLAnchorElement | undefined;
    let frame = 0;

    function update() {
      frame = 0;
      const atEnd = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
      const threshold = Math.max(120, window.innerHeight * 0.28);
      let next: HTMLAnchorElement | undefined;
      for (const link of links ?? []) {
        const section = document.getElementById(link.hash.slice(1));
        if (section && (atEnd || section.getBoundingClientRect().top <= threshold)) {
          next = link;
        }
      }
      if (current !== next) {
        current?.removeAttribute('aria-current');
        next?.setAttribute('aria-current', 'location');
        current = next;
      }
    }

    function schedule() {
      if (!frame) {
        frame = requestAnimationFrame(update);
      }
    }

    const observer = new ResizeObserver(schedule);
    observer.observe(document.body);
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      cancelAnimationFrame(frame);
      current?.removeAttribute('aria-current');
    };
  }, []);

  return nav;
}
