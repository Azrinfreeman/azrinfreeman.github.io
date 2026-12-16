import { formatChapterTime, readProjectId, studyLocation } from '../portfolioRoutes';
import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties, type MouseEvent } from 'react';
import {
  ArrowDownIcon, ArrowLeftIcon, ArrowRightIcon, ArrowTopRightIcon, ChevronRightIcon, EnvelopeClosedIcon,
  MobileIcon, CodeIcon, RocketIcon, FileTextIcon, MoonIcon, OpenInNewWindowIcon, PlayIcon, SpeakerModerateIcon,
  SpeakerOffIcon, SunIcon,
} from '@radix-ui/react-icons';
import { CASE_STUDIES, FEATURED_STORIES, GENIUS_SCENES, MOBILE_GAME_HERO } from '../data/overrides';
import { PROFILE, PROJECTS } from '../data/portfolio';
import type { ProjectItem, ThemeMode } from '../types';
import type { KampungSection } from '../scene/kampungNavigation';
import { useDemoSession } from '../hooks/useDemoSession';
import { useKotaBharuTime } from '../hooks/useKotaBharuTime';
import { useSectionNav } from '../hooks/useSectionNav';
import type { SkyMode } from '../hooks/useTheme';
import { playUiSound, useUiSound } from '../hooks/useUiSound';
import { LiveProjectDemo } from './LiveProjectDemo';
import { BackendPlayground, type ReplayControls } from './BackendPlayground';
import { PlayableAbout, PlayableBackground, PlayableContact } from './PlayableBackground';
import { HowIBuild, TestimonialsStack } from './PlayableProcess';
import { PortfolioTour } from './PortfolioTour';
import { PlayableCatalogue, type CatalogueProps } from './PlayableCatalogue';
import { YardHorizon } from './YardHorizon';
import { SectionMap } from './SectionMap';
import { Songket } from './motifs/Songket';
import { BackToTop } from './BackToTop';
import { KampungCursor } from './KampungCursor';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { useSectionTint } from '../hooks/useSectionTint';
import './playableHero.css';
import '../styles/senja.css';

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

function skyLabel(sky: SkyMode) {
  if (sky === 'day') {
    return 'Sky: Day. Switch to Petang';
  }
  if (sky === 'petang') {
    return 'Sky: Petang. Switch to Night';
  }
  return 'Sky: Night. Switch to Day';
}

function SkyIcon({ sky }: { sky: SkyMode }) {
  if (sky === 'day') {
    return <SunIcon aria-hidden="true" />;
  }
  if (sky === 'night') {
    return <MoonIcon aria-hidden="true" />;
  }
  return (
    <svg width="15" height="15" viewBox="0 0 15 15" fill="none" aria-hidden="true">
      <path
        d="M2 10.5H13M4.5 10.5A3 3 0 0 1 10.5 10.5M7.5 3.5V5.5M3.5 6L4.8 7.3M11.5 6L10.2 7.3"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinecap="round"
      />
    </svg>
  );
}

interface LandmarkSpot {
  id: 'house0' | 'birds' | 'sky' | 'house1';
  x: number;
  y: number;
}

function sunCenterY(sky: SkyMode) {
  if (sky === 'day') {
    return 68;
  }
  if (sky === 'petang') {
    return 92;
  }
  return 65;
}

function boxesOverlap(
  left: number,
  top: number,
  right: number,
  bottom: number,
  target: DOMRect | undefined,
) {
  if (!target || target.width === 0 || target.height === 0) {
    return false;
  }
  const pad = 4;
  return !(
    right < target.left - pad ||
    left > target.right + pad ||
    bottom < target.top - pad ||
    top > target.bottom + pad
  );
}

interface HeroProps extends CatalogueProps {
  theme: ThemeMode;
  toggleTheme: () => void;
  sky: SkyMode;
  cycleSky: () => SkyMode;
}

