import { useEffect, useRef, useState } from 'react';
import { Play } from 'lucide-react';
import { AUDIENCE_PRESETS, PROFILE, PROJECTS } from '../data/portfolio';
import type { AudienceMode, ProjectItem } from '../types';
import { UnderlineTabs } from './UnderlineTabs';

interface HeroShowreelProps {
  audience: AudienceMode;
  onSelectAudience: (mode: AudienceMode) => void;
  onJumpToEdtech: () => void;
  onOpenProject: (project: ProjectItem) => void;
}

const REEL_PROJECTS = PROJECTS.filter((project) => project.featuredInReel);

export function HeroShowreel({
  audience,
  onSelectAudience,
  onJumpToEdtech,
  onOpenProject,
}: HeroShowreelProps) {
  const preset = AUDIENCE_PRESETS.find((item) => item.id === audience) ?? AUDIENCE_PRESETS[0];
  const [activeReelId, setActiveReelId] = useState(REEL_PROJECTS[0]?.id);
  const [playingSource, setPlayingSource] = useState<string | null>(null);
  const playerRef = useRef<HTMLVideoElement>(null);
  const activeProject = REEL_PROJECTS.find((project) => project.id === activeReelId) ?? REEL_PROJECTS[0];
  const secondaryIsExternal = preset.secondaryCtaHref.startsWith('http');

  useEffect(() => {
    if (playingSource) {
      playerRef.current?.focus({ preventScroll: true });
    }
  }, [playingSource]);

  const handleSelectReel = (id: string) => {
    setActiveReelId(id);
    setPlayingSource(null);
  };

  return (
    <section id="top" className="hero-section divider border-b">
      <div className="page-width page-section grid items-start gap-10 lg:grid-cols-[5fr_7fr] lg:gap-12 xl:gap-16">
        <div>
          <p className="supporting-text mb-4 text-sm font-semibold">{PROFILE.location}</p>

          <div className="hero-enter-1 mb-6">
            <UnderlineTabs
              label="Switch the page focus"
              items={AUDIENCE_PRESETS.map((item) => ({ id: item.id, label: item.label }))}
              activeId={audience}
              onSelect={onSelectAudience}
            />
          </div>

          <div aria-hidden="true" className="headline-stack hero-enter-1 hero-title max-w-xl">
            {AUDIENCE_PRESETS.map((item) => (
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
            {preset.primaryCtaAction === 'estimate' && (
              <a href="#estimate" className="button button-primary">{preset.primaryCtaLabel}</a>
            )}
            {preset.primaryCtaAction === 'edtech' && (
              <button type="button" onClick={onJumpToEdtech} className="button button-primary">
                {preset.primaryCtaLabel}
              </button>
            )}
            {preset.primaryCtaAction === 'resume' && (
              <a href={PROFILE.resumeUrl} target="_blank" rel="noopener noreferrer" className="button button-primary">
                {preset.primaryCtaLabel}
              </a>
            )}
            <a
              href={preset.secondaryCtaHref}
              target={secondaryIsExternal ? '_blank' : undefined}
              rel={secondaryIsExternal ? 'noopener noreferrer' : undefined}
              className="text-link"
            >
              {preset.secondaryCtaLabel}
            </a>
          </div>
        </div>

        {activeProject && (
          <section aria-label="Project demos" className="hero-enter-reel min-w-0 px-1 lg:mt-3">
            <div className="hero-reel media-stage relative aspect-video overflow-hidden">
              {playingSource ? (
                <video
                  key={playingSource}
                  ref={playerRef}
                  src={playingSource}
                  poster={activeProject.posterUrl}
                  aria-label={`${activeProject.title} video demo`}
                  controls
                  autoPlay
                  playsInline
                  className="h-full w-full rounded-[inherit] object-contain"
                />
              ) : (
                <>
                  {activeProject.posterUrl && (
                    <img src={activeProject.posterUrl} alt="" className="h-full w-full rounded-[inherit] object-cover" />
                  )}
                  {activeProject.videoUrl && (
                    <button
                      type="button"
                      aria-label={`Play demo for ${activeProject.title}`}
                      onClick={() => setPlayingSource(activeProject.videoUrl ?? null)}
                      className="button button-primary absolute bottom-3 left-3"
                    >
                      <Play size={16} aria-hidden="true" /> Play demo
                    </button>
                  )}
                </>
              )}
            </div>
            <div className="grid gap-1 pt-3">
              <h2 className="text-base font-bold">{activeProject.title}</h2>
              <p className="supporting-text text-sm leading-relaxed">{activeProject.tagline}</p>
              {activeProject.disclosureNote && (
                <p className="supporting-text mt-1 text-sm">{activeProject.disclosureNote}</p>
              )}
              <div className="divider mt-2 flex flex-wrap gap-x-4 border-t pt-1">
                <button
                  type="button"
                  onClick={() => {
                    setPlayingSource(null);
                    onOpenProject(activeProject);
                  }}
                  className="text-link"
                >
                  View case study
                </button>
                {activeProject.loopVideoUrl && (
                  <button type="button" className="text-link" onClick={() => setPlayingSource(activeProject.loopVideoUrl ?? null)}>
                    Play short teaser
                  </button>
                )}
              </div>
            </div>
            <div className="mt-5">
              <UnderlineTabs
                label="Select demo project"
                items={REEL_PROJECTS.map((project) => ({ id: project.id, label: project.reelLabel ?? project.title }))}
                activeId={activeProject.id}
                onSelect={handleSelectReel}
              />
            </div>
          </section>
        )}
      </div>
    </section>
  );
}
