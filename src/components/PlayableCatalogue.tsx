import { readProjectId, studyLocation } from '../portfolioRoutes';
import { useEffect, useRef, useState } from 'react';
import { ArrowRightIcon, ArrowLeftIcon, OpenInNewWindowIcon, PlayIcon } from '@radix-ui/react-icons';
import { CASE_STUDIES, SELECTED_WORK } from '../data/overrides';
import { PROJECT_CATEGORIES, PROJECTS } from '../data/portfolio';
import type { ProjectCategory, ProjectItem } from '../types';
import { LiveProjectDemo } from './LiveProjectDemo';
import { ProjectCardVisual } from './ProjectCardVisual';
import { ProjectModal } from './ProjectModal';
import './playableCatalogue.css';

interface Selection {
  project: ProjectItem;
  trigger: HTMLButtonElement | null;
  autoplay?: boolean;
}

export interface CatalogueProps {
  category: ProjectCategory;
  onCategory: (category: ProjectCategory) => void;
  selection: Selection | null;
  setSelection: (value: Selection | null) => void;
}

interface PlayerProps extends CatalogueProps {
  onReplay: () => void;
  onDetails: (project: ProjectItem, trigger: HTMLButtonElement, autoplay: boolean) => void;
  applyFilter: (url: URL) => void;
  wide: boolean;
  active: ProjectItem | null;
  start: (project: ProjectItem, trigger: HTMLElement) => void;
  end: (restore: boolean) => boolean;
}

const selectedWork: ProjectItem[] = [];
for (const id of SELECTED_WORK) {
  const project = PROJECTS.find((item) => item.id === id);
  if (project) {
    selectedWork.push(project);
  }
}

function readCollection(): 'software' | 'playable' | 'instant' | null {
  const params = new URLSearchParams(window.location.search);
  if (params.get('demos') === 'playable') {
    return 'playable';
  }
  if (params.get('demos') === 'instant') {
    return 'instant';
  }
  return params.get('collection') === 'software' ? 'software' : null;
}

function showArchive() {
  const params = new URLSearchParams(window.location.search);
  return params.get('archive') === 'all' || params.has('category') || Boolean(readCollection());
}

export function isPhonePlayable(project: ProjectItem) {
  return Boolean(project.liveUrl) && project.embedType === 'web' && project.mobileOk === true;
}

function canLaunch(project: ProjectItem, wide: boolean) {
  if (!project.liveUrl) {
    return false;
  }
  if (project.embedType === 'unity') {
    return wide;
  }
  return project.embedType === 'web' && (wide || project.mobileOk === true);
}

function formatProjectMeta(project: ProjectItem, wide: boolean) {
  const lead = project.stack[0] || project.categoryLabel;
  let availability = 'Case study';
  if (canLaunch(project, wide)) {
    availability = isPhonePlayable(project) ? 'Plays on phones' : 'Browser demo';
  } else if (project.embedType && project.liveUrl) {
    if (project.videoUrl) {
      availability = 'Desktop demo · Video';
    } else if (project.gallery?.length) {
      availability = 'Desktop demo · Screenshots';
    } else {
      availability = 'Desktop demo';
    }
  } else if (project.videoUrl) {
    availability = 'Video walkthrough';
  } else if (project.gallery?.length) {
    availability = 'Screenshots & case study';
  }
  return `${lead} · ${availability}`;
}

function CataloguePlayer({ project, end }: { project: ProjectItem; end: PlayerProps['end'] }) {
  if (!project.liveUrl) {
    return null;
  }

  return (
    <div className="catalogue-player" data-project={project.id}>
      <LiveProjectDemo title={project.title} url={project.liveUrl} poster={project.posterUrl}
        fallback={project.videoUrl ?? project.gallery?.[0]?.src} hasVideo={Boolean(project.videoUrl)}
        desktopOnly={project.mobileOk !== true} unity={project.embedType === 'unity'}
        game={project.category === 'games' || project.embedType === 'unity'}
        onExit={() => end(true)} />
    </div>
  );
}

