import { HIRE_AUDIENCE_PRESETS, PROFILE } from '../data/hire';
import type { AudienceMode } from '../types';
import { UnderlineTabs } from './UnderlineTabs';

interface HireHeroProps {
  audience: AudienceMode;
  onSelectAudience: (mode: AudienceMode) => void;
}

export function HireHero({ audience, onSelectAudience }: HireHeroProps) {
  const preset = HIRE_AUDIENCE_PRESETS.find((item) => item.id === audience) ?? HIRE_AUDIENCE_PRESETS[0];
  const secondaryIsExternal = preset.secondaryCtaHref.startsWith('http');

  return (
    <section id="top" className="hero-section divider border-b">
      <div className="page-width page-section">
        <p className="supporting-text mb-4 text-sm font-semibold">{PROFILE.location}</p>

        <div className="hero-enter-1 mb-6">
          <UnderlineTabs
            label="Switch the page focus"
            items={HIRE_AUDIENCE_PRESETS.map((item) => ({ id: item.id, label: item.label }))}
            activeId={audience}
            onSelect={onSelectAudience}
          />
        </div>

        <div aria-hidden="true" className="headline-stack hero-enter-1 hero-title max-w-xl">
          {HIRE_AUDIENCE_PRESETS.map((item) => (
            <span key={item.id} data-active={item.id === audience}>
              {item.headline}
            </span>
          ))}
        </div>
        <h1 className="sr-only">{preset.headline}</h1>
        <p className="hero-enter-2 mt-5 max-w-[46ch] leading-relaxed sm:text-lg">{preset.subcopy}</p>

        <ul className="hero-enter-2 supporting-text mt-5 list-disc space-y-1 pl-5 text-sm">
          {preset.highlightPoints.map((point) => <li key={point}>{point}</li>)}
        </ul>

        <div className="hero-enter-3 mt-6 flex flex-wrap items-center gap-x-4 gap-y-2">
          <a href="#estimate" className="button button-primary">{preset.primaryCtaLabel}</a>
          <a
            href={preset.secondaryCtaHref}
            target={secondaryIsExternal ? '_blank' : undefined}
            rel={secondaryIsExternal ? 'noopener noreferrer' : undefined}
            className="text-link"
          >
            {preset.secondaryCtaLabel}
          </a>
        </div>

        <p className="supporting-text hero-enter-3 mt-4 text-sm">
          Want to see the work itself? <a href="/#projects" className="text-link">View the full portfolio</a>.
        </p>
      </div>
    </section>
  );
}
