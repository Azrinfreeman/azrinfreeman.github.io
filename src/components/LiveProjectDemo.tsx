import { useEffect, useRef, useState } from 'react';
import {
  EnterFullScreenIcon,
  ExitFullScreenIcon,
  InfoCircledIcon,
  OpenInNewWindowIcon,
  PlayIcon,
  ReloadIcon,
} from '@radix-ui/react-icons';
import { Box, Button, Callout, Card, Flex, Inset, SegmentedControl, Text } from '@radix-ui/themes';

interface LiveProjectDemoProps {
  title: string;
  url: string;
  desktopOnly: boolean;
  unity: boolean;
  game?: boolean;
  onWatchVideo?: () => void;
  onExit?: () => void;
  fallback?: string;
  hasVideo?: boolean;
  poster?: string;
}

function DemoFrame({ title, url, unity, poster }: Pick<LiveProjectDemoProps, 'title' | 'url' | 'unity' | 'poster'>) {
  const [pending, setPending] = useState(true);
  const [showHelp, setShowHelp] = useState(false);

  // A cross-origin load event cannot confirm that Unity started or that embedding succeeded.
  useEffect(() => {
    const timer = window.setTimeout(() => setShowHelp(true), 12000);
    return () => window.clearTimeout(timer);
  }, []);

  let hint = 'Click inside the demo to interact.';
  if (pending) {
    hint = 'Opening demo…';
  } else if (unity) {
    hint = 'Click inside the game to use the keyboard and mouse.';
  }
  if (showHelp) {
    hint = 'Blank screen? Reload or open the demo in a new tab.';
  }

  return (
    <>
      <Flex className="demo-status" align="center" justify="between" gap="2" px="3" py="2">
        <Text role="status" size="2" color="gray">{hint}</Text>
        <Button className="exit-fullscreen" variant="surface" color="gray"
          onClick={() => document.exitFullscreen()}>
          <ExitFullScreenIcon /> Exit fullscreen
        </Button>
      </Flex>
      {pending && poster && !showHelp && <img className="demo-poster" src={poster} alt="" />}
      <iframe
        title={`${title} live demo`}
        src={url}
        sandbox="allow-scripts allow-same-origin allow-forms"
        allowFullScreen={unity}
        referrerPolicy="no-referrer"
        onLoad={() => setPending(false)}
        className={unity ? 'live-demo-frame live-demo-frame--unity' : 'live-demo-frame'}
      />
    </>
  );
}

