import { useEffect } from 'react';

const targets = [
  '.catalogue > header',
  '.selected-work > article',
  '.playable-lab',
  '.process h2',
  '.process li',
  '.journey > header',
  '.rope article',
  '.skills h2',
  '.tiles',
  '.toolbelt',
  '.education h2',
  '.courses > div',
  '.about-band > *',
  '.kind-words h2',
  '.paper',
  '.contact-headline',
  '.contact-pills',
].join(', ');

/**
 * Fades sections in from a blur as they scroll into view. Only elements that start below
 * the screen are hidden, so nothing flashes on load and nothing depends on this to be read.
 */
export function useScrollReveal() {
  useEffect(() => {
    const motion = window.matchMedia('(prefers-reduced-motion: no-preference)');
    let observer: IntersectionObserver | null = null;

    function stop() {
      observer?.disconnect();
      observer = null;
      for (const element of document.querySelectorAll('[data-reveal]')) {
        element.removeAttribute('data-reveal');
      }
    }

    function start() {
      stop();
      if (!motion.matches) {
        return;
      }
      observer = new IntersectionObserver((entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) {
            continue;
          }
          observer?.unobserve(entry.target);
          entry.target.removeAttribute('data-reveal');
          if (entry.boundingClientRect.bottom <= 0) {
            continue;
          }
          // A one-off animation leaves no filter or transition behind on the element.
          entry.target.animate(
            [{ opacity: 0, filter: 'blur(8px)', translate: '0 12px' }, {}],
            { duration: 600, easing: 'cubic-bezier(.2, .7, .2, 1)' },
          );
        }
        // The top margin counts anything already scrolled past, so a jump or a fast flick
        // can't leave sections hidden above the screen.
      }, { rootMargin: '100000px 0px 0px' });
      for (const element of document.querySelectorAll(targets)) {
        if (element.getBoundingClientRect().top > window.innerHeight) {
          element.setAttribute('data-reveal', '');
          observer.observe(element);
        }
      }
    }

    start();
    motion.addEventListener('change', start);
    return () => {
      motion.removeEventListener('change', start);
      stop();
    };
  }, []);
}
