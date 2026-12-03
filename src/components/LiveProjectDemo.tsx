import { useEffect, useRef, useState } from 'react';
import {
  EnterFullScreenIcon,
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
  onWatchVideo?: () => void;
}

function DemoFrame({ title, url, unity }: { title: string; url: string; unity: boolean }) {
  const [status, setStatus] = useState<'loading' | 'loaded' | 'slow'>('loading');

  useEffect(() => {
    if (status !== 'loading') {
      return;
    }
    const timer = window.setTimeout(() => setStatus('slow'), 12000);
    return () => {
      window.clearTimeout(timer);
    };
  }, [status]);

  return (
    <>
      <Box role="status" px="3" py="2" style={{ borderBottom: '1px solid var(--gray-a4)' }}>
        <Text size="2" color="gray">
          {status === 'loading' ? 'Loading demo…' : null}
          {status === 'slow'
            ? 'The demo is taking a while. You can reload it or open it in a new tab.'
            : null}
          {status === 'loaded' ? `${title} live preview` : null}
        </Text>
      </Box>
      <iframe
        title={`${title} live demo`}
        src={url}
        sandbox="allow-scripts"
        allowFullScreen={unity}
        referrerPolicy="no-referrer"
        onLoad={() => setStatus('loaded')}
        inert={status === 'loading'}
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
  onWatchVideo,
}: LiveProjectDemoProps) {
  const [frameVersion, setFrameVersion] = useState(0);
  const [frameSize, setFrameSize] = useState<'desktop' | 'phone'>('desktop');
  const [fullscreenError, setFullscreenError] = useState(false);
  const frameRef = useRef<HTMLDivElement>(null);
  const demoLoaded = frameVersion > 0;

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
      <section aria-label={`${title} live demo`}>
        <Flex wrap="wrap" align="center" gap="2">
          <Button
            type="button"
            variant={demoLoaded ? 'surface' : 'solid'}
            color={demoLoaded ? 'gray' : undefined}
            size="2"
            onClick={() => setFrameVersion((previous) => previous + 1)}
            className={unity ? 'unity-desktop-only-inline' : undefined}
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
          {onWatchVideo ? (
            <Button type="button" variant="ghost" color="gray" size="2" onClick={onWatchVideo}>
              Watch video
            </Button>
          ) : null}
        </Flex>

        {desktopOnly ? (
          <Callout.Root size="1" color="gray" variant="surface" mt="3">
            <Callout.Icon>
              <InfoCircledIcon aria-hidden="true" />
            </Callout.Icon>
            <Callout.Text>Best on desktop with a keyboard and mouse.</Callout.Text>
          </Callout.Root>
        ) : null}

        {demoLoaded ? (
          <Box mt="3" className={unity ? 'unity-desktop-only' : undefined}>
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

              {document.fullscreenEnabled ? (
                <Button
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
              style={{ maxWidth: frameSize === 'phone' ? '390px' : undefined }}
            >
              <Card size="1" variant="surface">
                <Inset clip="padding-box" side="all">
                  <DemoFrame key={frameVersion} title={title} url={url} unity={unity} />
                </Inset>
              </Card>
            </Box>

            <Text as="p" size="2" color="gray" mt="2">
              If the preview is blank or a feature needs browser storage, open the demo in a new
              tab.
            </Text>
          </Box>
        ) : null}
      </section>
    </Box>
  );
}
