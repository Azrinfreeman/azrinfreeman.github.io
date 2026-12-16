import { useEffect, useRef } from 'react';

const labels = {
  view: ['LIHAT', 'view'],
  open: ['BUKA', 'open'],
} as const;

function modeFor(target: Element) {
  if (target.closest('iframe, video, input, select, textarea')) {
    return 'hidden';
  }
  if (target.closest('[data-cursor="view"]')) {
    return 'view';
  }
  if (target.closest('a[target="_blank"]')) {
    return 'open';
  }
  return 'ring';
}

/** A dotted ring that follows the mouse and names what a click will do. Decorative only. */
export function KampungCursor() {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const cursor = root.current;
    if (!cursor) {
      return;
    }
    const allowed = window.matchMedia('(pointer: fine) and (prefers-reduced-motion: no-preference)');
    const word = cursor.querySelector('b');
    const gloss = cursor.querySelector('small');

    function hide() {
      cursor?.setAttribute('data-mode', 'hidden');
    }

    function move(event: PointerEvent) {
      if (!cursor || !allowed.matches || event.pointerType !== 'mouse' || !(event.target instanceof Element)) {
        hide();
        return;
      }
      cursor.style.translate = `${event.clientX}px ${event.clientY}px`;
      const mode = modeFor(event.target);
      if ((mode === 'view' || mode === 'open') && word && gloss) {
        word.textContent = labels[mode][0];
        gloss.textContent = labels[mode][1];
      }
      cursor.setAttribute('data-mode', mode);
    }

    const page = document.documentElement;
    document.addEventListener('pointermove', move, { passive: true });
    page.addEventListener('pointerleave', hide);
    window.addEventListener('blur', hide);
    window.addEventListener('scroll', hide, { passive: true });
    allowed.addEventListener('change', hide);
    return () => {
      document.removeEventListener('pointermove', move);
      page.removeEventListener('pointerleave', hide);
      window.removeEventListener('blur', hide);
      window.removeEventListener('scroll', hide);
      allowed.removeEventListener('change', hide);
    };
  }, []);

  return (
    <div ref={root} className="kampung-cursor" data-mode="hidden" aria-hidden="true">
      <span>
        <b />
        <small />
      </span>
    </div>
  );
}
