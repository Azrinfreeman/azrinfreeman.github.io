import { COMMERCIAL_HIGHLIGHTS, PROJECT_CATEGORIES, PROJECTS } from '../data/portfolio';
import type { EstimatorProjectType, ProjectCategory, ProjectItem } from '../types';
import { ProjectCardVisual } from './ProjectCardVisual';
import { UnderlineTabs } from './UnderlineTabs';

interface ProjectShowcaseProps {
  activeCategory: ProjectCategory;
  onSelectCategory: (category: ProjectCategory) => void;
  onOpenProject: (project: ProjectItem) => void;
  onEstimateSimilar: (estimateType: EstimatorProjectType) => void;
}

function hasMedia(project: ProjectItem): boolean {
  return Boolean(project.posterUrl || project.videoUrl);
}

function LedgerRow({
  project,
  onOpenProject,
}: {
  project: ProjectItem;
  onOpenProject: (project: ProjectItem) => void;
}) {
  return (
    <article className="project-card divider flex items-start gap-4 border-t py-4">
      <span
        aria-hidden="true"
        className="panel grid size-10 shrink-0 place-items-center font-display text-base text-[var(--text-secondary)]"
      >
        {project.title.charAt(0)}
      </span>
      <div className="min-w-0">
        <h3 className="text-base font-bold">{project.title}</h3>
        <p className="supporting-text mt-0.5 text-sm leading-relaxed">{project.tagline}</p>
        {project.stack.length > 0 && (
          <p className="supporting-text mt-1 text-sm">{project.stack.slice(0, 4).join(', ')}</p>
        )}
        <div className="mt-2 flex flex-wrap items-center gap-x-4">
          <button
            type="button"
            onClick={() => onOpenProject(project)}
            aria-label={`${project.videoUrl ? 'Demo and details' : 'Case study'} for ${project.title}`}
            className="text-link min-h-0"
          >
            {project.videoUrl ? 'Demo and details' : 'Case study'}
          </button>
          <a href={project.repoUrl} target="_blank" rel="noopener noreferrer" className="text-link min-h-0" aria-label={`${project.title} on GitHub`}>
            GitHub
          </a>
          {project.releaseUrl && (
            <a href={project.releaseUrl} target="_blank" rel="noopener noreferrer" className="text-link min-h-0">
              Release {project.releaseTag}
            </a>
          )}
          {project.liveUrl && (
            <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="text-link min-h-0">
              {project.liveLabel ?? 'Project page'}
            </a>
          )}
        </div>
      </div>
    </article>
  );
}

export function ProjectShowcase({
  activeCategory,
  onSelectCategory,
  onOpenProject,
  onEstimateSimilar,
}: ProjectShowcaseProps) {
  const filteredProjects = activeCategory === 'all'
    ? PROJECTS
    : PROJECTS.filter((project) => project.category === activeCategory);
  const mediaProjects = filteredProjects.filter(hasMedia);
  const ledgerProjects = filteredProjects.filter((project) => !hasMedia(project));
  const firstSpansWide = mediaProjects.length >= 3;

  return (
    <section id="projects" tabIndex={-1} className="page-width page-section">
      <h2 className="section-title">Projects and demos</h2>

      <div className="mt-5">
        <UnderlineTabs
          className="max-w-3xl"
          label="Filter projects by category"
          items={PROJECT_CATEGORIES.map((category) => {
            const count = category.id === 'all'
              ? PROJECTS.length
              : PROJECTS.filter((project) => project.category === category.id).length;
            return { id: category.id, label: `${category.label} (${count})` };
          })}
          activeId={activeCategory}
          onSelect={onSelectCategory}
        />
      </div>

      {mediaProjects.length > 0 && (
        <div className="mt-6 grid items-start gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {mediaProjects.map((project, index) => (
            <article
              key={project.id}
              className={`panel project-card min-w-0 p-3 sm:p-4 ${index === 0 && firstSpansWide ? 'lg:col-span-2' : ''}`}
            >
              {project.posterUrl && (
                <button
                  type="button"
                  onClick={() => onOpenProject(project)}
                  className={`media-stage media-zoom block w-full overflow-hidden ${index === 0 && firstSpansWide ? 'aspect-[2/1]' : 'aspect-video'}`}
                  aria-label={`Open details for ${project.title}`}
                >
                  <ProjectCardVisual project={project} />
                </button>
              )}
              <div className={project.posterUrl ? 'px-1 pt-3' : 'px-1'}>
                <p className="supporting-text text-sm">{project.categoryLabel}</p>
                <h3 className="display-title mt-1">{project.title}</h3>
                <p className="supporting-text mt-2 text-sm leading-relaxed">{project.tagline}</p>
                {project.disclosureNote && (
                  <p className="supporting-text mt-2 text-sm">{project.disclosureNote}</p>
                )}
                {project.aiDirectedNote && (
                  <p className="supporting-text mt-2 text-sm">AI-directed, personally reviewed and tested.</p>
                )}
                {project.stack.length > 0 && (
                  <p className="supporting-text mt-2 text-sm">{project.stack.slice(0, 4).join(', ')}</p>
                )}
              </div>

              <div className="divider mt-3 flex flex-wrap items-center gap-x-4 border-t px-1 pt-1">
                <button
                  type="button"
                  onClick={() => onOpenProject(project)}
                  aria-label={`${project.videoUrl ? 'Demo and details' : 'Case study'} for ${project.title}`}
                  className="text-link"
                >
                  {project.videoUrl ? 'Demo and details' : 'Case study'}
                </button>
                <a href={project.repoUrl} target="_blank" rel="noopener noreferrer" className="text-link" aria-label={`${project.title} on GitHub`}>
                  GitHub
                </a>
                {project.releaseUrl && (
                  <a href={project.releaseUrl} target="_blank" rel="noopener noreferrer" className="text-link">
                    Release {project.releaseTag}
                  </a>
                )}
                {project.liveUrl && (
                  <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="text-link">
                    {project.liveLabel ?? 'Project page'}
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      )}

      {ledgerProjects.length > 0 && (
        <div className={`mt-8 ${mediaProjects.length > 0 ? 'divider border-t' : ''}`}>
          {ledgerProjects.map((project) => (
            <LedgerRow key={project.id} project={project} onOpenProject={onOpenProject} />
          ))}
        </div>
      )}

      {activeCategory === 'all' && (
        <section aria-labelledby="commercial-title" className="mt-12">
          <h3 id="commercial-title" className="display-title">Commercial work</h3>
          <p className="supporting-text mt-2 text-sm">Closed-source client and employer projects.</p>
          <div className="mt-4 grid gap-x-8 gap-y-5 md:grid-cols-2">
            {COMMERCIAL_HIGHLIGHTS.map((item) => (
              <article key={item.id} className="divider border-t pt-4">
                <h4 className="text-base font-bold">{item.title}</h4>
                <p className="supporting-text mt-1 text-sm">{item.roleMeta}</p>
                <p className="supporting-text mt-2 text-sm leading-relaxed">{item.summary}</p>
                <p className="supporting-text mt-2 text-sm">{item.stack.join(', ')}</p>
                <button type="button" onClick={() => onEstimateSimilar(item.estimateType)} className="text-link">
                  Estimate a similar build
                </button>
              </article>
            ))}
          </div>
        </section>
      )}
    </section>
  );
}
