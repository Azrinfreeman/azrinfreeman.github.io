import { useEffect, useState, type MouseEvent } from 'react';
import { Wau } from './motifs/Wau';

interface BackToTopProps {
  onNavigate: (event: MouseEvent<HTMLAnchorElement>) => void;
}

export function BackToTop({ onNavigate }: BackToTopProps) {
  const [shown, setShown] = useState(false);
  useEffect(() => {
    function update() {
      setShown(window.scrollY > window.innerHeight);
    }
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, []);

  function goUp(event: MouseEvent<HTMLAnchorElement>) {
    onNavigate(event);
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) {
      return;
    }
    // This link unmounts at the top, so hand focus to the header first.
    event.preventDefault();
    document.querySelector<HTMLElement>('.portfolio-header .identity')?.focus({ preventScroll: true });
    window.scrollTo(0, 0);
  }

  if (!shown) {
    return null;
  }
  return (
    <a className="back-to-top" href="#top" onClick={goUp}>
      <span className="glass label">Back to top</span>
      <span className="glass medallion"><Wau /></span>
    </a>
  );
}
