import { formatChapterTime, projectPath, readProjectId } from '../portfolioRoutes';
import { useEffect, useRef, useState } from 'react';
import { CASE_STUDIES, FEATURED_STORIES, GENIUS_SCENES, SCREENSHOT_LABELS } from '../data/overrides';
import { PROFILE, PROJECTS } from '../data/portfolio';
import { useCopyFeedback } from '../hooks/useCopyFeedback';
import { playUiSound } from '../hooks/useUiSound';
import { Cross2Icon, InfoCircledIcon, CopyIcon, ArrowLeftIcon, ArrowRightIcon } from '@radix-ui/react-icons';
import {
  AspectRatio,
  Badge,
  Box,
  Button,
  Callout,
  Dialog,
  Flex,
  Grid,
  Heading,
  IconButton,
  SegmentedControl,
  Separator,
  Strong,
  Text,
} from '@radix-ui/themes';
import type { ProjectItem } from '../types';
import { LiveProjectDemo } from './LiveProjectDemo';
import { ProjectCardVisual } from './ProjectCardVisual';

type CloseAction = 'close' | 'launch' | 'replay';

interface ProjectModalProps {
  project: ProjectItem;
  trigger: HTMLButtonElement | null;
  onClosed: (action: CloseAction) => void;
  inlinePreview?: boolean;
  canLaunch?: boolean;
  autoplay?: boolean;
  onNext?: (project: ProjectItem) => void;
}

const readingOrder: ProjectItem[] = [];
for (const study of CASE_STUDIES) {
  const project = PROJECTS.find((item) => item.id === study.id);
  if (project) {
    readingOrder.push(project);
  }
}
for (const project of PROJECTS) {
  if (!readingOrder.includes(project)) {
    readingOrder.push(project);
  }
}

function shotLabel(src: string) {
  const scene = GENIUS_SCENES.find((item) => item.src === src);
  return scene?.label ?? SCREENSHOT_LABELS[src.split('/').at(-1) ?? ''];
}

function evidence(project: ProjectItem) {
  if (project.id === 'talentlink-job-portal-demo') {
    return 'Published as Student LMS';
  }
  if (project.id === 'unity-subscription-unlock') {
    return 'Tested prototype';
  }
  if (project.id === 'genius-upkk-adventure') {
    return 'Hanana Academy / Browser game';
  }
  if (project.id === 'e-lab-prime') {
    return 'Unity 6 / PHP & MySQL';
  }
  if (project.embedType && project.liveUrl) {
    return 'Public browser demo';
  }
  if (!project.repoUrl && project.liveUrl) {
    return 'Live client website';
  }
  if (project.releaseUrl) {
    return 'GitHub release';
  }
  return 'Public source';
}

