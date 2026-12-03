import { useEffect, useState } from 'react';
import { Button, Flex, Separator } from '@radix-ui/themes';
import { ContactFooter } from './components/ContactFooter';
import { DocsShell, type SidebarNavGroup } from './components/DocsShell';
import { FreelanceWorkflow } from './components/FreelanceWorkflow';
import { HireHero } from './components/HireHero';
import { ScopeEstimator } from './components/ScopeEstimator';
import { ServicesSection } from './components/ServicesSection';
import { SiteTheme } from './components/SiteTheme';
import { useTheme } from './hooks/useTheme';
import type { AudienceMode, Currency, EstimatorProjectType } from './types';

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
  const { theme, toggleTheme } = useTheme();
  const [audience, setAudience] = useState<AudienceMode>(readInitialAudience);
  const [estimatorType, setEstimatorType] = useState<EstimatorProjectType>(() =>
    readInitialAudience() === 'researcher' ? 'edtech-unity' : 'api-stripe',
  );
  const [currency, setCurrency] = useState<Currency>('RM');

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
    setAudience(mode);
    setEstimatorType(mode === 'researcher' ? 'edtech-unity' : 'api-stripe');
  };

  const handleEstimateType = (type: EstimatorProjectType) => {
    setEstimatorType(type);
    window.requestAnimationFrame(() => scrollToSection('estimate'));
  };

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

        <ServicesSection
          currency={currency}
          onChangeCurrency={setCurrency}
          onEstimateService={handleEstimateType}
        />
        <Separator size="4" />

        <ScopeEstimator
          selectedType={estimatorType}
          onChangeType={setEstimatorType}
          currency={currency}
          onChangeCurrency={setCurrency}
        />
        <Separator size="4" />

        <FreelanceWorkflow />
      </DocsShell>
    </SiteTheme>
  );
}

export default HireApp;
