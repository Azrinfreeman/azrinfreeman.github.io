import { useEffect, useRef, useState } from 'react';
import { FileTextIcon, GitHubLogoIcon, LinkedInLogoIcon, PlayIcon } from '@radix-ui/react-icons';
import {
  AspectRatio,
  Box,
  Button,
  Card,
  Flex,
  Heading,
  Inset,
  Section,
  Separator,
  Tabs,
  Text,
} from '@radix-ui/themes';
import { PORTFOLIO_HERO, PROFILE, PROJECTS } from '../data/portfolio';
import type { ProjectItem } from '../types';

interface HeroShowreelProps {
  onOpenProject: (project: ProjectItem, trigger: HTMLButtonElement) => void;
}

const REEL_PROJECTS = PROJECTS.filter((project) => project.featuredInReel);

export function HeroShowreel({ onOpenProject }: HeroShowreelProps) {
  const [activeReelId, setActiveReelId] = useState(REEL_PROJECTS[0]?.id ?? '');
  const [playingSource, setPlayingSource] = useState<string | null>(null);
  const playerRef = useRef<HTMLVideoElement>(null);
  const activeProject =
    REEL_PROJECTS.find((project) => project.id === activeReelId) ?? REEL_PROJECTS[0];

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
    <Section id="top" size={{ initial: '2', sm: '3' }}>
      <Flex direction="column" gap="4">
        <Heading as="h1" size={{ initial: '7', sm: '8' }} weight="bold" style={{ maxWidth: '24ch' }}>
          {PORTFOLIO_HERO.headline}
        </Heading>

        <Text as="p" size={{ initial: '3', sm: '4' }} color="gray" style={{ maxWidth: '62ch' }}>
          {PORTFOLIO_HERO.subcopy}
        </Text>

        <Box asChild m="0" pl="4">
          <ul style={{ display: 'grid', gap: '0.25rem' }}>
            {PORTFOLIO_HERO.highlightPoints.map((point) => (
              <li key={point}>
                <Text size="2" color="gray">
                  {point}
                </Text>
              </li>
            ))}
          </ul>
        </Box>

        <Text as="p" size="2" color="gray">
          {PROFILE.location}
        </Text>

        <Flex wrap="wrap" gap="3" align="center" pt="1">
          <Button asChild size="3">
            <a href={PROFILE.resumeUrl} target="_blank" rel="noopener noreferrer">
              <FileTextIcon aria-hidden="true" />
              View Resume (PDF)
            </a>
          </Button>
          <Button asChild size="3" variant="surface" color="gray">
            <a href={PROFILE.linkedinUrl} target="_blank" rel="me noopener noreferrer">
              <LinkedInLogoIcon aria-hidden="true" />
              LinkedIn
            </a>
          </Button>
          <Button asChild size="3" variant="surface" color="gray">
            <a href={PROFILE.githubUrl} target="_blank" rel="me noopener noreferrer">
              <GitHubLogoIcon aria-hidden="true" />
              GitHub
            </a>
          </Button>
        </Flex>
      </Flex>

      {activeProject ? (
        <Box asChild mt="6">
          <section aria-label="Project demos">
            <Tabs.Root value={activeProject.id} onValueChange={handleSelectReel}>
              <Tabs.List wrap="wrap" size="2" aria-label="Choose a project demo">
                {REEL_PROJECTS.map((project) => (
                  <Tabs.Trigger key={project.id} value={project.id}>
                    {project.reelLabel ?? project.title}
                  </Tabs.Trigger>
                ))}
              </Tabs.List>

              <Tabs.Content value={activeProject.id} tabIndex={-1}>
                <Card size="3" variant="surface" mt="3">
                  <Inset clip="padding-box" side="top" pb="current">
                    <AspectRatio ratio={16 / 9}>
                      <Box className="media-matte" position="relative" width="100%" height="100%">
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
                            className="media-contain"
                          />
                        ) : (
                          <>
                            {activeProject.posterUrl ? (
                              <img
                                src={activeProject.posterUrl}
                                alt=""
                                className="media-cover"
                              />
                            ) : null}
                            {activeProject.videoUrl ? (
                              <Button
                                type="button"
                                size="2"
                                variant="solid"
                                aria-label={`Play demo for ${activeProject.title}`}
                                onClick={() => setPlayingSource(activeProject.videoUrl ?? null)}
                                style={{ position: 'absolute', bottom: '0.75rem', left: '0.75rem' }}
                              >
                                <PlayIcon aria-hidden="true" />
                                Play demo
                              </Button>
                            ) : null}
                          </>
                        )}
                      </Box>
                    </AspectRatio>
                  </Inset>

                  <Heading as="h2" size="4">
                    {activeProject.title}
                  </Heading>
                  <Text as="p" size="2" color="gray" mt="1">
                    {activeProject.tagline}
                  </Text>
                  {activeProject.disclosureNote ? (
                    <Text as="p" size="2" color="gray" mt="2">
                      {activeProject.disclosureNote}
                    </Text>
                  ) : null}

                  <Separator size="4" my="3" />

                  <Flex wrap="wrap" gap="3" align="center">
                    <Button
                      type="button"
                      variant="soft"
                      size="2"
                      onClick={(event) => {
                        setPlayingSource(null);
                        onOpenProject(activeProject, event.currentTarget);
                      }}
                    >
                      View case study
                    </Button>
                    {activeProject.loopVideoUrl ? (
                      <Button
                        type="button"
                        variant="ghost"
                        color="gray"
                        size="2"
                        onClick={() => setPlayingSource(activeProject.loopVideoUrl ?? null)}
                      >
                        Play short teaser
                      </Button>
                    ) : null}
                  </Flex>
                </Card>
              </Tabs.Content>
            </Tabs.Root>
          </section>
        </Box>
      ) : null}
    </Section>
  );
}
