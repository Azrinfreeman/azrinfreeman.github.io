import { useState } from 'react';
import { Cross2Icon, InfoCircledIcon } from '@radix-ui/react-icons';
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

interface ProjectModalProps {
  project: ProjectItem;
  trigger: HTMLButtonElement;
  onClosed: () => void;
}

export function ProjectModal({ project, trigger, onClosed }: ProjectModalProps) {
  const [mediaTab, setMediaTab] = useState<'video' | 'gallery' | 'live'>(
    project.videoUrl
      ? 'video'
      : project.gallery?.length
        ? 'gallery'
        : project.embedType && project.liveUrl
          ? 'live'
          : 'gallery',
  );
  const [activeShotIndex, setActiveShotIndex] = useState(0);

  const hasVideo = Boolean(project.videoUrl);
  const hasGallery = Boolean(project.gallery?.length);
  const liveDemoUrl = project.embedType ? project.liveUrl : undefined;
  const showLive = Boolean(liveDemoUrl) && mediaTab === 'live';
  const showUnityPreview = showLive && project.embedType === 'unity';
  const showVideo = hasVideo && mediaTab === 'video';
  const displayedShot = mediaTab === 'gallery' ? project.gallery?.[activeShotIndex] : undefined;
  const showMediaChoices = (hasVideo && hasGallery) || Boolean(liveDemoUrl);

  // Keep the dialog mounted until its exit animation ends; onCloseAutoFocus fires after it.
  const [open, setOpen] = useState(true);

  return (
    <Dialog.Root open={open} onOpenChange={setOpen}>
      <Dialog.Content
        onCloseAutoFocus={(event) => {
          event.preventDefault();
          if (trigger.isConnected) {
            trigger.focus({ preventScroll: true });
          }
          onClosed();
        }}
        maxWidth={showUnityPreview ? '1080px' : '820px'}
        style={{ maxHeight: 'calc(100dvh - 2rem)', overflowY: 'auto' }}
      >
        <Flex align="start" justify="between" gap="3" mb="3">
          <Box minWidth="0">
            <Badge size="1" variant="soft" color="gray" mb="2">
              {project.categoryLabel}
            </Badge>
            <Dialog.Title size="6" mb="1">
              {project.title}
            </Dialog.Title>
            <Dialog.Description size="2" color="gray">
              {project.tagline}
            </Dialog.Description>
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
                key={project.videoUrl}
                src={project.videoUrl}
                poster={project.posterUrl}
                aria-label={`${project.title} video demo`}
                controls
                playsInline
                preload="metadata"
                className="media-contain"
              />
            </Box>
          </AspectRatio>
        ) : null}

        {displayedShot ? (
          <Box asChild m="0">
            <figure key={displayedShot.src}>
              <AspectRatio ratio={16 / 9}>
                <Box
                  className="media-matte"
                  width="100%"
                  height="100%"
                  style={{ borderRadius: 'var(--radius-3)', overflow: 'hidden' }}
                >
                  <img src={displayedShot.src} alt="" className="media-contain" />
                </Box>
              </AspectRatio>
              <Text as="p" size="2" color="gray" mt="2">
                {displayedShot.caption}
              </Text>
              <Flex wrap="wrap" gap="2" mt="3" role="group" aria-label="Choose a screenshot">
                {project.gallery?.map((shot, index) => (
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
                ))}
              </Flex>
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

        <Grid columns={{ initial: '1', sm: '2' }} gap="5" mt="5">
          <Box asChild>
            <section>
              <Heading as="h3" size="3" mb="1">
                The problem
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

        <Separator size="4" my="4" />

        <Flex wrap="wrap" align="center" gap="3">
          <Button asChild size="2">
            <a href={project.repoUrl} target="_blank" rel="noopener noreferrer">
              GitHub source
            </a>
          </Button>
          {project.releaseUrl ? (
            <Button asChild size="2" variant="soft">
              <a href={project.releaseUrl} target="_blank" rel="noopener noreferrer">
                Release {project.releaseTag}
              </a>
            </Button>
          ) : null}
          {project.liveUrl ? (
            <Button asChild size="2" variant="soft">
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
      </Dialog.Content>
    </Dialog.Root>
  );
}
