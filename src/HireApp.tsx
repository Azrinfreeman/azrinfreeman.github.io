import { lazy, Suspense, useEffect, useState } from 'react';
import { Button, Flex, Separator } from '@radix-ui/themes';
import { ContactFooter } from './components/ContactFooter';
import { DocsShell, type SidebarNavGroup } from './components/DocsShell';
import { FreelanceWorkflow } from './components/FreelanceWorkflow';
import { HireHero } from './components/HireHero';
import { ScopeEstimator } from './components/ScopeEstimator';
import { ServicesSection } from './components/ServicesSection';
import { SiteTheme } from './components/SiteTheme';
import { useTheme } from './hooks/useTheme';
import { candidate } from './portfolioRoutes';
import type { AudienceMode, Currency, EstimatorProjectType, EstimatorTier } from './types';

const PlayableHire = import.meta.env.DEV || candidate ? lazy(() => import('./components/PlayableHire')) : null;

const HIRE_SIDEBAR_GROUPS: SidebarNavGroup[] = [
  {
    label: 'Freelance',
    items: [
      { href: '#top', label: 'Overview' },
      { href: '#services', label: 'Services & rates' },
      { href: '#estimate', label: 'Project estimator' },
      { href: '#process', label: 'How I work' },
      { href: '#contact', label: 'Contact' },
    ],
  },
  {
    label: 'Portfolio',
    items: [{ href: '/#projects', label: 'View portfolio' }],
  },
];

const DEFAULT_TITLE = 'Azrin Amran, freelance developer: Flutter, Laravel, Unity & EdTech';

function readInitialAudience(): AudienceMode {
  const params = new URLSearchParams(window.location.search);
  return params.get('for') === 'researchers' ? 'researcher' : 'client';
}

export function HireApp() {
  const view = new URLSearchParams(window.location.search).get('view');
  const preview = candidate ? view !== 'classic' : import.meta.env.DEV && view === 'playable';
  const { theme, toggleTheme } = useTheme();
  const [audience, setAudience] = useState<AudienceMode>(readInitialAudience);
  const [estimatorType, setEstimatorType] = useState<EstimatorProjectType>(() =>
    readInitialAudience() === 'researcher' ? 'edtech-unity' : 'api-stripe',
  );
  const [currency, setCurrency] = useState<Currency>('RM');
  const [tier, setTier] = useState<EstimatorTier>('mvp');

  useEffect(() => {
    if (!preview) {
      return;
    }
    function restoreAudience() {
      const mode = readInitialAudience();
      if (mode !== audience) {
        setAudience(mode);
        setEstimatorType(mode === 'researcher' ? 'edtech-unity' : 'api-stripe');
        setTier('mvp');
      }
    }
    window.addEventListener('popstate', restoreAudience);
    return () => window.removeEventListener('popstate', restoreAudience);
  }, [preview, audience]);

  useEffect(() => {
    document.title =
      audience === 'researcher'
        ? 'Azrin Amran: Unity & AR prototypes for education researchers'
        : DEFAULT_TITLE;
  }, [audience]);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.focus({ preventScroll: true });
      element.scrollIntoView({ block: 'start' });
    }
  };

  const handleSelectAudience = (mode: AudienceMode) => {
    if (preview) {
      setTier('mvp');
      const url = new URL(window.location.href);
      if (mode === 'researcher') {
        url.searchParams.set('for', 'researchers');
      } else {
        url.searchParams.delete('for');
      }
      url.hash = '';
      window.history.replaceState(window.history.state, '', url);
    }
    setAudience(mode);
    setEstimatorType(mode === 'researcher' ? 'edtech-unity' : 'api-stripe');
  };

  const handleEstimateType = (type: EstimatorProjectType) => {
    setEstimatorType(type);
    if (preview) {
      setTier(type === 'edtech-unity' ? 'mvp' : 'quick');
    }
    window.requestAnimationFrame(() => scrollToSection('estimate'));
  };

  const services = (
    <ServicesSection
      currency={currency}
      onChangeCurrency={setCurrency}
      onEstimateService={handleEstimateType}
      audience={preview ? audience : undefined}
    />
  );
  const estimator = (
    <ScopeEstimator
      selectedType={estimatorType}
      onChangeType={setEstimatorType}
      currency={currency}
      onChangeCurrency={setCurrency}
      preview={preview}
      tier={tier}
      onChangeTier={setTier}
    />
  );

  if (PlayableHire && preview) {
    return (
      <SiteTheme playableTheme={theme}>
        <Suspense fallback={<p>Loading freelance services…</p>}>
          <PlayableHire theme={theme} toggleTheme={toggleTheme}
            audience={audience} onSelectAudience={handleSelectAudience}>
            {services}
            {estimator}
            <FreelanceWorkflow />
          </PlayableHire>
        </Suspense>
      </SiteTheme>
    );
  }

  const headerActions = (
    <Flex align="center" gap="2" display={{ initial: 'none', sm: 'flex' }}>
      <Button asChild variant="ghost" color="gray" size="2">
        <a href="/#projects">Portfolio</a>
      </Button>
      <Button asChild size="2">
        <a href="#estimate">Estimate a project</a>
      </Button>
    </Flex>
  );

  return (
    <SiteTheme>
      <DocsShell
        theme={theme}
        onToggleTheme={toggleTheme}
        brandHref="/"
        sidebarGroups={HIRE_SIDEBAR_GROUPS}
        headerActions={headerActions}
        footer={<ContactFooter variant="hire" />}
      >
        <HireHero audience={audience} onSelectAudience={handleSelectAudience} />
        <Separator size="4" />

        {services}
        <Separator size="4" />

        {estimator}
        <Separator size="4" />

        <FreelanceWorkflow />
      </DocsShell>
    </SiteTheme>
  );
}

export default HireApp;
