import { useEffect, useState } from 'react';
import { AboutBand } from './components/AboutBand';
import { BackendPlayground } from './components/BackendPlayground';
import { ContactFooter } from './components/ContactFooter';
import { ExperienceSection } from './components/ExperienceSection';
import { HeroShowreel } from './components/HeroShowreel';
import { Navbar } from './components/Navbar';
import { ProjectModal } from './components/ProjectModal';
import { ProjectShowcase } from './components/ProjectShowcase';
import { TechnicalStack } from './components/TechnicalStack';
import { useTheme } from './hooks/useTheme';
import { PROJECT_CATEGORIES } from './data/portfolio';
import type { ProjectCategory, ProjectItem } from './types';

const PORTFOLIO_NAV_LINKS = [
  { href: '#projects', label: 'Projects' },
  { href: '#playground', label: 'Playground' },
  { href: '#experience', label: 'Experience' },
  { href: '#stack', label: 'Stack' },
  { href: '#about', label: 'About' },
  { href: '#contact', label: 'Contact' },
];

function readInitialCategory(): ProjectCategory {
  const params = new URLSearchParams(window.location.search);
  const category = params.get('category');
  return PROJECT_CATEGORIES.some((item) => item.id === category)
    ? (category as ProjectCategory)
    : 'all';
}

export function App() {
  const { theme, toggleTheme } = useTheme();
  const [category, setCategory] = useState<ProjectCategory>(readInitialCategory);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  useEffect(() => {
    if (category !== 'all' && window.location.search.includes('category=')) {
      const el = document.getElementById('projects');
      if (el) {
        el.focus({ preventScroll: true });
        el.scrollIntoView({ block: 'start' });
      }
    }
  }, []);

  const handleSelectCategory = (next: ProjectCategory) => {
    setCategory(next);
    const url = new URL(window.location.href);
    if (next === 'all') url.searchParams.delete('category');
    else url.searchParams.set('category', next);
    window.history.replaceState(window.history.state, '', url);
  };

  return (
    <div className="min-h-screen">
      <a href="#main-content" className="button button-primary sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-30">
        Skip to content
      </a>
      <Navbar
        theme={theme}
        onToggleTheme={toggleTheme}
        links={PORTFOLIO_NAV_LINKS}
      />

      <main id="main-content" tabIndex={-1}>
        <HeroShowreel onOpenProject={setSelectedProject} />

        <ProjectShowcase
          activeCategory={category}
          onSelectCategory={handleSelectCategory}
          onOpenProject={setSelectedProject}
        />

        <BackendPlayground />

        <ExperienceSection />

        <TechnicalStack />

        <AboutBand />
      </main>

      <ContactFooter variant="portfolio" />

      {selectedProject && (
        <ProjectModal
          key={selectedProject.id}
          project={selectedProject}
          onClosed={() => setSelectedProject(null)}
        />
      )}
    </div>
  );
}

export default App;
