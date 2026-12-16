import { lazy, Suspense, useCallback, useEffect, useState } from 'react';
import { FileTextIcon, GitHubLogoIcon, LinkedInLogoIcon } from '@radix-ui/react-icons';
import { Button, Flex, IconButton, Separator } from '@radix-ui/themes';
import { AboutBand } from './components/AboutBand';
import { BackendPlayground } from './components/BackendPlayground';
import { ContactFooter } from './components/ContactFooter';
import { DocsShell, type SidebarNavGroup } from './components/DocsShell';
import { ExperienceSection } from './components/ExperienceSection';
import { HeroShowreel } from './components/HeroShowreel';
import { ProjectModal } from './components/ProjectModal';
import { ProjectShowcase } from './components/ProjectShowcase';
import { SiteTheme } from './components/SiteTheme';
import { TechnicalStack } from './components/TechnicalStack';
import { PROFILE, PROJECT_CATEGORIES } from './data/portfolio';
import { useTheme } from './hooks/useTheme';
import { candidate } from './portfolioRoutes';
import type { KampungSection } from './scene/kampungNavigation';
import type { ProjectCategory, ProjectItem } from './types';

const KampungViewer = import.meta.env.DEV ? lazy(() =>
  import('./scene/KampungViewer').then((module) => ({ default: module.KampungViewer })),
) : null;
const KampungMenu = import.meta.env.DEV ? lazy(() =>
  import('./scene/KampungMenu').then((module) => ({ default: module.KampungMenu })),
) : null;

const PlayableHero = import.meta.env.DEV || candidate ? lazy(() => import('./components/PlayableHero')) : null;

const PORTFOLIO_SIDEBAR_GROUPS: SidebarNavGroup[] = [
  {
    label: 'Overview',
    items: [
      { href: '#top', label: 'Introduction' },
      { href: '#about', label: 'About me' },
    ],
  },
  {
    label: 'Work',
    items: [
      { href: '#projects', label: 'Projects & demos' },
      { href: '#playground', label: 'Backend playground' },
    ],
  },
  {
    label: 'Background',
    items: [
      { href: '#experience', label: 'Experience & education' },
      { href: '#stack', label: 'Technical stack' },
    ],
  },
  {
    label: 'Connect',
    items: [
      { href: '#contact', label: 'Contact' },
      { href: PROFILE.resumeUrl, label: 'Resume (PDF)', external: true },
      { href: PROFILE.githubUrl, label: 'GitHub', external: true, rel: 'me noopener noreferrer' },
      { href: PROFILE.linkedinUrl, label: 'LinkedIn', external: true, rel: 'me noopener noreferrer' },
    ],
  },
];

function readInitialCategory(): ProjectCategory {
  const params = new URLSearchParams(window.location.search);
  const category = params.get('category');
  const isKnown = PROJECT_CATEGORIES.some((item) => item.id === category);
  if (isKnown) {
    return category as ProjectCategory;
  }
  return 'all';
}

