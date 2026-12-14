import { Fragment } from 'react';
import {
  AspectRatio,
  Avatar,
  Badge,
  Box,
  Button,
  Card,
  Flex,
  Grid,
  Heading,
  Inset,
  Link,
  Section,
  Separator,
  Tabs,
  Text,
} from '@radix-ui/themes';
import { COMMERCIAL_HIGHLIGHTS, PROJECT_CATEGORIES, PROJECTS } from '../data/portfolio';
import type { ProjectCategory, ProjectItem } from '../types';
import { ProjectCardVisual } from './ProjectCardVisual';

interface ProjectShowcaseProps {
  activeCategory: ProjectCategory;
  onSelectCategory: (category: ProjectCategory) => void;
  onOpenProject: (project: ProjectItem, trigger: HTMLButtonElement) => void;
  showHeading?: boolean;
}

function hasMedia(project: ProjectItem): boolean {
  return Boolean(project.posterUrl || project.videoUrl);
}

function LedgerRow({
  project,
  onOpenProject,
}: {
  project: ProjectItem;
  onOpenProject: ProjectShowcaseProps['onOpenProject'];
}) {
  const detailsLabel = project.videoUrl ? 'Demo and details' : 'Case study';

  return (
    <Box asChild>
      <article>
        <Flex align="start" gap="3">
          <Avatar
            size="3"
            variant="soft"
            color="gray"
            fallback={project.title.charAt(0)}
            aria-hidden="true"
          />
          <Box minWidth="0" flexGrow="1">
            <Heading as="h3" size="4" mb="1">
              {project.title}
            </Heading>
            <Text as="p" size="2" color="gray">
              {project.tagline}
            </Text>
            {project.stack.length > 0 ? (
              <Text as="p" size="2" color="gray" mt="1">
                {project.stack.slice(0, 4).join(' · ')}
              </Text>
            ) : null}
            <Flex wrap="wrap" align="center" gap="3" mt="2">
              <Button
                type="button"
                variant="soft"
                size="1"
                onClick={(event) => onOpenProject(project, event.currentTarget)}
                aria-label={`${detailsLabel} for ${project.title}`}
              >
                {detailsLabel}
              </Button>
              {project.repoUrl ? (
                <Link
                  href={project.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  size="2"
                  aria-label={`${project.title} on GitHub`}
                >
                  GitHub
                </Link>
              ) : null}
              {project.releaseUrl ? (
                <Link href={project.releaseUrl} target="_blank" rel="noopener noreferrer" size="2">
                  Release {project.releaseTag}
                </Link>
              ) : null}
              {project.liveUrl ? (
                <Link href={project.liveUrl} target="_blank" rel="noopener noreferrer" size="2">
                  {project.liveLabel ?? 'Project page'}
                </Link>
              ) : null}
              {project.extraLinks?.map((link) => (
                <Link
                  key={link.url}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  size="2"
                >
                  {link.label}
                </Link>
              ))}
            </Flex>
          </Box>
        </Flex>
      </article>
    </Box>
  );
}

export function ProjectShowcase({
  activeCategory,
  onSelectCategory,
  onOpenProject,
  showHeading = true,
}: ProjectShowcaseProps) {
  const filteredProjects =
    activeCategory === 'all'
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === activeCategory);
  const mediaProjects = filteredProjects.filter(hasMedia);
  const ledgerProjects = filteredProjects.filter((project) => !hasMedia(project));

  return (
    <Section id="projects" tabIndex={-1} size={showHeading ? { initial: '2', sm: '3' } : '1'}>
      {showHeading && <Heading as="h2" size="6" mb="4">Projects and demos</Heading>}

      <Tabs.Root
        value={activeCategory}
        onValueChange={(value) => onSelectCategory(value as ProjectCategory)}
      >
        <Tabs.List wrap="wrap" size="2" aria-label="Filter projects by category">
          {PROJECT_CATEGORIES.map((category) => {
            const count =
              category.id === 'all'
                ? PROJECTS.length
                : PROJECTS.filter((project) => project.category === category.id).length;

            return (
              <Tabs.Trigger key={category.id} value={category.id}>
                {category.label}
                <Badge size="1" variant="soft" color="gray" ml="2">
                  {count}
                </Badge>
              </Tabs.Trigger>
            );
          })}
        </Tabs.List>

        <Tabs.Content value={activeCategory} tabIndex={-1}>
          {mediaProjects.length > 0 ? (
            <Grid columns={{ initial: '1', sm: '2', xl: '3' }} gap="4" mt="5">
              {mediaProjects.map((project) => {
                const detailsLabel = project.videoUrl ? 'Demo and details' : 'Case study';

                return (
                  <Card key={project.id} size="2" variant="surface" asChild>
                    <article>
                      <Flex direction="column" justify="between" height="100%" gap="3">
                        <Box>
                          {project.posterUrl ? (
                            <Inset clip="padding-box" side="top" pb="current">
                              <button
                                type="button"
                                onClick={(event) => onOpenProject(project, event.currentTarget)}
                                className="card-media-button"
                                aria-label={`Open details for ${project.title}`}
                              >
                                <AspectRatio ratio={16 / 9}>
                                  <Box className="media-matte" width="100%" height="100%">
                                    <ProjectCardVisual project={project} />
                                  </Box>
                                </AspectRatio>
                              </button>
                            </Inset>
                          ) : null}

                          <Flex align="center" justify="between" gap="2" mb="2">
                            <Badge size="1" variant="soft" color="gray">
                              {project.categoryLabel}
                            </Badge>
                            {project.durationBadge ? (
                              <Text size="1" color="gray">
                                {project.durationBadge}
                              </Text>
                            ) : null}
                          </Flex>

                          <Heading as="h3" size="4" mb="1">
                            {project.title}
                          </Heading>
                          <Text as="p" size="2" color="gray">
                            {project.tagline}
                          </Text>

                          {project.disclosureNote ? (
                            <Text as="p" size="2" color="gray" mt="2">
                              {project.disclosureNote}
                            </Text>
                          ) : null}

                          {project.aiDirectedNote ? (
                            <Text as="p" size="2" color="gray" mt="2">
                              AI-directed, personally reviewed and tested.
                            </Text>
                          ) : null}

                          {project.stack.length > 0 ? (
                            <Text as="p" size="1" color="gray" mt="2">
                              {project.stack.slice(0, 4).join(' · ')}
                            </Text>
                          ) : null}
                        </Box>

                        <Box>
                          <Separator size="4" mb="3" />
                          <Flex wrap="wrap" align="center" gap="3">
                            <Button
                              type="button"
                              variant="soft"
                              size="1"
                              onClick={(event) => onOpenProject(project, event.currentTarget)}
                              aria-label={`${detailsLabel} for ${project.title}`}
                            >
                              {detailsLabel}
                            </Button>
                            {project.repoUrl ? (
                              <Link
                                href={project.repoUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                size="2"
                                aria-label={`${project.title} on GitHub`}
                              >
                                GitHub
                              </Link>
                            ) : null}
                            {project.releaseUrl ? (
                              <Link
                                href={project.releaseUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                size="2"
                              >
                                Release {project.releaseTag}
                              </Link>
                            ) : null}
                            {project.liveUrl ? (
                              <Link
                                href={project.liveUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                size="2"
                              >
                                {project.liveLabel ?? 'Project page'}
                              </Link>
                            ) : null}
                            {project.extraLinks?.map((link) => (
                              <Link
                                key={link.url}
                                href={link.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                size="2"
                              >
                                {link.label}
                              </Link>
                            ))}
                          </Flex>
                        </Box>
                      </Flex>
                    </article>
                  </Card>
                );
              })}
            </Grid>
          ) : null}

          {ledgerProjects.length > 0 ? (
            <Card size="2" variant="surface" mt="5">
              {ledgerProjects.map((project, index) => (
                <Fragment key={project.id}>
                  {index > 0 ? <Separator size="4" my="3" /> : null}
                  <LedgerRow project={project} onOpenProject={onOpenProject} />
                </Fragment>
              ))}
            </Card>
          ) : null}

          {activeCategory === 'all' ? (
            <CommercialWork />
          ) : null}
        </Tabs.Content>
      </Tabs.Root>
    </Section>
  );
}

export function CommercialWork() {
  return (
    <Box asChild mt="6">
      <section aria-labelledby="commercial-title">
        <Separator size="4" mb="6" />
        <Heading as="h3" id="commercial-title" size="5" mb="1">
          Commercial work
        </Heading>
        <Text as="p" size="2" color="gray" mb="4">
          Closed-source client and employer projects.
        </Text>
        <Grid columns={{ initial: '1', sm: '2' }} gap="4">
          {COMMERCIAL_HIGHLIGHTS.map((item) => (
            <Card key={item.id} size="2" variant="surface" asChild>
              <article>
                <Heading as="h4" size="3" mb="1">
                  {item.title}
                </Heading>
                <Text as="p" size="2" color="gray" mb="2">
                  {item.roleMeta}
                </Text>
                <Text as="p" size="2" mb="2">
                  {item.summary}
                </Text>
                <Text as="p" size="1" color="gray">
                  {item.stack.join(' · ')}
                </Text>
              </article>
            </Card>
          ))}
        </Grid>
      </section>
    </Box>
  );
}
