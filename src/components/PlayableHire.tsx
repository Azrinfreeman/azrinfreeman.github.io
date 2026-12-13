import { candidate, portfolioHome, projectPath } from '../portfolioRoutes';
import { useEffect, useRef, useState, type ReactNode } from 'react';
import { ArrowRightIcon, MoonIcon, OpenInNewWindowIcon, SunIcon } from '@radix-ui/react-icons';
import { HIRE_AUDIENCE_PRESETS, PROFILE } from '../data/hire';
import { CASE_STUDIES } from '../data/overrides';
import { PROJECTS } from '../data/portfolio';
import { useSectionNav } from '../hooks/useSectionNav';
import type { AudienceMode, ThemeMode } from '../types';
import { ContactFooter } from './ContactFooter';
import { YardHorizon } from './YardHorizon';
import './playableHero.css';
import './playableBackground.css';
import './playableHire.css';

const samples = {
  client: { id: 'talentlink-job-portal-demo', title: 'Flutter apps and Laravel APIs' },
  researcher: { id: 'evergreen-ai-virtual-lab', title: 'Virtual labs and AR lessons' },
};

interface HireProps {
  audience: AudienceMode;
  onSelectAudience: (mode: AudienceMode) => void;
  theme: ThemeMode;
  toggleTheme: () => void;
  children: ReactNode;
}

export default function PlayableHire({ audience, onSelectAudience, theme, toggleTheme, children }: HireProps) {
  const preset = HIRE_AUDIENCE_PRESETS.find((item) => item.id === audience) ?? HIRE_AUDIENCE_PRESETS[0];
  const sample = samples[audience];
  const nav = useSectionNav();
  const project = PROJECTS.find((item) => item.id === sample.id);
  const study = CASE_STUDIES.find((item) => item.id === sample.id);
  const video = useRef<HTMLVideoElement>(null);
  const [failedVideo, setFailedVideo] = useState('');

  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      document.getElementById(window.location.hash.slice(1))?.scrollIntoView({ behavior: 'instant' });
    });
    return () => cancelAnimationFrame(frame);
  }, []);

  function pauseSample() {
    video.current?.pause();
  }

  return (
    <main className="hire-preview" id="top">
      <a className="skip-link" href="#services">Skip to services</a>
      <div className="playable portfolio-header" data-playing="false">
        <header>
          <a className="identity" href="#top"><img src="/media/azrin.webp" alt="" />{PROFILE.name}</a>
          <nav ref={nav} aria-label="Freelance services" onClick={pauseSample}>
            <a href="#services">Rates</a>
            <a href="#estimate">Estimate</a>
            <a href="#process">How I work</a>
            <a href="#contact">Contact</a>
          </nav>
          <button onClick={toggleTheme} aria-label="Toggle page theme">
            {theme === 'dark' ? <SunIcon /> : <MoonIcon />}
          </button>
          <a className="resume" href={`${portfolioHome}#projects`} target="_blank" rel="noopener noreferrer"
            aria-label="Portfolio in a new tab" onClick={pauseSample}>
            Portfolio <OpenInNewWindowIcon />
          </a>
        </header>
      </div>
      <section className="playable hire-intro" aria-label="Freelance development">
        <YardHorizon />
        <div className="feature">
          <div>
            <div className="choices" role="group" aria-label="Choose your audience">
              {HIRE_AUDIENCE_PRESETS.map((item) => (
                <button key={item.id} aria-pressed={audience === item.id} onClick={() => {
                  if (item.id !== audience) {
                    onSelectAudience(item.id);
                  }
                }}>{item.label}</button>
              ))}
            </div>
            <h1 aria-live="polite">{sample.title}</h1>
            <p>{preset.subcopy}</p>
            <div className="actions" onClick={pauseSample}>
              <a className="primary" href="#estimate">
                {audience === 'researcher' ? 'Estimate a prototype' : preset.primaryCtaLabel} <ArrowRightIcon />
              </a>
              {audience === 'researcher' ? (
                <a href={candidate ? '/?category=edtech#projects' : '/?view=playable&category=edtech#projects'} target="_blank" rel="noopener noreferrer"
                  aria-label="See education demos in a new tab">
                  See education demos <OpenInNewWindowIcon />
                </a>
              ) : (
                <a href={preset.secondaryCtaHref} target="_blank" rel="noopener noreferrer">WhatsApp me</a>
              )}
            </div>
          </div>
          {project && (
            <figure key={project.id}>
              {project.videoUrl && (
                <video controls playsInline preload="none" ref={video} src={project.videoUrl}
                  aria-label={project.title} poster={project.posterUrl}
                  onError={() => setFailedVideo(project.id)} onLoadedData={() => setFailedVideo('')} />
              )}
              {failedVideo === project.id && (
                <button onClick={() => {
                  const player = video.current;
                  if (player) {
                    player.load();
                    player.play().catch(() => player.focus());
                  }
                }}>Video unavailable. Retry</button>
              )}
              <figcaption>
                <a href={projectPath(project.id)} onClick={pauseSample}
                  target="_blank" rel="noopener noreferrer" aria-label={`${project.title} case study in a new tab`}>
                  {project.title} <OpenInNewWindowIcon />
                </a>
                <p>{study?.summary ?? project.tagline}</p>
              </figcaption>
            </figure>
          )}
        </div>
      </section>
      <div className="hire-content">{children}</div>
      <div className="profile-band">
        <div>
          <div>
            <h2>Tell me about your project</h2>
            <p>Send your brief or a short description of what you need. I work remotely worldwide from {PROFILE.location} ({PROFILE.timezone}).</p>
          </div>
          <ContactFooter variant="playable-hire" />
        </div>
        <YardHorizon closing />
      </div>
    </main>
  );
}