export default function PlayableHero({ theme, sky, cycleSky, ...catalogue }: HeroProps) {
  const [story, setStory] = useState(initialStory);
  const nav = useSectionNav();
  const kotaBharu = useKotaBharuTime();
  const { enabled: soundEnabled, toggleSound } = useUiSound();
  useSectionTint();
  useScrollReveal();
  const [wide, setWide] = useState(desktop.matches);
  const { session, start, leaveGame, applyFilter } = useDemoSession();
  const playing = session?.origin === 'hero';
  const active = session?.origin === 'catalogue' ? session.project : null;
  const [elapsed, setElapsed] = useState(0);
  const [shot, setShot] = useState(1);
  const [missingShots, setMissingShots] = useState<string[]>([]);
  const [videoError, setVideoError] = useState(false);
  const [ambienceKey, setAmbienceKey] = useState(0);
  const [litHouses, setLitHouses] = useState<[boolean, boolean]>(() => [sky !== 'day', sky !== 'day']);
  const [housesCustomized, setHousesCustomized] = useState(false);
  const [wauActive, setWauActive] = useState(false);
  const [documentHidden, setDocumentHidden] = useState(() => document.visibilityState === 'hidden');
  const [reduceMotion, setReduceMotion] = useState(() =>
    window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  );
  const [hiddenLandmarks, setHiddenLandmarks] = useState<Record<string, boolean>>({});
  const [mobileGameMode, setMobileGameMode] = useState<'playable' | 'desktop-preview'>(() => {
    if (readProjectId() === 'genius-upkk-adventure') {
      return 'desktop-preview';
    }
    return 'playable';
  });
  const video = useRef<HTMLVideoElement>(null);
  const replay = useRef<ReplayControls>(null);
  const simulationButton = useRef<HTMLButtonElement>(null);
  const mobileSwitchButton = useRef<HTMLButtonElement>(null);
  const heroSectionRef = useRef<HTMLElement>(null);
  const introRef = useRef<HTMLDivElement>(null);
  const showcaseRef = useRef<HTMLElement>(null);
  const yardControlsRef = useRef<HTMLDivElement>(null);
  const wauTimerRef = useRef<number | undefined>(undefined);
  const [tourOpen, setTourOpen] = useState(false);
  const [stop, setStop] = useState<KampungSection | null>(null);

  useLayoutEffect(() => {
    const root = document.documentElement;
    root.dataset.look = 'senja';
    const themeColor = document.querySelector<HTMLMetaElement>('meta[name="theme-color"]');
    if (themeColor) {
      themeColor.content = theme === 'dark' ? '#1d0b20' : '#fbf5e9';
    }
    return () => {
      delete root.dataset.look;
      if (themeColor) {
        themeColor.content = root.classList.contains('dark') ? '#101211' : '#ffffff';
      }
    };
  }, [theme]);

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

  useEffect(() => {
    function handleVisibility() {
      setDocumentHidden(document.visibilityState === 'hidden');
    }
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    function handleMotionChange() {
      setReduceMotion(motionQuery.matches);
      window.clearTimeout(wauTimerRef.current);
      setWauActive(false);
    }
    document.addEventListener('visibilitychange', handleVisibility);
    motionQuery.addEventListener('change', handleMotionChange);
    return () => {
      document.removeEventListener('visibilitychange', handleVisibility);
      motionQuery.removeEventListener('change', handleMotionChange);
      window.clearTimeout(wauTimerRef.current);
    };
  }, []);

  useEffect(() => {
    if (playing) {
      window.clearTimeout(wauTimerRef.current);
      setWauActive(false);
      setAmbienceKey(0);
    }
  }, [playing]);

  useEffect(() => {
    if (playing) {
      return;
    }
    const heroEl = heroSectionRef.current;
    const controlsEl = yardControlsRef.current;
    if (!heroEl || !controlsEl) {
      return;
    }

    function measureLandmarks() {
      const heroRect = heroEl?.getBoundingClientRect();
      const artRect = controlsEl?.getBoundingClientRect();
      if (!heroRect || !artRect || artRect.width === 0 || artRect.height === 0) {
        return;
      }
      const introBounds =
        introRef.current?.querySelector('.intro-links')?.getBoundingClientRect() ??
        introRef.current?.getBoundingClientRect();
      const showcaseRect = showcaseRef.current?.getBoundingClientRect();
      const spots: LandmarkSpot[] = [
        { id: 'house0', x: 185, y: 157 },
        { id: 'birds', x: 264, y: 43 },
        { id: 'sky', x: sky === 'night' ? 382 : 377, y: sunCenterY(sky) },
        { id: 'house1', x: 615, y: 161 },
      ];
      const nextHidden: Record<string, boolean> = {};
      for (const spot of spots) {
        const cx = artRect.left + (spot.x / 1440) * artRect.width;
        const cy = artRect.top + (spot.y / 228) * artRect.height;
        const left = cx - 22;
        const top = cy - 22;
        const right = cx + 22;
        const bottom = cy + 22;
        const clipped =
          left < heroRect.left + 2 ||
          right > heroRect.right - 2 ||
          top < heroRect.top + 2 ||
          bottom > heroRect.bottom - 2;
        const overlapsIntro = boxesOverlap(left, top, right, bottom, introBounds);
        const overlapsShowcase = boxesOverlap(left, top, right, bottom, showcaseRect);
        nextHidden[spot.id] = clipped || overlapsIntro || overlapsShowcase;
      }
      setHiddenLandmarks(nextHidden);
    }

    const observer = new ResizeObserver(measureLandmarks);
    observer.observe(heroEl);
    if (introRef.current) {
      observer.observe(introRef.current);
    }
    if (showcaseRef.current) {
      observer.observe(showcaseRef.current);
    }
    window.addEventListener('resize', measureLandmarks);
    measureLandmarks();
    return () => {
      observer.disconnect();
      window.removeEventListener('resize', measureLandmarks);
    };
  }, [playing, sky, story, mobileGameMode, wide]);

  function handleCycleSky() {
    const nextSky = cycleSky();
    const nextLit = nextSky !== 'day';
    setLitHouses([nextLit, nextLit]);
    setHousesCustomized(false);
    setAmbienceKey((previous) => previous + 1);
    playUiSound('sky');
  }

  function toggleHouse(index: 0 | 1) {
    playUiSound('tap');
    setHousesCustomized(true);
    setLitHouses((previous) => {
      if (index === 0) {
        return [!previous[0], previous[1]];
      }
      return [previous[0], !previous[1]];
    });
  }

  function handleFlyWau() {
    if (reduceMotion) {
      playUiSound('tap');
      setWauActive((previous) => !previous);
      return;
    }
    if (wauActive) {
      return;
    }
    playUiSound('tap');
    setWauActive(true);
    window.clearTimeout(wauTimerRef.current);
    wauTimerRef.current = window.setTimeout(() => {
      setWauActive(false);
    }, 2850);
  }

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
    playUiSound('tap');
    setElapsed(0);
    setStory(next);
    setVideoError(false);
    setShot(1);
    setMobileGameMode('playable');
  }

  function switchMobileGame(nextMode: 'playable' | 'desktop-preview') {
    setMobileGameMode(nextMode);
    requestAnimationFrame(() => {
      mobileSwitchButton.current?.focus({ preventScroll: true });
    });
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
  const activeStoryIndex = Math.max(0, stories.indexOf(story));
  const showMobileGame = isGame && !wide && Boolean(mobileGame?.liveUrl) && mobileGameMode === 'playable';
  const mobileGameStudy = mobileGame ? CASE_STUDIES.find((item) => item.id === mobileGame.id) : undefined;
  const scenePaused = Boolean(session) || Boolean(catalogue.selection) || documentHidden;

  return (
    <>
      <a href="#projects" className="skip-link" onClick={navigate}>Skip to projects</a>
      <div className="playable portfolio-header glass" data-playing={Boolean(session)} data-sky={sky}>
        <header>
          <a className="identity" href="#top" onClick={navigate}>
            <img src="/media/azrin.webp" alt="" />{PROFILE.name}
          </a>
          <nav ref={nav} aria-label="Portfolio">
            <a href="#projects" onClick={navigate}>Work</a>
            <a href="#replay" onClick={navigate} className="lab-link">Backend lab</a>
            <a href="#process" onClick={navigate}>Process</a>
            <a href="#experience" onClick={navigate}>Experience</a>
            <a href="#about" onClick={navigate}>About</a>
            <a href="#contact" onClick={navigate}>Contact</a>
            {import.meta.env.DEV && (
              <button onClick={visitTour} aria-haspopup="dialog">
                {stop ? 'Return to kampung' : 'Explore kampung'} <ArrowTopRightIcon />
              </button>
            )}
          </nav>
          <button className="glass" onClick={handleCycleSky} aria-label={skyLabel(sky)}>
            <SkyIcon sky={sky} />
          </button>
          <button
            type="button"
            className="glass"
            onClick={toggleSound}
            aria-pressed={soundEnabled}
            aria-label="Interface sounds"
          >
            {soundEnabled ? <SpeakerModerateIcon aria-hidden="true" /> : <SpeakerOffIcon aria-hidden="true" />}
          </button>
          <a className="resume" href={PROFILE.resumeUrl} target="_blank" rel="noopener noreferrer">
            <FileTextIcon /> Résumé
          </a>
        </header>
      </div>
      <section ref={heroSectionRef} className="playable hero" id="featured" tabIndex={-1} aria-label="Featured work" data-sky={sky}>
        <Songket />
        <div className={playing ? 'feature expanded' : 'feature'}>
          {!playing && (
            <div ref={introRef} className="intro">
              <h1><b>Game <em>&amp;</em> software</b> developer<span>.</span></h1>
              <p>I build Unity games for Malaysian schools, Flutter apps and Laravel APIs.</p>
              <small>
                {kotaBharu ? (
                  <>
                    <span lang="ms">{kotaBharu.greeting}</span> from Kota Bharu ({kotaBharu.time} MYT). Open to relocation within Malaysia.
                  </>
                ) : (
                  'Based in Kota Bharu (GMT+8). Open to relocation within Malaysia.'
                )}
              </small>
              <div className="intro-links">
                <a href="#projects" onClick={navigate}>Explore work <ArrowDownIcon /></a>
                <a href={`mailto:${PROFILE.email}`}><EnvelopeClosedIcon /> Email me</a>
              </div>
            </div>
          )}
          <section ref={showcaseRef} tabIndex={-1} aria-label="Project preview" className="showcase glass">
            <div
              className="choices"
              role="group"
              aria-label="Featured projects"
              style={{
                '--active-index': activeStoryIndex,
                '--choice-count': stories.length,
              } as CSSProperties}
            >
              {stories.map((item) => {
                const Icon = storyIcons[item.label] ?? CodeIcon;
                return (
                  <button key={item.id} aria-pressed={story === item} onClick={() => choose(item)}>
                    <Icon aria-hidden="true" /> {item.label}
                  </button>
                );
              })}
              <span className="choice-indicator" aria-hidden="true" />
            </div>
            <div className="featured-story" key={story.id}>
              {game?.liveUrl ? (
                <div className="game" data-engine={game.embedType}>
                  <LiveProjectDemo title={game.title} url={game.liveUrl} poster={game.posterUrl}
                    fallback={game === project ? sceneUrl : game.posterUrl}
                    desktopOnly={!game.mobileOk} unity={game.embedType === 'unity'} game
                    onExit={() => leaveGame(true)} />
                </div>
              ) : showMobileGame && mobileGame?.liveUrl ? (
                <div className="mobile-game-card">
                  {mobileGame.posterUrl && (
                    <img src={mobileGame.posterUrl} alt="" />
                  )}
                  <h2 aria-live="polite">{mobileGame.title}</h2>
                  <p>{MOBILE_GAME_HERO.summary}</p>
                  <div className="actions mobile-game">
                    <button className="primary" aria-label={`Play here: ${mobileGame.title}`}
                      onClick={(event) => start(mobileGame, event.currentTarget, 'hero')}>
                      <PlayIcon /> Play here
                    </button>
                    <button onClick={(event) => openStudy(mobileGame, event.currentTarget)}>
                      Case study <ArrowRightIcon aria-hidden="true" />
                    </button>
                    <a href={mobileGame.liveUrl} target="_blank" rel="noopener noreferrer">
                      Open in new tab <OpenInNewWindowIcon aria-hidden="true" />
                    </a>
                  </div>
                  {mobileGameStudy && (
                    <details className="disclosure">
                      <summary>
                        <ChevronRightIcon className="disclosure-chevron" aria-hidden="true" />
                        How I built it
                      </summary>
                      <div className="disclosure-body">
                        <p>{mobileGameStudy.summary}</p>
                        {mobileGame.disclosureNote && <p>{mobileGame.disclosureNote}</p>}
                        {mobileGame.repoUrl && (
                          <a href={mobileGame.repoUrl} target="_blank" rel="noopener noreferrer">
                            GitHub source <ArrowTopRightIcon />
                          </a>
                        )}
                      </div>
                    </details>
                  )}
                  <button ref={mobileSwitchButton} type="button" className="game-switch"
                    onClick={() => switchMobileGame('desktop-preview')}>
                    Preview Genius UPKK Adventure <ArrowRightIcon aria-hidden="true" />
                  </button>
                </div>
              ) : (
                <>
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
                          <span>{formatChapterTime(chapter.seconds)}</span> {chapter.label}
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
                    <button onClick={(event) => openStudy(project, event.currentTarget)}>Case study <ArrowRightIcon aria-hidden="true" /></button>
                    {project.liveUrl && (
                      <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                        {isGame ? 'Open in new tab' : project.liveLabel} <OpenInNewWindowIcon />
                      </a>
                    )}
                    {project.extraLinks?.map((link) => (
                      <a key={link.url} href={link.url} target="_blank" rel="noopener noreferrer">{link.label}</a>
                    ))}
                  </div>
                  <details className="disclosure">
                    <summary>
                      <ChevronRightIcon className="disclosure-chevron" aria-hidden="true" />
                      How I built it
                    </summary>
                    <div className="disclosure-body">
                      <p>{story.note}</p>
                      <p>{project.disclosureNote}</p>
                      {project.repoUrl && (
                        <a href={project.repoUrl} target="_blank" rel="noopener noreferrer">
                          {story.id === 'talentlink-job-portal-demo' ? 'Demo source' : 'GitHub source'} <ArrowTopRightIcon />
                        </a>
                      )}
                    </div>
                  </details>
                  {isGame && !wide && mobileGame?.liveUrl && (
                    <button ref={mobileSwitchButton} type="button" className="game-switch"
                      onClick={() => switchMobileGame('playable')}>
                      <ArrowLeftIcon aria-hidden="true" /> Back to Monster Rush
                    </button>
                  )}
                </>
              )}
            </div>
          </section>
        </div>
        {!playing && (
          <>
            <YardHorizon
              sky={sky}
              paused={scenePaused}
              ambienceKey={ambienceKey}
              litHouses={litHouses}
              wauActive={wauActive}
            />
            <div ref={yardControlsRef} className="yard-controls">
              {!hiddenLandmarks.house0 && (
                <button
                  type="button"
                  style={{ left: '12.85%', top: '68.86%' }}
                  aria-label="Toggle left kampung house lights"
                  aria-pressed={litHouses[0]}
                  onClick={() => toggleHouse(0)}
                />
              )}
              {!hiddenLandmarks.birds && (
                <button
                  type="button"
                  style={{ left: '18.33%', top: '18.86%' }}
                  aria-label="Fly a wau bulan"
                  aria-pressed={reduceMotion ? wauActive : undefined}
                  onClick={handleFlyWau}
                />
              )}
              {!hiddenLandmarks.sky && (
                <button
                  type="button"
                  style={{
                    left: sky === 'night' ? '26.53%' : '26.18%',
                    top: `${(sunCenterY(sky) / 228) * 100}%`,
                  }}
                  aria-label={skyLabel(sky)}
                  onClick={handleCycleSky}
                />
              )}
              {!hiddenLandmarks.house1 && (
                <button
                  type="button"
                  style={{ left: '42.71%', top: '70.61%' }}
                  aria-label="Toggle river kampung house lights"
                  aria-pressed={litHouses[1]}
                  onClick={() => toggleHouse(1)}
                />
              )}
            </div>
          </>
        )}
      </section>
      {import.meta.env.DEV && (
        <PortfolioTour open={tourOpen} setOpen={setTourOpen} theme={theme} stop={stop} setStop={setStop} />
      )}
      <div className="senja-body">
        <SectionMap onNavigate={navigate} />
        <div className="senja-content">
          {catalogueView}
          <div className="playable-lab">
            <BackendPlayground guided replayRef={replay}
              onReturn={isBackend ? returnToWalkthrough : undefined} />
          </div>
          <HowIBuild />
          <PlayableBackground onStudy={openStudy} />
          <PlayableAbout />
          <TestimonialsStack />
        </div>
      </div>
      <PlayableContact paused={scenePaused} litHouses={housesCustomized ? litHouses : undefined} />
      {!session && <BackToTop onNavigate={navigate} />}
      <KampungCursor />
    </>
  );
}
