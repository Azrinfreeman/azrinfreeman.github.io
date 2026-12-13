import { readProjectId, studyLocation } from '../portfolioRoutes';
import { useEffect, useRef, useState, type MouseEvent } from 'react';
import {
  ArrowDownIcon, ArrowTopRightIcon, EnvelopeClosedIcon, MobileIcon, CodeIcon, RocketIcon, FileTextIcon, MoonIcon,
  OpenInNewWindowIcon, PlayIcon, SunIcon,
} from '@radix-ui/react-icons';
import { FEATURED_STORIES, GENIUS_SCENES } from '../data/overrides';
import { PROFILE, PROJECTS } from '../data/portfolio';
import type { ProjectItem, ThemeMode } from '../types';
import type { KampungSection } from '../scene/kampungNavigation';
import { useDemoSession } from '../hooks/useDemoSession';
import { useSectionNav } from '../hooks/useSectionNav';
import { LiveProjectDemo } from './LiveProjectDemo';
import { BackendPlayground, type ReplayControls } from './BackendPlayground';
import { PlayableBackground, PlayableContact } from './PlayableBackground';
import { PortfolioTour } from './PortfolioTour';
import { PlayableCatalogue, type CatalogueProps } from './PlayableCatalogue';
import { YardHorizon } from './YardHorizon';
import './playableHero.css';

const storyIcons: Record<string, typeof RocketIcon> = { Games: RocketIcon, Apps: MobileIcon, Backend: CodeIcon };

const desktop = window.matchMedia('(min-width: 1080px)');
const mobileGame = PROJECTS.find((item) =>
  item.id === 'monster-rush' && item.mobileOk && item.embedType === 'web' && item.liveUrl
);
const stories = FEATURED_STORIES.flatMap((story) => {
  const project = PROJECTS.find((item) => item.id === story.id);
  if (!project) {
    return [];
  }
  return [{ ...story, project }];
});

function initialStory() {
  const requested = readProjectId();
  const preferred = desktop.matches ? 'genius-upkk-adventure' : 'talentlink-job-portal-demo';
  return stories.find((item) => item.id === (requested ?? preferred)) ?? stories[0];
}

interface HeroProps extends CatalogueProps {
  theme: ThemeMode;
  toggleTheme: () => void;
}

