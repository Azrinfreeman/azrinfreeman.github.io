import { useEffect, useRef, useState, type KeyboardEvent } from 'react';
import { KAMPUNG_STOPS } from './cameraPresets';
import { createKampungViewer, type KampungViewerHandle, type KampungViewerStats } from './kampungEngine';
import type { KampungLighting } from './kampungScenery';
import { KAMPUNG_LANDMARKS, KAMPUNG_SECTIONS, type KampungSection, type LandmarkId, type LandmarkPosition } from './kampungNavigation';
import './kampungViewer.css';
import './kampungMenu.css';

type Status = 'loading' | 'ready' | 'error';

const tourLabels: Record<KampungSection, string> = {
  projects: 'Projects',
  experience: 'Experience',
  backend: 'Backend',
  about: 'Contact',
};

const POSTERS: Record<KampungLighting, string> = {
  day: '/media/kampung/kampung-day.webp',
  petang: '/media/kampung/kampung-petang.webp',
  night: '/media/kampung/kampung-night.webp',
};

const LIGHTING_OPTIONS: readonly { id: KampungLighting; label: string }[] = [
  { id: 'day', label: 'Day' },
  { id: 'petang', label: 'Petang' },
  { id: 'night', label: 'Night' },
];

// Triangle and frame counts are review tools; add &stats to the URL to see them.
const SHOW_STATS = new URLSearchParams(window.location.search).has('stats');

interface ViewerProps {
  menu?: {
    name: string;
    resumeUrl: string;
    backToPortfolio?: () => void;
    openSection: (section: KampungSection, trigger: HTMLElement) => void;
  };
  initialLighting?: KampungLighting;
  onLightingChange?: (lighting: KampungLighting) => void;
  paused?: boolean;
}

