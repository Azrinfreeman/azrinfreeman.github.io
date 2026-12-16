import { useState, type KeyboardEvent } from 'react';
import { ArrowLeftIcon, ArrowRightIcon } from '@radix-ui/react-icons';
import { PROCESS_STEPS, TESTIMONIALS, TESTIMONIAL_DRAFTS } from '../data/portfolio';
import { Ketupat } from './motifs/Ketupat';

// Drafts show in `npm run dev` only. Production builds drop them from the bundle.
const quotes = import.meta.env.DEV && TESTIMONIALS.length === 0 ? TESTIMONIAL_DRAFTS : TESTIMONIALS;

export const hasTestimonials = quotes.length > 0;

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

export function TestimonialsStack() {
  const [index, setIndex] = useState(0);
  if (!hasTestimonials) {
    return null;
  }

  function move(by: number) {
    setIndex((index + by + quotes.length) % quotes.length);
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
    <section className="kind-words" id="testimonials" tabIndex={-1} aria-labelledby="testimonials-title"
      aria-roledescription="carousel" onKeyDown={onKeyDown}>
      <h2 id="testimonials-title">Kind words</h2>
      {import.meta.env.DEV && TESTIMONIALS.length === 0 && (
        <p className="draft-note">Draft quotes. Only visible on your computer until real ones are added.</p>
      )}
      <div className="paper">
        <div className="paper-stack" aria-live="polite">
          {quotes.map((item, position) => (
            <figure key={item.id} data-active={position === index}>
              <blockquote><p>{item.quote}</p></blockquote>
              <figcaption>
                <strong>{item.name}</strong>
                <span>{item.role}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
      {quotes.length > 1 && (
        <div className="paper-controls">
          <button className="glass" onClick={() => move(-1)} aria-label="Previous quote">
            <ArrowLeftIcon aria-hidden="true" />
          </button>
          <span>{index + 1} / {quotes.length}</span>
          <button className="glass" onClick={() => move(1)} aria-label="Next quote">
            <ArrowRightIcon aria-hidden="true" />
          </button>
        </div>
      )}
    </section>
  );
}
