import { srcSetFor } from '../data/imageCopies';
import { Flex } from '@radix-ui/themes';
import type { ProjectItem } from '../types';

interface ProjectCardVisualProps {
  project: ProjectItem;
}

export function ProjectCardVisual({ project }: ProjectCardVisualProps) {
  if (!project.posterUrl) {
    return null;
  }

  const isAppIcon = project.visualVariant === 'betternotes';
  const fitClass = project.id === 'monitor-remote' ? 'media-contain' : 'media-cover';

  if (isAppIcon) {
    return (
      <Flex
        align="center"
        justify="center"
        height="100%"
        style={{ backgroundColor: 'var(--gray-3)' }}
      >
        <img
          src={project.posterUrl}
          alt="BetterNotes app icon"
          loading="lazy"
          style={{ width: 80, height: 80, borderRadius: 'var(--radius-3)' }}
        />
      </Flex>
    );
  }

  return (
    <img
      srcSet={srcSetFor(project.posterUrl)}
      sizes="(max-width: 600px) calc(100vw - 53px), (max-width: 1100px) 100vw, 620px"
      src={project.posterUrl}
      alt=""
      loading="lazy"
      className={fitClass}
    />
  );
}
