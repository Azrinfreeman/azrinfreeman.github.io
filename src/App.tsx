import { useEffect, useState } from 'react';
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
import type { ProjectCategory, ProjectItem } from './types';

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
  const { theme, toggleTheme } = useTheme();
  const [category, setCategory] = useState<ProjectCategory>(readInitialCategory);
  const [selectedProject, setSelectedProject] = useState<{
    project: ProjectItem;
    trigger: HTMLButtonElement;
  } | null>(null);

  useEffect(() => {
    if (category !== 'all' && window.location.search.includes('category=')) {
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

        <ProjectShowcase
          activeCategory={category}
          onSelectCategory={handleSelectCategory}
          onOpenProject={handleOpenProject}
        />
        <Separator size="4" />

        <BackendPlayground />
        <Separator size="4" />

        <ExperienceSection />
        <Separator size="4" />

        <TechnicalStack />
        <Separator size="4" />

        <AboutBand />
      </DocsShell>

      {selectedProject ? (
        <ProjectModal
          key={selectedProject.project.id}
          project={selectedProject.project}
          trigger={selectedProject.trigger}
          onClosed={() => setSelectedProject(null)}
        />
      ) : null}
    </SiteTheme>
  );
}

export default App;
