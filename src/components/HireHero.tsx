import { Box, Button, Flex, Heading, Link, Section, Tabs, Text } from '@radix-ui/themes';
import { HIRE_AUDIENCE_PRESETS, PROFILE } from '../data/hire';
import type { AudienceMode } from '../types';

interface HireHeroProps {
  audience: AudienceMode;
  onSelectAudience: (mode: AudienceMode) => void;
}

export function HireHero({ audience, onSelectAudience }: HireHeroProps) {
  const preset =
    HIRE_AUDIENCE_PRESETS.find((item) => item.id === audience) ?? HIRE_AUDIENCE_PRESETS[0];
  const secondaryIsExternal = preset.secondaryCtaHref.startsWith('http');

  return (
    <Section id="top" size={{ initial: '2', sm: '3' }}>
      <Tabs.Root
        value={audience}
        onValueChange={(value) => onSelectAudience(value as AudienceMode)}
      >
        <Tabs.List size="2" mb="4" aria-label="Switch the page focus">
          {HIRE_AUDIENCE_PRESETS.map((item) => (
            <Tabs.Trigger key={item.id} value={item.id}>
              {item.label}
            </Tabs.Trigger>
          ))}
        </Tabs.List>

        <Tabs.Content value={audience} tabIndex={-1}>
          <Flex direction="column" gap="4">
            <Heading as="h1" size={{ initial: '7', sm: '8' }} weight="bold" style={{ maxWidth: '24ch' }}>
              {preset.headline}
            </Heading>

            <Text as="p" size={{ initial: '3', sm: '4' }} color="gray" style={{ maxWidth: '60ch' }}>
              {preset.subcopy}
            </Text>

            <Box asChild m="0" pl="4">
              <ul style={{ display: 'grid', gap: '0.25rem' }}>
                {preset.highlightPoints.map((point) => (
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

            <Flex wrap="wrap" align="center" gap="3" pt="1">
              <Button asChild size="3">
                <a href="#estimate">{preset.primaryCtaLabel}</a>
              </Button>
              <Button asChild size="3" variant="surface" color="gray">
                <a
                  href={preset.secondaryCtaHref}
                  target={secondaryIsExternal ? '_blank' : undefined}
                  rel={secondaryIsExternal ? 'noopener noreferrer' : undefined}
                >
                  {preset.secondaryCtaLabel}
                </a>
              </Button>
            </Flex>

            <Text as="p" size="2" color="gray">
              Want to see the work itself? <Link href="/#projects">View the full portfolio</Link>.
            </Text>
          </Flex>
        </Tabs.Content>
      </Tabs.Root>
    </Section>
  );
}
