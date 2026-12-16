import type { MouseEvent } from 'react';
import { useSectionNav } from '../hooks/useSectionNav';
import { Ketupat } from './motifs/Ketupat';

const sections: [string, string][] = [
  ['featured', 'Featured'],
  ['projects', 'Selected work'],
  ['replay', 'Backend lab'],
  ['process', 'How I build'],
  ['experience', 'Experience'],
  ['about', 'About'],
  ['how-i-work', 'How I work'],
  ['contact', 'Contact'],
];

interface SectionMapProps {
  onNavigate: (event: MouseEvent<HTMLAnchorElement>) => void;
}

export function SectionMap({ onNavigate }: SectionMapProps) {
  const nav = useSectionNav();
  return (
    <aside className="section-map">
      <nav ref={nav} className="glass" aria-label="On this page">
        <p><Ketupat /> On this page</p>
        <ol>
          {sections.map(([id, label], index) => (
            <li key={id}>
              <a href={`#${id}`} onClick={onNavigate}>
                <span aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
                {label}
              </a>
            </li>
          ))}
        </ol>
      </nav>
    </aside>
  );
}