export function LiveProjectDemo({
  title,
  url,
  desktopOnly,
  unity,
  game = unity,
  onWatchVideo,
  onExit,
  fallback,
  hasVideo,
  poster,
}: LiveProjectDemoProps) {
  const [frameVersion, setFrameVersion] = useState(onExit ? 1 : 0);
  const [frameSize, setFrameSize] = useState<'desktop' | 'phone'>('desktop');
  const [fullscreenError, setFullscreenError] = useState(false);
  const frameRef = useRef<HTMLDivElement>(null);
  const fullscreenButton = useRef<HTMLButtonElement>(null);
  const toolbar = useRef<HTMLDivElement>(null);
  const [away, setAway] = useState(false);
  const inline = Boolean(onExit);

  function returnToDemo() {
    toolbar.current?.querySelector('button')?.focus({ preventScroll: true });
    toolbar.current?.scrollIntoView({ block: 'start' });
  }

  useEffect(() => {
    const controls = toolbar.current;
    if (!inline || !controls) {
      return;
    }
    returnToDemo();
    const observer = new IntersectionObserver(([entry]) => setAway(!entry.isIntersecting));
    observer.observe(controls.parentElement ?? controls);
    return () => observer.disconnect();
  }, [inline]);

  const demoLoaded = frameVersion > 0;

  useEffect(() => {
    const stage = frameRef.current;
    if (!stage) {
      return;
    }

    // Edge can reset the page scroll when leaving fullscreen.
    function restoreInlineView() {
      if (document.fullscreenElement === stage) {
        stage?.querySelector<HTMLButtonElement>('.exit-fullscreen')?.focus({ preventScroll: true });
      } else if (!document.fullscreenElement) {
        fullscreenButton.current?.focus({ preventScroll: true });
        if (inline) {
          toolbar.current?.scrollIntoView({ block: 'start', behavior: 'instant' });
        }
      }
    }

    stage.addEventListener('fullscreenchange', restoreInlineView);
    return () => stage.removeEventListener('fullscreenchange', restoreInlineView);
  }, [inline, demoLoaded]);

  async function enterFullscreen() {
    setFullscreenError(false);
    try {
      await frameRef.current?.requestFullscreen();
    } catch {
      setFullscreenError(true);
    }
  }

  return (
    <Box asChild>
      <section className={inline ? 'inline-demo' : undefined} aria-label={`${title} live demo`}>
        {away && (
          <button className="return-demo" onClick={returnToDemo} aria-label={`Return to ${title}`}>
            <PlayIcon /> Return to demo
          </button>
        )}
        <Flex ref={toolbar} wrap="wrap" align="center" gap="2">
          {inline && <strong>{title}</strong>}
          {onExit && <button className="primary" onClick={onExit}>{game ? 'Exit game' : 'Exit demo'}</button>}
          {onExit && document.fullscreenEnabled && (
            <Button ref={fullscreenButton} variant="surface" color="gray" onClick={enterFullscreen}>
              <EnterFullScreenIcon /> Fullscreen
            </Button>
          )}
          <Button
            type="button"
            variant={demoLoaded ? 'surface' : 'solid'}
            color={demoLoaded ? 'gray' : undefined}
            size="2"
            onClick={() => {
              if (onExit && !window.confirm('Reload the demo? Unsaved progress may be lost.')) {
                return;
              }
              setFrameVersion((previous) => previous + 1);
            }}
            className={unity && !onExit ? 'unity-desktop-only-inline' : undefined}
          >
            {demoLoaded ? <ReloadIcon aria-hidden="true" /> : <PlayIcon aria-hidden="true" />}
            {demoLoaded ? 'Reload demo' : 'Load demo'}
          </Button>
          <Button asChild variant="surface" color="gray" size="2">
            <a href={url} target="_blank" rel="noopener noreferrer">
              <OpenInNewWindowIcon aria-hidden="true" />
              Open in new tab
            </a>
          </Button>
          {fallback && (
            <Button asChild variant="ghost" color="gray" size="2">
              <a href={fallback} target="_blank" rel="noopener noreferrer">
                {hasVideo ? 'Watch video' : 'View screenshot'} <OpenInNewWindowIcon />
              </a>
            </Button>
          )}
          {onWatchVideo ? (
            <Button type="button" variant="ghost" color="gray" size="2" onClick={onWatchVideo}>
              Watch video
            </Button>
          ) : null}
        </Flex>

        {onExit && desktopOnly && (
          <p className="demo-narrow-notice">For the best view, widen the window. Your demo is still running.</p>
        )}
        {desktopOnly && !onExit ? (
          <Callout.Root size="1" color="gray" variant="surface" mt="3">
            <Callout.Icon>
              <InfoCircledIcon aria-hidden="true" />
            </Callout.Icon>
            <Callout.Text>Best on desktop with a keyboard and mouse.</Callout.Text>
          </Callout.Root>
        ) : null}

        {demoLoaded ? (
          <Box mt="3" className={unity && !onExit ? 'unity-desktop-only' : undefined}>
            <Flex wrap="wrap" align="center" gap="3" mb="3">
              {!desktopOnly ? (
                <Box display={{ initial: 'none', sm: 'block' }}>
                  <SegmentedControl.Root
                    value={frameSize}
                    onValueChange={(value) => setFrameSize(value as 'desktop' | 'phone')}
                    size="1"
                    aria-label="Preview width"
                  >
                    <SegmentedControl.Item value="desktop">Desktop</SegmentedControl.Item>
                    <SegmentedControl.Item value="phone">Phone</SegmentedControl.Item>
                  </SegmentedControl.Root>
                </Box>
              ) : null}

              {!onExit && document.fullscreenEnabled ? (
                <Button
                  ref={fullscreenButton}
                  type="button"
                  variant="surface"
                  color="gray"
                  size="1"
                  onClick={enterFullscreen}
                >
                  <EnterFullScreenIcon aria-hidden="true" />
                  Fullscreen
                </Button>
              ) : null}
            </Flex>

            {fullscreenError ? (
              <Callout.Root size="1" color="gray" variant="surface" mb="3" role="status">
                <Callout.Icon>
                  <InfoCircledIcon aria-hidden="true" />
                </Callout.Icon>
                <Callout.Text>
                  Fullscreen is unavailable. Open the demo in a new tab.
                </Callout.Text>
              </Callout.Root>
            ) : null}

            <Box
              ref={frameRef}
              mx="auto"
              className={
                frameSize === 'phone' ? 'live-demo-stage live-demo-phone' : 'live-demo-stage'
              }
            >
              <Card size="1" variant="surface">
                <Inset clip="padding-box" side="all">
                  <DemoFrame key={frameVersion} title={title} url={url} unity={unity} poster={poster} />
                </Inset>
              </Card>
            </Box>

            {!inline && (
              <Text as="p" size="2" color="gray" mt="2">
                If the preview is blank or a feature needs browser storage, open the demo in a new tab.
              </Text>
            )}
          </Box>
        ) : null}
      </section>
    </Box>
  );
}