export function ProjectModal({
  project, trigger, onClosed, inlinePreview, canLaunch, autoplay, onNext,
}: ProjectModalProps) {
  const { copy, copied, copyStatus } = useCopyFeedback('Link copied', 'Select and copy the link below.');
  const link = new URL(projectPath(project.id), window.location.origin).href;
  const position = readingOrder.indexOf(project);
  const next = readingOrder[position + 1] ?? readingOrder[0];
  const previous = readingOrder[position - 1] ?? readingOrder.at(-1);
  const study = CASE_STUDIES.find((item) => item.id === project.id);
  const engineering = useRef<HTMLDivElement>(null);
  const galleryRef = useRef<HTMLElement>(null);
  const filmstrip = useRef<HTMLDivElement>(null);
  const syncFilmstripRef = useRef(false);
  const email = `mailto:${PROFILE.email}?subject=${encodeURIComponent(project.title)}`;
  const [mediaTab, setMediaTab] = useState<'video' | 'gallery' | 'live'>(() => {
    if (project.videoUrl) {
      return 'video';
    }
    if (!project.gallery?.length && project.embedType && project.liveUrl) {
      return 'live';
    }
    return 'gallery';
  });
  const [activeShotIndex, setActiveShotIndex] = useState(0);
  const [failedShot, setFailedShot] = useState('');
  const [elapsed, setElapsed] = useState(0);
  const video = useRef<HTMLVideoElement>(null);
  const [videoFailed, setVideoFailed] = useState(false);
  const story = FEATURED_STORIES.find((item) => item.id === project.id);
  const currentChapter = story?.chapters.find((chapter) => chapter.seconds <= elapsed && elapsed < chapter.end);
  const genius = inlinePreview && project.id === 'genius-upkk-adventure';

  const hasVideo = Boolean(project.videoUrl);
  const hasGallery = Boolean(project.gallery?.length);
  const liveDemoUrl = !inlinePreview && project.embedType ? project.liveUrl : undefined;
  const showLive = Boolean(liveDemoUrl) && mediaTab === 'live';
  const showUnityPreview = showLive && project.embedType === 'unity';
  const showVideo = hasVideo && mediaTab === 'video';
  const displayedShot = mediaTab === 'gallery' ? project.gallery?.[activeShotIndex] : undefined;
  const unavailable = inlinePreview && failedShot === displayedShot?.src;
  let caption = displayedShot?.caption;
  if (inlinePreview && displayedShot && caption?.endsWith(` screenshot ${activeShotIndex + 1}`)) {
    caption = shotLabel(displayedShot.src) ?? caption;
  }
  const showMediaChoices = (hasVideo && hasGallery) || Boolean(liveDemoUrl);

  // Keep the dialog mounted until its exit animation ends; onCloseAutoFocus fires after it.
  const [action, setAction] = useState<CloseAction>('close');
  const [open, setOpen] = useState(true);

  useEffect(() => {
    const total = project.gallery?.length ?? 0;
    if (!inlinePreview || !open || mediaTab !== 'gallery' || total <= 1) {
      return;
    }

    function handleGalleryKey(event: KeyboardEvent) {
      if (
        event.defaultPrevented ||
        event.altKey ||
        event.ctrlKey ||
        event.metaKey ||
        event.shiftKey
      ) {
        return;
      }
      if (
        event.target instanceof Element &&
        event.target.closest(
          'input, textarea, select, [contenteditable], video, audio, [role="radio"], [role="radiogroup"]',
        )
      ) {
        return;
      }
      if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') {
        return;
      }
      const target = event.target instanceof Node ? event.target : null;
      const focusInGallery = Boolean(target && galleryRef.current?.contains(target));
      const focusAfterGallery = Boolean(
        !focusInGallery &&
        target &&
        galleryRef.current &&
        (galleryRef.current.compareDocumentPosition(target) & Node.DOCUMENT_POSITION_FOLLOWING),
      );
      if (focusAfterGallery) {
        return;
      }
      const dialog = galleryRef.current?.closest('.case-study');
      const heading = dialog?.querySelector('.study-heading');
      const visibleTop = heading?.getBoundingClientRect().bottom ?? dialog?.getBoundingClientRect().top ?? 0;
      const visibleBottom = dialog?.getBoundingClientRect().bottom ?? window.innerHeight;
      const mediaBox = galleryRef.current?.querySelector('[data-radix-aspect-ratio-wrapper]') ?? galleryRef.current;
      const galleryRect = (mediaBox ?? filmstrip.current)?.getBoundingClientRect();
      const galleryVisible = Boolean(
        galleryRect && galleryRect.bottom > visibleTop && galleryRect.top < visibleBottom,
      );
      if (!focusInGallery && !galleryVisible) {
        return;
      }
      event.preventDefault();
      const delta = event.key === 'ArrowRight' ? 1 : -1;
      syncFilmstripRef.current = true;
      setActiveShotIndex((previousIndex) => (previousIndex + delta + total) % total);
    }

    window.addEventListener('keydown', handleGalleryKey);
    return () => window.removeEventListener('keydown', handleGalleryKey);
  }, [inlinePreview, mediaTab, open, project.gallery]);

  useEffect(() => {
    if (!syncFilmstripRef.current) {
      return;
    }
    syncFilmstripRef.current = false;
    const target = filmstrip.current?.children[activeShotIndex];
    if (target instanceof HTMLElement) {
      target.scrollIntoView({ block: 'nearest', inline: 'nearest' });
    }
  }, [activeShotIndex]);

  return (
    <Dialog.Root open={open} onOpenChange={setOpen}>
      <Dialog.Content
        className={inlinePreview ? 'case-study' : undefined}
        onOpenAutoFocus={(event) => {
          if (inlinePreview && autoplay && video.current) {
            event.preventDefault();
            video.current.focus({ preventScroll: true });
            video.current.scrollIntoView({ block: 'center', behavior: 'instant' });
          }
        }}
        onCloseAutoFocus={(event) => {
          event.preventDefault();
          // History navigation or a related project can replace an open dialog.
          if (inlinePreview && open) {
            if (!readProjectId()) {
              const target = trigger?.isConnected ? trigger : document.getElementById('projects');
              target?.focus({ preventScroll: true });
            }
            return;
          }
          if (trigger?.isConnected) {
            trigger.focus({ preventScroll: true });
          }
          onClosed(action);
        }}
        maxWidth={inlinePreview || showUnityPreview ? '960px' : '820px'}
        style={{ maxHeight: 'calc(100dvh - 2rem)', overflowY: 'auto' }}
      >
        <Flex className={inlinePreview ? 'study-heading' : undefined} align="start" justify="between" gap="3" mb="3">
          <Box minWidth="0">
            {inlinePreview ? (
              <Text as="p" size="2" color="gray">{project.categoryLabel} / {evidence(project)}</Text>
            ) : (
              <Badge size="1" variant="soft" color="gray" mb="2">{project.categoryLabel}</Badge>
            )}
            <Dialog.Title size="6" mb="1">
              {project.title}
            </Dialog.Title>
            {!inlinePreview && (
              <Dialog.Description size="2" color="gray">{project.tagline}</Dialog.Description>
            )}
          </Box>
          <Dialog.Close>
            <IconButton
              type="button"
              variant="ghost"
              color="gray"
              size="2"
              aria-label="Close project details"
            >
              <Cross2Icon aria-hidden="true" />
            </IconButton>
          </Dialog.Close>
        </Flex>

        {inlinePreview && (
          <>
            <Dialog.Description size="3" mb="3">{study?.summary ?? project.tagline}</Dialog.Description>
            <Flex wrap="wrap" gap="2" align="center" mb="3" className="study-actions">
              {project.id === 'unity-subscription-unlock' && (
                <Button onClick={() => {
                  setAction('replay');
                  setOpen(false);
                }}>Replay a payment event <ArrowRightIcon /></Button>
              )}
              {canLaunch && (
                <Button onClick={() => {
                  setAction('launch');
                  setOpen(false);
                }}>
                  {project.embedType === 'unity' || project.category === 'games' ? 'Play here' : 'Try here'}
                </Button>
              )}
              {project.embedType && project.liveUrl && (
                <Button asChild variant="surface">
                  <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">Open in new tab</a>
                </Button>
              )}
              <Button variant="surface" onClick={() => {
                engineering.current?.focus({ preventScroll: true });
                engineering.current?.scrollIntoView({ block: 'start' });
              }}>Engineering</Button>
              <Button variant="surface" onClick={async () => {
                const ok = await copy(link);
                if (ok && inlinePreview) {
                  playUiSound('tap');
                }
              }}>
                <CopyIcon /> Copy project link
              </Button>
            </Flex>
            {project.embedType && project.liveUrl && !canLaunch && (
              <Text as="p" size="2" color="gray" mb="3">
                Use a desktop browser for the live demo. Copy the project link to try it on a computer.
              </Text>
            )}
            <div role="status">
              {copied && <Text size="2">{copyStatus}</Text>}
              {copyStatus && !copied && (
                <label>{copyStatus}
                  <input readOnly value={link} onFocus={(event) => event.currentTarget.select()} />
                </label>
              )}
            </div>
          </>
        )}

        <Separator size="4" mb="4" />

        {showMediaChoices ? (
          <Box mb="3">
            <SegmentedControl.Root
              value={mediaTab}
              onValueChange={(value) => setMediaTab(value as 'video' | 'gallery' | 'live')}
              size="2"
              aria-label="Project media"
            >
              {hasVideo ? <SegmentedControl.Item value="video">Video</SegmentedControl.Item> : null}
              {hasGallery ? (
                <SegmentedControl.Item value="gallery">Screenshots</SegmentedControl.Item>
              ) : null}
              {liveDemoUrl ? (
                <SegmentedControl.Item value="live">Live demo</SegmentedControl.Item>
              ) : null}
            </SegmentedControl.Root>
          </Box>
        ) : null}

        {showLive && liveDemoUrl ? (
          <LiveProjectDemo
            title={project.title}
            url={liveDemoUrl}
            unity={showUnityPreview}
            desktopOnly={
              project.mobileOk === false ||
              (project.mobileOk === undefined && project.embedType === 'unity')
            }
            onWatchVideo={hasVideo ? () => setMediaTab('video') : undefined}
          />
        ) : null}

        {showVideo ? (
          <AspectRatio ratio={16 / 9}>
            <Box
              className="media-matte"
              width="100%"
              height="100%"
              style={{ borderRadius: 'var(--radius-3)', overflow: 'hidden' }}
            >
              <video
                ref={video}
                onTimeUpdate={(event) => setElapsed(Math.floor(event.currentTarget.currentTime))}
                key={project.videoUrl}
                src={project.videoUrl}
                poster={project.posterUrl}
                aria-label={`${project.title} video demo`}
                controls
                playsInline
                preload={inlinePreview ? 'none' : 'metadata'}
                onError={() => setVideoFailed(true)}
                onLoadedData={() => setVideoFailed(false)}
                autoPlay={autoplay}
                className="media-contain"
              />
            </Box>
          </AspectRatio>
        ) : null}

        {inlinePreview && showVideo && videoFailed && (
          <Flex align="center" wrap="wrap" gap="3" mt="3">
            <Text role="status" size="2">The video couldn’t load.</Text>
            <Button variant="surface" onClick={() => {
              const player = video.current;
              if (player) {
                player.load();
                player.play().catch(() => player.focus());
              }
            }}>Retry video</Button>
            {hasGallery && (
              <Button onClick={() => setMediaTab('gallery')}>View screenshots</Button>
            )}
          </Flex>
        )}

        {inlinePreview && showVideo && !videoFailed && story && (
          <Flex className="study-chapters" wrap="wrap" gap="2" mt="2">
            {story.chapters.map((chapter) => (
              <Button key={chapter.seconds} aria-current={currentChapter === chapter ? 'step' : undefined}
                variant={currentChapter === chapter ? 'solid' : 'surface'} style={{ minHeight: 44 }}
                onClick={() => {
                  const player = video.current;
                  if (player) {
                    player.currentTime = chapter.seconds;
                    setElapsed(chapter.seconds);
                    player.play().catch(() => player.focus());
                  }
                }}>
                <span>{formatChapterTime(chapter.seconds)}</span> {chapter.label}
              </Button>
            ))}
          </Flex>
        )}

        {displayedShot ? (
          <Box asChild m="0">
            <figure ref={galleryRef} className={genius ? 'portrait-gallery' : undefined}>
              <AspectRatio ratio={genius ? 1 : 16 / 9}>
                <Box
                  className="media-matte"
                  width="100%"
                  height="100%"
                  style={{ borderRadius: 'var(--radius-3)', overflow: 'hidden' }}
                >
                  {unavailable ? (
                    <Flex height="100%" direction="column" align="center" justify="center" gap="2">
                      <Text role="status" style={{ color: 'white' }}>Screenshot unavailable.</Text>
                      <Button onClick={() => setFailedShot('')}>Retry screenshot</Button>
                    </Flex>
                  ) : (
                    <img key={displayedShot.src} src={displayedShot.src} alt={caption}
                      className="media-contain" onError={() => setFailedShot(displayedShot.src)} />
                  )}
                </Box>
              </AspectRatio>
              <Text as="p" size="2" color="gray" mt="2" aria-live="polite">
                {inlinePreview && <span className="shot-count">{activeShotIndex + 1} / {project.gallery?.length}</span>}
                {caption}
              </Text>
              <Flex ref={filmstrip} className={inlinePreview ? 'study-filmstrip' : undefined} wrap="wrap" gap="2" mt="3" role="group" aria-label="Choose a screenshot">
                {project.gallery?.map((shot, index) => (
                  inlinePreview ? (
                    <button key={shot.src} type="button" aria-pressed={index === activeShotIndex}
                      onClick={() => setActiveShotIndex(index)}>
                      <img key={failedShot === shot.src ? 'unavailable' : 'preview'} src={shot.src} alt="" onError={(event) => {
                        event.currentTarget.style.visibility = 'hidden';
                      }} />
                      {shotLabel(shot.src) ?? `View ${index + 1}`}
                    </button>
                  ) : (
                  <Button
                    key={shot.src}
                    type="button"
                    size="1"
                    variant={index === activeShotIndex ? 'solid' : 'surface'}
                    color={index === activeShotIndex ? undefined : 'gray'}
                    aria-pressed={index === activeShotIndex}
                    aria-label={`Screenshot ${index + 1}: ${shot.caption}`}
                    onClick={() => setActiveShotIndex(index)}
                  >
                    {index + 1}
                  </Button>
                  )
                ))}
              </Flex>
              {inlinePreview && !unavailable && (
                <Button asChild variant="ghost" mt="3" style={{ minHeight: 44 }}>
                  <a href={displayedShot.src} target="_blank" rel="noopener noreferrer">View larger screenshot</a>
                </Button>
              )}
            </figure>
          </Box>
        ) : null}

        {!showLive && !showVideo && !displayedShot && project.posterUrl ? (
          <AspectRatio ratio={16 / 9}>
            <Box
              className="media-matte"
              width="100%"
              height="100%"
              style={{ borderRadius: 'var(--radius-3)', overflow: 'hidden' }}
            >
              <ProjectCardVisual project={project} />
            </Box>
          </AspectRatio>
        ) : null}

        <Grid ref={engineering} tabIndex={inlinePreview ? -1 : undefined}
          className={inlinePreview ? 'study-engineering' : undefined} columns={{ initial: '1', sm: '2' }} gap="5" mt="5">
          <Box asChild>
            <section>
              <Heading as="h3" size="3" mb="1">
                {inlinePreview ? 'The challenge' : 'The problem'}
              </Heading>
              <Text as="p" size="2" color="gray">
                {project.problem}
              </Text>
            </section>
          </Box>
          <Box asChild>
            <section>
              <Heading as="h3" size="3" mb="1">
                What I built
              </Heading>
              <Text as="p" size="2" color="gray">
                {project.solution}
              </Text>
            </section>
          </Box>
        </Grid>

        {project.highlights.length > 0 ? (
          <Box asChild mt="4">
            <section>
              <Heading as="h3" size="3" mb="2">
                How it works
              </Heading>
              <Box asChild m="0" pl="4">
                <ul style={{ display: 'grid', gap: '0.25rem' }}>
                  {project.highlights.map((item) => (
                    <li key={item}>
                      <Text size="2" color="gray">
                        {item}
                      </Text>
                    </li>
                  ))}
                </ul>
              </Box>
            </section>
          </Box>
        ) : null}

        {project.stack.length > 0 ? (
          <Text as="p" size="2" color="gray" mt="4">
            <Strong>Stack:</Strong> {project.stack.join(', ')}
          </Text>
        ) : null}

        {project.disclosureNote || project.aiDirectedNote ? (
          <Callout.Root color="gray" variant="surface" size="1" mt="4">
            <Callout.Icon>
              <InfoCircledIcon aria-hidden="true" />
            </Callout.Icon>
            <Callout.Text>
              {project.disclosureNote ? (
                <Text as="span" style={{ display: 'block' }}>
                  {project.disclosureNote}
                </Text>
              ) : null}
              {project.aiDirectedNote ? (
                <Text as="span" style={{ display: 'block' }}>
                  {project.aiDirectedNote}
                </Text>
              ) : null}
            </Callout.Text>
          </Callout.Root>
        ) : null}

        {(project.repoUrl ||
          project.releaseUrl ||
          (project.liveUrl && !(inlinePreview && project.embedType)) ||
          Boolean(project.extraLinks?.length)) ? (
          <>
            <Separator size="4" my="4" />

            <Flex wrap="wrap" align="center" gap="3">
              {project.repoUrl ? (
                <Button asChild size="2">
                  <a href={project.repoUrl} target="_blank" rel="noopener noreferrer">
                    {project.id === 'talentlink-job-portal-demo' ? 'Demo source' : 'GitHub source'}
                  </a>
                </Button>
              ) : null}
              {project.releaseUrl ? (
                <Button asChild size="2" variant="soft">
                  <a href={project.releaseUrl} target="_blank" rel="noopener noreferrer">
                    Release {project.releaseTag}
                  </a>
                </Button>
              ) : null}
              {project.liveUrl && !(inlinePreview && project.embedType) ? (
                <Button asChild size="2" variant={project.repoUrl ? 'soft' : undefined}>
                  <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                    {project.liveLabel ?? 'Project page'}
                  </a>
                </Button>
              ) : null}
              {project.extraLinks?.map((link) => (
                <Button key={link.url} asChild size="2" variant="soft">
                  <a href={link.url} target="_blank" rel="noopener noreferrer">
                    {link.label}
                  </a>
                </Button>
              ))}
            </Flex>
          </>
        ) : null}
        {inlinePreview && (
          <>
            <Separator size="4" my="4" />
            <Flex wrap="wrap" justify="between" align="center" gap="3">
              <Box>
                <a href={email}>
                  Email Azrin about this project
                </a>
                <Text as="p" color="gray" size="2">{PROFILE.email}</Text>
              </Box>
              <a href={PROFILE.resumeUrl} target="_blank" rel="noopener noreferrer">Résumé</a>
            </Flex>
            {onNext && previous && next && readingOrder.length > 1 && (
              <nav className="study-navigation" aria-label="Case studies">
                <button onClick={() => onNext(previous)}>
                  <span><ArrowLeftIcon /> Previous</span>{previous.title}
                </button>
                <small>{position + 1} / {readingOrder.length}</small>
                <button onClick={() => onNext(next)}>
                  <span>Next <ArrowRightIcon /></span>{next.title}
                </button>
              </nav>
            )}
          </>
        )}
      </Dialog.Content>
    </Dialog.Root>
  );
}
