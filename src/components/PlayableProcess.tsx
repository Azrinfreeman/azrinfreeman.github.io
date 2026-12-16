import { useState, type KeyboardEvent } from 'react';
import { ArrowLeftIcon, ArrowRightIcon } from '@radix-ui/react-icons';
import { OPINIONS, PROCESS_STEPS } from '../data/portfolio';
import { Ketupat } from './motifs/Ketupat';

export function HowIBuild() {
  return (
    <section className="process" id="process" tabIndex={-1} aria-labelledby="process-title">
      <h2 id="process-title">How I build</h2>
      <ol>
        {PROCESS_STEPS.map((step, index) => (
          <li key={step.title}>
            <Ketupat />
            <span className="step-number" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
            <h3>{step.title}</h3>
            <p>{step.body}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}

export function HowIWork() {
  const [index, setIndex] = useState(0);
  function move(by: number) {
    setIndex((index + by + OPINIONS.length) % OPINIONS.length);
  }

  function onKeyDown(event: KeyboardEvent<HTMLElement>) {
    if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) {
      return;
    }
    if (event.key === 'ArrowLeft') {
      event.preventDefault();
      move(-1);
    } else if (event.key === 'ArrowRight') {
      event.preventDefault();
      move(1);
    }
  }

  return (
    <section className="kind-words" id="how-i-work" tabIndex={-1} aria-labelledby="how-i-work-title"
      aria-roledescription="carousel" onKeyDown={onKeyDown}>
      <h2 id="how-i-work-title">How I work</h2>
      <div className="paper">
        <div className="paper-stack" aria-live="polite">
          {OPINIONS.map((text, position) => (
            <div className="opinion" key={text} data-active={position === index}>
              <p>{text}</p>
            </div>
          ))}
        </div>
      </div>
      {OPINIONS.length > 1 && (
        <div className="paper-controls">
          <button className="glass" onClick={() => move(-1)} aria-label="Previous opinion">
            <ArrowLeftIcon aria-hidden="true" />
          </button>
          <span>{index + 1} / {OPINIONS.length}</span>
          <button className="glass" onClick={() => move(1)} aria-label="Next opinion">
            <ArrowRightIcon aria-hidden="true" />
          </button>
        </div>
      )}
    </section>
  );
}