export function KampungViewer({ menu, initialLighting = 'day', onLightingChange, paused = false }: ViewerProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const handleRef = useRef<KampungViewerHandle | null>(null);
  const landmarkRefs = useRef(new Map<LandmarkId, HTMLElement>());
  const lastLandmarkPositions = useRef<LandmarkPosition[]>([]);
  const lightingRef = useRef(initialLighting);
  const pausedRef = useRef(paused);
  const [lighting, setLighting] = useState(initialLighting);
  const [posterOnly, setPosterOnly] = useState(false);
  const [attempt, setAttempt] = useState(0);
  const [status, setStatus] = useState<Status>('loading');
  const [error, setError] = useState('');
  const [activeStop, setActiveStop] = useState('home');
  const [stats, setStats] = useState<KampungViewerStats | null>(null);
  const menuMode = Boolean(menu);
  const [focusedStop, setFocusedStop] = useState<KampungSection | null>(null);
  const [hoveredStop, setHoveredStop] = useState<KampungSection | null>(null);
  const isTour = Boolean(menu?.backToPortfolio);
  const highlighted = isTour ? hoveredStop ?? focusedStop : null;
  const ViewerRoot = isTour ? 'div' : 'main';

  useEffect(() => {
    // The initial loading button disappears when the lazy viewer mounts.
    if (isTour && document.activeElement === document.body) {
      document.getElementById('kampung-menu-projects')?.focus({ preventScroll: true });
    }
  }, [isTour]);

  useEffect(() => {
    if (status === 'ready' && isTour) {
      handleRef.current?.highlightProjects(highlighted === 'projects');
    }
  }, [highlighted, status, isTour]);

  useEffect(() => {
    pausedRef.current = paused;
    handleRef.current?.setPaused(paused);
  }, [paused]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (posterOnly || !canvas) {
      return;
    }

    const controller = new AbortController();
    const { signal } = controller;
    let handle: KampungViewerHandle | null = null;

    const showError = (reason: unknown) => {
      if (!signal.aborted) {
        setStatus('error');
        setError(reason instanceof Error ? reason.message : String(reason));
      }
    };

    createKampungViewer(canvas, signal, {
      onStats: setStats,
      onStop: setActiveStop,
      onError: showError,
      onLandmarks: menuMode ? (positions) => {
        lastLandmarkPositions.current = positions;
        updateLandmarks(positions, canvas.clientWidth);
      } : undefined,
      onLandmarkPress: menu ? (id) => {
        if (id === 'resume') {
          window.open(menu.resumeUrl, '_blank', 'noopener,noreferrer');
          return;
        }
        const trigger = document.getElementById(`kampung-menu-${id}`);
        if (trigger) {
          openSection(id, trigger);
        }
      } : undefined,
    }).then((viewer) => {
      if (signal.aborted) {
        viewer.dispose();
        return;
      }
      handle = viewer;
      handleRef.current = viewer;
      viewer.setLighting(lightingRef.current);
      viewer.setPaused(pausedRef.current);
      setStatus('ready');
    }).catch(showError);

    return () => {
      controller.abort();
      handle?.dispose();
      handleRef.current = null;
    };
  }, [attempt, posterOnly, menuMode]);

  function updateLandmarks(positions: LandmarkPosition[], width: number) {
    const placed: LandmarkPosition[] = [];
    for (const [id, element] of landmarkRefs.current) {
      const position = positions.find((candidate) => candidate.id === id);
      const overlaps = position && placed.some((other) =>
        Math.abs(position.x - other.x) * width / 100 < 96 && Math.abs(position.y - other.y) < 8,
      );
      element.hidden = !position || Boolean(overlaps);
      if (position && !overlaps) {
        if (isTour) {
          // Keep the widest label and its touch target inside the canvas.
          element.style.left = `clamp(60px, ${position.x}%, 100% - 60px)`;
          element.style.top = `clamp(44px, ${position.y}%, 100%)`;
        } else {
          element.style.left = `${position.x}%`;
          element.style.top = `${position.y}%`;
        }
        placed.push(position);
      }
    }
  }

  function selectLighting(nextLighting: KampungLighting) {
    lightingRef.current = nextLighting;
    setLighting(nextLighting);
    handleRef.current?.setLighting(nextLighting);
    onLightingChange?.(nextLighting);
  }

  function openSection(section: KampungSection, trigger: HTMLElement) {
    handleRef.current?.flyTo(section);
    menu?.openSection(section, trigger);
  }

  function navigateMenu(event: KeyboardEvent<HTMLElement>) {
    const buttons = Array.from(event.currentTarget.querySelectorAll('button'));
    const current = buttons.findIndex((button) => button === event.target);
    if (current === -1) {
      return;
    }
    let next: number;
    switch (event.key) {
      case 'ArrowDown': next = (current + 1) % buttons.length; break;
      case 'ArrowUp': next = (current + buttons.length - 1) % buttons.length; break;
      case 'Home': next = 0; break;
      case 'End': next = buttons.length - 1; break;
      default: return;
    }
    event.preventDefault();
    buttons[next].focus();
  }

  function showLiveView() {
    setStatus('loading');
    setActiveStop('home');
    setAttempt((current) => current + 1);
    setPosterOnly(false);
  }

  const isLive = status === 'ready' && !posterOnly;

  useEffect(() => {
    if (isLive && menuMode && canvasRef.current) {
      updateLandmarks(lastLandmarkPositions.current, canvasRef.current.clientWidth);
    }
  }, [isLive, menuMode]);

  return (
    <ViewerRoot className="kampung-viewer" data-lighting={lighting} data-mode={menu ? 'menu' : 'viewer'}>
      {menu && (
        <div className="kampung-menu-identity">
          <h1>{menu.name}</h1>
          <p>Game &amp; software developer</p>
          <div className="kampung-menu-links">
            <a href={menu.resumeUrl} target="_blank" rel="noopener noreferrer">Résumé (PDF)</a>
            {menu.backToPortfolio ? (
              <button type="button" onClick={menu.backToPortfolio}>Back to portfolio</button>
            ) : (
              <a href="/?view=classic">Classic View</a>
            )}
          </div>
        </div>
      )}
      <header className="kampung-header">
        {menu ? <span className="kampung-place">Kampung Melayu</span> : <div>
          <h1>Kampung Melayu</h1>
          <a href="/?view=classic">Classic portfolio</a>
        </div>}
        <div className="kampung-lighting" role="group" aria-label="Lighting">
          {LIGHTING_OPTIONS.map((option) => (
            <button
              key={option.id}
              type="button"
              aria-pressed={lighting === option.id}
              onClick={() => selectLighting(option.id)}
            >
              {menu?.backToPortfolio && option.id === 'petang' ? 'Evening' : option.label}
            </button>
          ))}
        </div>
      </header>

      <div className="kampung-stage" data-live={isLive}>
        <img
          className="kampung-poster"
          src={POSTERS[lighting]}
          alt={isLive ? '' : 'Rumah Saya and the village gate in the Kampung Melayu yard'}
          hidden={isLive}
        />
        {!posterOnly && (
          <canvas key={attempt} ref={canvasRef} aria-label="3D Kampung Melayu yard" aria-hidden={!isLive} />
        )}
        {menu && isLive && (
          <div className="kampung-landmarks" aria-label="Village landmarks" role="group">
            {KAMPUNG_LANDMARKS.map(({ id, label, action }) => {
              const register = (element: HTMLElement | null) => {
                if (element) {
                  landmarkRefs.current.set(id, element);
                } else {
                  landmarkRefs.current.delete(id);
                }
              };
              return id === 'resume' ? (
                <a className="kampung-landmark" key={id} ref={register} hidden tabIndex={-1} href={menu.resumeUrl} target="_blank" rel="noopener noreferrer">{label}</a>
              ) : (
                <button className="kampung-landmark" key={id} ref={register} hidden tabIndex={-1} type="button" aria-label={action}
                  data-highlighted={highlighted === id}
                  onClick={(event) => openSection(id, event.currentTarget)}
                >{menu.backToPortfolio ? tourLabels[id] : label}</button>
              );
            })}
          </div>
        )}
        {!posterOnly && status === 'loading' && (
          <p className="kampung-notice" role="status">Loading the 3D yard…</p>
        )}
        {!posterOnly && status === 'error' && (
          <div className="kampung-notice" role="status">
            <strong>Showing a still image</strong>
            <p>{error}</p>
          </div>
        )}
      </div>

      {menu && (
        <nav className="kampung-main-nav" aria-label="Portfolio menu" onKeyDown={navigateMenu}>
          {KAMPUNG_SECTIONS.map(({ id, label }) => (
            <button
              key={id}
              id={`kampung-menu-${id}`}
              type="button"
              aria-haspopup={menu.backToPortfolio ? undefined : 'dialog'}
              onFocus={() => setFocusedStop(id)}
              onBlur={() => setFocusedStop(null)}
              onPointerEnter={() => setHoveredStop(id)}
              onPointerLeave={() => setHoveredStop(null)}
              onClick={(event) => openSection(id, event.currentTarget)}
            >
              {label}<span aria-hidden="true">›</span>
            </button>
          ))}
        </nav>
      )}
      <footer className="kampung-toolbar">
        {!menu && <nav className="kampung-stops" aria-label="Camera stops">
          {KAMPUNG_STOPS.map((stop) => (
            <button
              key={stop.id}
              type="button"
              disabled={!isLive}
              aria-pressed={isLive && stop.id === activeStop}
              onClick={() => handleRef.current?.flyTo(stop.id)}
            >
              {stop.label}
            </button>
          ))}
        </nav>}
        <div className="kampung-tools">
          {isLive && SHOW_STATS && (
            <span>{stats?.triangles.toLocaleString()} tris{stats?.fps ? ` / ${stats.fps} fps` : ''}</span>
          )}
          {isLive && <span className="kampung-orbit-hint">Drag to orbit</span>}
          {isLive && menu && (
            <button type="button" onClick={() => handleRef.current?.flyTo('home')}>Home view</button>
          )}
          {isLive ? (
            <button type="button" onClick={() => setPosterOnly(true)}>View still</button>
          ) : (
            <button type="button" disabled={!posterOnly && status === 'loading'} onClick={showLiveView}>Try 3D</button>
          )}
        </div>
      </footer>
    </ViewerRoot>
  );
}