export function PlayableCatalogue({
  category, onCategory, selection, onDetails, onReplay, setSelection, wide, active, start, end, applyFilter,
}: PlayerProps) {
  const origin = useRef<HTMLButtonElement | null>(null);
  const studyTop = useRef<number | null>(null);
  useEffect(() => {
    if (selection) {
      origin.current = selection.trigger;
      if (selection.trigger && studyTop.current === null) {
        studyTop.current = window.scrollY;
      }
      const previous = document.querySelector<HTMLMetaElement>('meta[name="portfolio-title"]')?.content ?? document.title;
      document.title = `${selection.project.title} | Azrin Amran`;
      return () => {
        document.title = previous;
      };
    }
  }, [selection]);

  const [collection, setCollection] = useState<'software' | 'playable' | 'instant' | null>(readCollection);
  const [expanded, setExpanded] = useState(showArchive);
  const archive = expanded || selectedWork.length === 0;
  const demosOnly = collection === 'playable';

  useEffect(() => {
    function syncLocation() {
      const url = new URL(window.location.href);
      const id = readProjectId();
      const project = PROJECTS.find((item) => item.id === id);
      if (project) {
        setSelection({ project, trigger: origin.current });
      } else {
        // Returning to #projects otherwise scrolls to the header, even for a study far down the list.
        const top = studyTop.current;
        const trigger = origin.current;
        studyTop.current = null;
        if (top !== null && trigger?.isConnected) {
          requestAnimationFrame(() => {
            window.scrollTo({ top, behavior: 'instant' });
            trigger.focus({ preventScroll: true });
          });
        }
        setSelection(null);
        if (id !== null) {
          url.pathname = '/';
          url.searchParams.delete('project');
          url.hash = 'projects';
          window.history.replaceState(null, '', url);
        }
      }
      const params = new URLSearchParams(window.location.search);
      setCollection(readCollection());
      setExpanded(showArchive());
      const match = PROJECT_CATEGORIES.find((item) => item.id === params.get('category'));
      onCategory(match?.id ?? 'all');
    }
    syncLocation();
    let section = window.location.hash.slice(1);
    if (!section && showArchive()) {
      section = 'projects';
    }
    const frame = requestAnimationFrame(() => {
      document.getElementById(section)?.scrollIntoView({ behavior: 'instant' });
    });
    // Let the demo exit prompt settle and the browser restore form controls first.
    let navigation: number | undefined;
    function afterNavigation() {
      window.clearTimeout(navigation);
      navigation = window.setTimeout(syncLocation, 0);
    }
    window.addEventListener('popstate', afterNavigation);
    return () => {
      cancelAnimationFrame(frame);
      window.clearTimeout(navigation);
      window.removeEventListener('popstate', afterNavigation);
    };
  }, [onCategory, setSelection]);

  const visible = archive ? PROJECTS.filter(matchesFilter) : selectedWork;

  function matchesFilter(project: ProjectItem) {
    if (collection === 'instant') {
      return isPhonePlayable(project);
    }
    if (demosOnly) {
      // Unity labs plus every browser game, matching what the Software filter leaves out.
      return Boolean(project.liveUrl) && (project.embedType === 'unity' || project.category === 'games');
    }
    if (collection === 'software') {
      return project.embedType !== 'unity' && project.category !== 'games';
    }
    return category === 'all' || category === project.category;
  }

  function filter(value: string) {
    const url = new URL(window.location.href);
    setExpanded(value !== 'selected');
    url.searchParams.delete('archive');
    if (value === 'all') {
      url.searchParams.set('archive', 'all');
    }
    url.searchParams.delete('demos');
    url.searchParams.delete('collection');
    if (value === 'playable') {
      url.searchParams.set('demos', 'playable');
    } else if (value === 'instant') {
      url.searchParams.set('demos', 'instant');
    } else if (value === 'software') {
      url.searchParams.set('collection', 'software');
    }
    const nextCollection =
      value === 'playable' || value === 'software' || value === 'instant' ? value : null;
    setCollection(nextCollection);
    const match = PROJECT_CATEGORIES.find((item) => item.id === value);
    const next = match?.id ?? 'all';
    if (next === 'all') {
      url.searchParams.delete('category');
    } else {
      url.searchParams.set('category', next);
    }
    url.hash = 'projects';
    applyFilter(url);
    onCategory(next);
  }

  function nextStudy(project: ProjectItem) {
    const url = studyLocation(project.id);
    window.history.replaceState(window.history.state, '', url);
    setSelection({ project, trigger: selection?.trigger ?? null });
  }

  function closeStudy(action: 'close' | 'launch' | 'replay') {
    if (!selection) {
      return;
    }
    setSelection(null);
    const projects = document.getElementById('projects');
    const trigger = selection.trigger ?? projects;
    if (action === 'close' && window.history.state?.study) {
      window.history.back();
    } else {
      studyTop.current = null;
      const url = new URL(window.location.href);
      url.pathname = '/';
      url.searchParams.delete('project');
      url.hash = action === 'replay' ? 'replay' : 'projects';
      const state = action === 'launch' ? window.history.state : null;
      window.history.replaceState(state, '', url);
    }
    if (action === 'launch' && trigger) {
      start(selection.project, trigger);
    } else if (action === 'replay') {
      onReplay();
    } else if (!selection.trigger) {
      projects?.focus({ preventScroll: true });
      projects?.scrollIntoView();
    }
  }

  return (
    <section id="projects" className="catalogue" tabIndex={-1} aria-labelledby="catalogue-title">
      <header>
        <h2 id="catalogue-title">{archive ? 'Project archive' : 'Selected work'}</h2>
        {selectedWork.length > 0 && (
          <button className="archive-switch" aria-expanded={archive} aria-controls="project-results"
            onClick={() => filter(archive ? 'selected' : 'all')}>
            {archive && <ArrowLeftIcon />}
            {archive ? 'Selected work' : `View all ${PROJECTS.length} projects`}
            {!archive && <ArrowRightIcon />}
          </button>
        )}
        <select aria-label="Filter projects" value={archive ? collection ?? category : 'selected'}
          onChange={(event) => filter(event.target.value)}>
          {!archive && <option value="selected" disabled>Filter projects</option>}
          {PROJECT_CATEGORIES.map((item) => (
            <option key={item.id} value={item.id}>{item.label}</option>
          ))}
          <option value="software">All software</option>
          <option value="playable">Games and labs</option>
          <option value="instant">Plays on phones</option>
        </select>
        <button aria-pressed={collection === 'software'}
          onClick={() => filter(collection === 'software' ? 'all' : 'software')}>
          Software
        </button>
        <button aria-pressed={demosOnly} onClick={() => filter(demosOnly ? 'all' : 'playable')}>
          <PlayIcon /> Games and labs
        </button>
      </header>
      <p role="status" className={archive ? 'archive-count' : 'catalogue-announcement'}>
        {visible.length} {visible.length === 1 ? 'project' : 'projects'}
        {demosOnly && !wide && '. Games without a Play here button need a desktop.'}
      </p>
      {active && <CataloguePlayer key={active.id} project={active} end={end} />}
      <div id="project-results" className={archive ? 'archive-list' : 'selected-work'}>
        {visible.map((project) => {
          const running = active === project;
          const story = CASE_STUDIES.find((item) => item.id === project.id);
          const launchable = canLaunch(project, wide);
          const unity = project.embedType === 'unity';
          const game = unity || project.category === 'games';
          const watch = !launchable && Boolean(project.videoUrl);
          const screenshots = !launchable && !watch && game && Boolean(project.gallery?.length);

          return (
            <article key={project.id} data-row={project.id}>
              <div className="catalogue-row">
                {project.posterUrl && (
                  <button className="catalogue-art" data-cursor="view" aria-label={`View ${project.title} case study`}
                    onClick={(event) => onDetails(project, event.currentTarget, false)}>
                    <ProjectCardVisual project={project} />
                  </button>
                )}
                <div className="catalogue-description">
                  {!archive && <p className="catalogue-kind">{project.categoryLabel}</p>}
                  <h3>{project.title}</h3>
                  <small className="catalogue-meta">{formatProjectMeta(project, wide)}</small>
                  <p>{story?.summary ?? project.tagline}</p>
                </div>
                <div className="catalogue-actions">
                  {launchable && (
                    <button className="launch" hidden={running} onClick={(event) => start(project, event.currentTarget)}
                      aria-label={`${game ? 'Play' : 'Try'} here: ${project.title}`}>
                      <PlayIcon /> {game ? 'Play here' : 'Try here'}
                    </button>
                  )}
                  {watch && (
                    <button onClick={(event) => onDetails(project, event.currentTarget, true)}
                      aria-label={`Watch video for ${project.title}`}>
                      <PlayIcon /> Watch video
                    </button>
                  )}
                  <button className="details" onClick={(event) => onDetails(project, event.currentTarget, false)}
                    aria-label={`${screenshots ? 'Screenshots and case study' : 'Case study'} for ${project.title}`}>
                    {screenshots ? 'Screenshots and case study' : 'Case study'}
                  </button>
                  {project.liveUrl && !running && (
                    <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                      {project.embedType ? 'Open in new tab' : project.liveLabel ?? 'Project page'}
                      <OpenInNewWindowIcon />
                    </a>
                  )}
                </div>
              </div>
            </article>
          );
        })}
        {visible.length === 0 && (
          <div className="catalogue-empty">
            <p>{collection === 'instant' ? 'No phone demos available right now.' : 'No matching projects.'}</p>
            <button type="button" onClick={() => filter('all')}>
              View all projects
            </button>
          </div>
        )}
      </div>
      {selection && (
        <ProjectModal key={selection.project.id} project={selection.project} trigger={selection.trigger}
          onClosed={closeStudy} inlinePreview onNext={nextStudy} autoplay={selection.autoplay}
          canLaunch={canLaunch(selection.project, wide)} />
      )}
    </section>
  );
}
