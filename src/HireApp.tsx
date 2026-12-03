import { useEffect, useState } from 'react';
import { ContactFooter } from './components/ContactFooter';
import { FreelanceWorkflow } from './components/FreelanceWorkflow';
import { HireHero } from './components/HireHero';
import { Navbar } from './components/Navbar';
import { ScopeEstimator } from './components/ScopeEstimator';
import { ServicesSection } from './components/ServicesSection';
import { useTheme } from './hooks/useTheme';
import type { AudienceMode, Currency, EstimatorProjectType } from './types';

const HIRE_NAV_LINKS = [
  { href: '#services', label: 'Services' },
  { href: '#estimate', label: 'Estimator' },
  { href: '#process', label: 'How I work' },
  { href: '/#projects', label: 'Portfolio' },
  { href: '#contact', label: 'Contact' },
];

const DEFAULT_TITLE = 'Azrin Amran, freelance developer: Flutter, Laravel, Unity & EdTech';

const HIRE_NAV_CTA = { href: '#estimate', label: 'Estimate a project' };

function readInitialAudience(): AudienceMode {
  const params = new URLSearchParams(window.location.search);
  return params.get('for') === 'researchers' ? 'researcher' : 'client';
}

export function HireApp() {
  const { theme, toggleTheme } = useTheme();
  const [audience, setAudience] = useState<AudienceMode>(readInitialAudience);
  const [estimatorType, setEstimatorType] = useState<EstimatorProjectType>(
    () => (readInitialAudience() === 'researcher' ? 'edtech-unity' : 'api-stripe'),
  );
  const [currency, setCurrency] = useState<Currency>('RM');

  useEffect(() => {
    document.title =
      audience === 'researcher'
        ? 'Azrin Amran: Unity & AR prototypes for education researchers'
        : DEFAULT_TITLE;
  }, [audience]);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.focus({ preventScroll: true });
      el.scrollIntoView({ block: 'start' });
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

  return (
    <div className="min-h-screen">
      <a href="#main-content" className="button button-primary sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-30">
        Skip to content
      </a>
      <Navbar
        theme={theme}
        onToggleTheme={toggleTheme}
        brandHref="/"
        links={HIRE_NAV_LINKS}
        cta={HIRE_NAV_CTA}
      />

      <main id="main-content" tabIndex={-1}>
        <HireHero audience={audience} onSelectAudience={handleSelectAudience} />

        <ServicesSection
          currency={currency}
          onChangeCurrency={setCurrency}
          onEstimateService={handleEstimateType}
        />

        <div className="section-tint divider border-t">
          <ScopeEstimator
            selectedType={estimatorType}
            onChangeType={setEstimatorType}
            currency={currency}
            onChangeCurrency={setCurrency}
          />
        </div>

        <FreelanceWorkflow />
      </main>

      <ContactFooter variant="hire" />
    </div>
  );
}

export default HireApp;