export default function PlayableHero({ theme, toggleTheme, ...catalogue }: HeroProps) {
  const [story, setStory] = useState(initialStory);
  const nav = useSectionNav();
  const [wide, setWide] = useState(desktop.matches);
  const { session, start, leaveGame, applyFilter } = useDemoSession();
  const playing = session?.origin === 'hero';
  const active = session?.origin === 'catalogue' ? session.project : null;
  const [elapsed, setElapsed] = useState(0);
  const [shot, setShot] = useState(1);
  const [missingShots, setMissingShots] = useState<string[]>([]);
  const [videoError, setVideoError] = useState(false);
  const video = useRef<HTMLVideoElement>(null);
  const replay = useRef<ReplayControls>(null);
  const simulationButton = useRef<HTMLButtonElement>(null);
  const [tourOpen, setTourOpen] = useState(false);
  const [stop, setStop] = useState<KampungSection | null>(null);

  function navigate(event: MouseEvent<HTMLAnchorElement>) {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) {
      return;
    }
    video.current?.pause();
    if (session) {
      // An extra history entry would intercept Back before it reaches the demo.
      event.preventDefault();
      const target = document.getElementById(event.currentTarget.hash.slice(1));
      target?.focus({ preventScroll: true });
      target?.scrollIntoView();
    }
  }

  function visitTour() {
    if (!leaveGame(false)) {
      return;
    }
    video.current?.pause();
    window.history.pushState({ tour: true }, '', window.location.href);
    setTourOpen(true);
  }

  useEffect(() => {
    function resize() {
      setWide(desktop.matches);
    }
    desktop.addEventListener('change', resize);
    return () => desktop.removeEventListener('change', resize);
  }, []);

  function startCatalogue(project: ProjectItem, trigger: HTMLElement) {
    if (start(project, trigger, 'catalogue')) {
      video.current?.pause();
    }
  }

  function choose(next: typeof story) {
    if (next === story) {
      return;
    }
    if (!leaveGame(false)) {
      return;
    }
    setElapsed(0);
    setStory(next);
    setVideoError(false);
    setShot(1);
  }

  function jump(seconds: number) {
    const player = video.current;
    if (!player || !leaveGame(false)) {
      return;
    }
    player.currentTime = seconds;
    setElapsed(seconds);
    player.play().catch(() => player.focus());
  }

  function runSimulation() {
    if (!leaveGame(false)) {
      return;
    }
    video.current?.pause();
    replay.current?.start();
  }

  function returnToWalkthrough() {
    simulationButton.current?.focus({ preventScroll: true });
    video.current?.scrollIntoView({ block: 'center' });
  }

  function openStudy(item: ProjectItem, trigger: HTMLButtonElement, autoplay = false) {
    if (!leaveGame(false)) {
      return;
    }
    video.current?.pause();
    const url = studyLocation(item.id);
    if (session) {
      window.history.replaceState({ study: true }, '', url);
    } else {
      window.history.pushState({ study: true }, '', url);
    }
    catalogue.setSelection({ project: item, trigger, autoplay });
  }

  const catalogueView = (
    <PlayableCatalogue {...catalogue}
      wide={wide}
      active={active}
      applyFilter={applyFilter}
      start={startCatalogue}
      end={leaveGame}
      onDetails={openStudy}
      onReplay={runSimulation}
    />
  );
  if (!story) {
    return (
      <>
        <h1>{PROFILE.name}, game and software developer</h1>
        {catalogueView}
      </>
    );
  }
  const { project, chapters } = story;
  const currentChapter = chapters.find((chapter) => chapter.seconds <= elapsed && elapsed < chapter.end);
  const gallery = story.id === 'genius-upkk-adventure' ? GENIUS_SCENES : [];
  const current = gallery[shot] ?? gallery[0];
  const sceneUrl = current && missingShots.includes(current.src) ? project.posterUrl : current?.src;
  const isGame = project.embedType === 'unity';
  const isBackend = story.id === 'unity-subscription-unlock';
  const game = playing ? session.project : null;

  return (
    <>
      <a href="#projects" className="skip-link" onClick={navigate}>Skip to projects</a>
      <div className="playable portfolio-header" data-playing={Boolean(session)}>
        <header>
          <a className="identity" href="#top" onClick={navigate}>
            <img src="/media/azrin.webp" alt="" />{PROFILE.name}
          </a>
          <nav ref={nav} aria-label="Portfolio">
            <a href="#projects" onClick={navigate}>Work</a>
            <a href="#replay" onClick={navigate} className="lab-link">Backend lab</a>
            <a href="#experience" onClick={navigate}>Experience</a>
            <a href="#contact" onClick={navigate}>Contact</a>
            {import.meta.env.DEV && (
              <button onClick={visitTour} aria-haspopup="dialog">
                {stop ? 'Return to kampung' : 'Explore kampung'} <ArrowTopRightIcon />
              </button>
            )}
          </nav>
          <button onClick={toggleTheme} aria-label={theme === 'dark' ? 'Switch to daylight' : 'Switch to dusk'}>
            {theme === 'dark' ? <SunIcon /> : <MoonIcon />}
          </button>
          <a className="resume" href={PROFILE.resumeUrl} target="_blank" rel="noopener noreferrer">
            <FileTextIcon /> Résumé
          </a>
        </header>
      </div>
      <section className="playable hero" aria-label="Featured work">
        {!playing && <YardHorizon />}
        <div className={playing ? 'feature expanded' : 'feature'}>
          {!playing && (
            <div className="intro">
              <h1>Game <em>&amp;</em> software developer<span>.</span></h1>
              <p>I build Unity games for Malaysian schools, Flutter apps and Laravel APIs.</p>
              <small>Based in Kota Bharu. Open to relocation within Malaysia.</small>
              <div className="intro-links">
                <a href="#projects" onClick={navigate}>Explore work <ArrowDownIcon /></a>
                <a href={`mailto:${PROFILE.email}`}><EnvelopeClosedIcon /> Email me</a>
              </div>
            </div>
          )}
          <section tabIndex={-1} aria-label="Project preview" className="showcase">
            <div className="choices" role="group" aria-label="Featured projects">
              {stories.map((item) => {
                const Icon = storyIcons[item.label] ?? CodeIcon;
                return (
                  <button key={item.id} aria-pressed={story === item} onClick={() => choose(item)}>
                    <Icon aria-hidden="true" /> {item.label}
                  </button>
                );
              })}
            </div>
            <div className="featured-story" key={story.id}>
              {game?.liveUrl ? (
                <div className="game" data-engine={game.embedType}>
                  <LiveProjectDemo title={game.title} url={game.liveUrl} poster={game.posterUrl}
                    fallback={game === project ? sceneUrl : game.posterUrl}
                    desktopOnly={!game.mobileOk} unity={game.embedType === 'unity'} game
                    onExit={() => leaveGame(true)} />
                </div>
              ) : (
                <>
                  {isGame && !wide && mobileGame?.liveUrl && (
                    <div className="mobile-game">
                      <img src={mobileGame.posterUrl} alt="" />
                      <div>
                        <strong>{mobileGame.title}</strong>
                        <small>Touch-friendly maths game</small>
                      </div>
                      <button className="primary" aria-label={`Play ${mobileGame.title} here`}
                        onClick={(event) => start(mobileGame, event.currentTarget, 'hero')}>
                        <PlayIcon /> Play here
                      </button>
                      <a href={mobileGame.liveUrl} target="_blank" rel="noopener noreferrer"
                        aria-label={`Open ${mobileGame.title} in a new tab`}><OpenInNewWindowIcon /></a>
                    </div>
                  )}
                  {isGame && current && (
                    <div className="storyboard" role="group" aria-label="Game scenes">
                      {gallery.map((image, index) => (
                        <button key={image.src} aria-pressed={current === image}
                          onClick={() => setShot(index)} aria-label={image.label}>
                          {missingShots.includes(image.src) ? (
                            <img src={project.posterUrl} alt="Game poster" />
                          ) : (
                            <img src={image.src} alt={image.caption} fetchPriority={current === image ? 'high' : 'auto'}
                              onError={() => setMissingShots((previous) => [...previous, image.src])} />
                          )}
                          <span>{image.label}</span>
                        </button>
                      ))}
                    </div>
                  )}
                  {project.videoUrl && (
                    <video key={story.id} ref={video} controls playsInline preload="none"
                      onTimeUpdate={(event) => setElapsed(Math.floor(event.currentTarget.currentTime))} poster={project.posterUrl}
                      onPlay={(event) => {
                        if (!leaveGame(false)) {
                          event.currentTarget.pause();
                        }
                      }}
                      src={project.videoUrl} aria-label={project.title} onError={() => setVideoError(true)}
                      onLoadedData={() => setVideoError(false)} />
                  )}
                  {videoError && <p role="status">The video couldn’t load. You can still read the case study.</p>}
                  {!videoError && chapters.length > 0 && (
                    <div className="steps" role="group" aria-label="Jump to a video chapter">
                      {chapters.map((chapter) => (
                        <button key={chapter.seconds} aria-current={currentChapter === chapter ? 'step' : undefined} onClick={() => jump(chapter.seconds)}>
                          <span>0:{chapter.seconds}</span> {chapter.label}
                          <i aria-hidden="true" />
                        </button>
                      ))}
                    </div>
                  )}
                  <h2 aria-live="polite">{project.title}</h2>
                  {current && sceneUrl && (
                    <a className="view-scene" href={sceneUrl} target="_blank" rel="noopener noreferrer">
                      {sceneUrl === current.src ? 'Enlarge scene' : 'View poster'} <OpenInNewWindowIcon />
                    </a>
                  )}
                  <p>{story.summary}</p>
                  {isGame && (
                    <small>Desktop only. Progress may be lost on exit.</small>
                  )}
                  <div className="actions">
                    {isGame && wide && project.liveUrl && (
                      <button className="primary" onClick={(event) => start(project, event.currentTarget, 'hero')}><PlayIcon /> Play here</button>
                    )}
                    {isBackend && (
                      <button className="primary" ref={simulationButton} onClick={runSimulation}>
                        <CodeIcon /> Run simulation
                      </button>
                    )}
                    {!isGame && project.videoUrl && !videoError && (
                      <button className={isBackend ? undefined : 'primary'} onClick={() => jump(0)}><PlayIcon /> Watch from start</button>
                    )}
                    {videoError && (
                      <button className="primary" onClick={() => {
                        video.current?.load();
                        jump(0);
                      }}>Retry video</button>
                    )}
                    <button onClick={(event) => openStudy(project, event.currentTarget)}>Case study <ArrowTopRightIcon /></button>
                    {project.liveUrl && (
                      <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                        {isGame ? 'Open in new tab' : project.liveLabel} <OpenInNewWindowIcon />
                      </a>
                    )}
                    {project.extraLinks?.map((link) => (
                      <a key={link.url} href={link.url} target="_blank" rel="noopener noreferrer">{link.label}</a>
                    ))}
                  </div>
                  <details>
                    <summary>How I built it</summary>
                    <p>{story.note}</p>
                    <p>{project.disclosureNote}</p>
                    <a href={project.repoUrl} target="_blank" rel="noopener noreferrer">
                      {story.id === 'talentlink-job-portal-demo' ? 'Demo source' : 'GitHub source'} <ArrowTopRightIcon />
                    </a>
                  </details>
                </>
              )}
            </div>
          </section>
        </div>
      </section>
      {import.meta.env.DEV && (
        <PortfolioTour open={tourOpen} setOpen={setTourOpen} theme={theme} stop={stop} setStop={setStop} />
      )}
      {catalogueView}
      <div className="playable-lab">
        <BackendPlayground guided replayRef={replay}
          onReturn={isBackend ? returnToWalkthrough : undefined} />
      </div>
      <PlayableBackground onStudy={openStudy} />
      <PlayableContact />
    </>
  );
}