export function App() {
  const view = new URLSearchParams(window.location.search).get('view');
  const menu = import.meta.env.DEV && (view === 'menu' || (!candidate && view === null));
  const playable = candidate ? view !== 'classic' : import.meta.env.DEV && view === 'playable';
  const { theme, toggleTheme, sky, cycleSky } = useTheme();
  const [category, setCategory] = useState<ProjectCategory>(readInitialCategory);
  const [selectedProject, setSelectedProject] = useState<{
    project: ProjectItem;
    trigger: HTMLButtonElement | null;
  } | null>(null);
  const clearProject = useCallback(() => setSelectedProject(null), []);

  useEffect(() => {
    if (!menu && view !== 'viewer' && !playable && category !== 'all' && window.location.search.includes('category=')) {
      const element = document.getElementById('projects');
      if (element) {
        element.focus({ preventScroll: true });
        element.scrollIntoView({ block: 'start' });
      }
    }
  }, []);

  const handleSelectCategory = (next: ProjectCategory) => {
    setCategory(next);
    const url = new URL(window.location.href);
    if (next === 'all') {
      url.searchParams.delete('category');
    } else {
      url.searchParams.set('category', next);
    }
    window.history.replaceState(window.history.state, '', url);
  };

  const handleOpenProject = (project: ProjectItem, trigger: HTMLButtonElement) => {
    setSelectedProject({ project, trigger });
  };

  const headerActions = (
    <Flex align="center" gap="2" display={{ initial: 'none', sm: 'flex' }}>
      <Button asChild variant="soft" size="2">
        <a href={PROFILE.resumeUrl} target="_blank" rel="noopener noreferrer">
          <FileTextIcon aria-hidden="true" />
          Resume
        </a>
      </Button>
      <IconButton asChild variant="ghost" color="gray" size="2">
        <a
          href={PROFILE.githubUrl}
          target="_blank"
          rel="me noopener noreferrer"
          aria-label="GitHub profile"
        >
          <GitHubLogoIcon aria-hidden="true" />
        </a>
      </IconButton>
      <IconButton asChild variant="ghost" color="gray" size="2">
        <a
          href={PROFILE.linkedinUrl}
          target="_blank"
          rel="me noopener noreferrer"
          aria-label="LinkedIn profile"
        >
          <LinkedInLogoIcon aria-hidden="true" />
        </a>
      </IconButton>
    </Flex>
  );

  if (KampungViewer && view === 'viewer') {
    return (
      <Suspense fallback={<div style={{ padding: 24 }}>Loading Kampung viewer…</div>}>
        <KampungViewer />
      </Suspense>
    );
  }

  const projects = (
    <ProjectShowcase
      activeCategory={category}
      onSelectCategory={handleSelectCategory}
      onOpenProject={handleOpenProject}
      showHeading={!menu}
    />
  );
  const projectDetails = selectedProject && (
    <ProjectModal
      key={selectedProject.project.id}
      project={selectedProject.project}
      trigger={selectedProject.trigger}
      onClosed={clearProject}
    />
  );

  if (KampungMenu && menu) {
    function dismissProject() {
      const trigger = selectedProject?.trigger;
      setSelectedProject(null);
      requestAnimationFrame(() => trigger?.focus({ preventScroll: true }));
    }
    function renderSection(section: KampungSection) {
      switch (section) {
        case 'projects': return <>{projects}{projectDetails}</>;
        case 'backend': return <BackendPlayground />;
        case 'experience': return <><ExperienceSection /><TechnicalStack /></>;
        case 'about': return <><AboutBand /><ContactFooter variant="portfolio" /></>;
      }
    }
    return (
      <Suspense fallback={<main>
        <h1>{PROFILE.name}</h1>
        <p><a href="/?view=classic#projects">Projects &amp; Games</a></p>
        <p><a href={PROFILE.resumeUrl}>Résumé (PDF)</a></p>
        <p><a href="/?view=classic">Classic View</a></p>
      </main>}>
        <KampungMenu theme={theme} toggleTheme={toggleTheme} renderSection={renderSection} onAddressChange={clearProject}
          dismissProject={selectedProject ? dismissProject : undefined}
        />
      </Suspense>
    );
  }

  if (PlayableHero && playable) {
    return (
      <SiteTheme playableTheme={theme} look="senja">
        <main id="top" className="playable-page">
          <Suspense fallback={<p>Loading featured projects…</p>}>
            <PlayableHero
              theme={theme}
              toggleTheme={toggleTheme}
              sky={sky}
              cycleSky={cycleSky}
              category={category}
              onCategory={setCategory}
              selection={selectedProject}
              setSelection={setSelectedProject}
            />
          </Suspense>
        </main>
      </SiteTheme>
    );
  }

  return (
    <SiteTheme>
      <DocsShell
        theme={theme}
        onToggleTheme={toggleTheme}
        sidebarGroups={PORTFOLIO_SIDEBAR_GROUPS}
        headerActions={headerActions}
        footer={<ContactFooter variant="portfolio" />}
      >
        <HeroShowreel onOpenProject={handleOpenProject} />
        <Separator size="4" />

        {projects}
        <Separator size="4" />

        <BackendPlayground />
        <Separator size="4" />

        <ExperienceSection />
        <Separator size="4" />

        <TechnicalStack />
        <Separator size="4" />

        <AboutBand />
      </DocsShell>

      {projectDetails}
    </SiteTheme>
  );
}

export default App;
