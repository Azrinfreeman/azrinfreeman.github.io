import { useEffect } from 'react';

const tints = [
  ['projects', 'santan'],
  ['playground', 'pandan'],
  ['process', 'krim'],
  ['experience', 'kunyit'],
  ['about', 'blush'],
  ['testimonials', 'pandan'],
] as const;

/** Marks <body> with the tint of the section being read. shell.css maps it to a colour. */
export function useSectionTint() {
  useEffect(() => {
    let frame = 0;
    function update() {
      frame = 0;
      let tint: string = tints[0][1];
      for (const [id, name] of tints) {
        const section = document.getElementById(id);
        if (section && section.getBoundingClientRect().top <= window.innerHeight * 0.45) {
          tint = name;
        }
      }
      document.body.dataset.tint = tint;
    }
    function schedule() {
      if (!frame) {
        frame = requestAnimationFrame(update);
      }
    }
    const observer = new ResizeObserver(schedule);
    observer.observe(document.body);
    window.addEventListener('scroll', schedule, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', schedule);
      cancelAnimationFrame(frame);
      delete document.body.dataset.tint;
    };
  }, []);
}
