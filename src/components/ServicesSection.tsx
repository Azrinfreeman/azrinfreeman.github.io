import {
  Box,
  Button,
  Flex,
  Grid,
  Heading,
  Section,
  SegmentedControl,
  Separator,
  Text,
} from '@radix-ui/themes';
import { SERVICES } from '../data/hire';
import type { AudienceMode, Currency, EstimatorProjectType } from '../types';

interface ServicesSectionProps {
  audience?: AudienceMode;
  currency: Currency;
  onChangeCurrency: (currency: Currency) => void;
  onEstimateService: (estimateType: EstimatorProjectType) => void;
}

export function ServicesSection({
  audience,
  currency,
  onChangeCurrency,
  onEstimateService,
}: ServicesSectionProps) {
  const services = [...SERVICES];
  if (audience === 'researcher') {
    const index = services.findIndex((service) => service.estimateType === 'edtech-unity');
    if (index > 0) {
      const [education] = services.splice(index, 1);
      services.unshift(education);
    }
  }
  return (
    <Section id="services" tabIndex={-1} size={{ initial: '2', sm: '3' }}>
      <Flex justify="between" align="center" wrap="wrap" gap="3" mb="5">
        <Heading as="h2" size="6">
          Services and starting rates
        </Heading>
        <SegmentedControl.Root
          value={currency}
          onValueChange={(value) => onChangeCurrency(value as Currency)}
          size="2"
          aria-label="Service rates currency"
        >
          <SegmentedControl.Item value="RM">RM</SegmentedControl.Item>
          <SegmentedControl.Item value="USD">USD</SegmentedControl.Item>
        </SegmentedControl.Root>
      </Flex>

      <Box asChild m="0" p="0" style={{ listStyle: 'none' }}>
        <ul>
          {services.map((service, index) => {
            const showStoreFix = audience && service.estimateType === 'flutter-app';
            const deliverables = (
              <Box asChild m="0" pl="4">
                <ul style={{ display: 'grid', gap: '0.25rem' }}>
                  {service.deliverables.map((item) => (
                    <li key={item}>
                      <Text size="2" color="gray">{item}</Text>
                    </li>
                  ))}
                </ul>
              </Box>
            );
            const priceLabel =
              currency === 'RM'
                ? `From RM ${service.starterRm.toLocaleString()}`
                : `From $${service.starterUsd.toLocaleString()}`;

            return (
              <li key={service.id}>
                {index > 0 ? <Separator size="4" my="4" /> : null}
                <Grid columns={{ initial: '1', sm: '2fr 1fr' }} gap="5" align="start">
                    <Box>
                      <Heading as="h3" size="4" mb="1">
                        {service.title}
                      </Heading>
                      <Text as="p" size="2" color="gray" mb="2" style={{ maxWidth: '58ch' }}>
                        {service.summary}
                      </Text>
                      {audience ? (
                        <details>
                          <summary aria-label={`What’s included in ${service.title}`}>What’s included</summary>
                          {deliverables}
                        </details>
                      ) : (
                        deliverables
                      )}
                    </Box>

                    <Flex direction="column" align={{ initial: 'start', sm: 'end' }} gap="2">
                      <Text size="6" weight="bold" className="tabular-nums">
                        {priceLabel}
                      </Text>
                      {showStoreFix && <Text size="2">Starting rate for a store fix</Text>}
                      {audience && service.estimateType === 'edtech-unity' && (
                        <Text size="2">The estimator opens with a working prototype.</Text>
                      )}
                      <Text size="2" color="gray">
                        Typical turnaround: {service.turnaround}
                      </Text>
                      {showStoreFix && (
                        <Button variant="soft" onClick={() => onEstimateService('store-publish')}>
                          Estimate a store fix
                        </Button>
                      )}
                      <Button
                        type="button"
                        aria-label={audience && !showStoreFix ? `Estimate this service, ${service.title}` : undefined}
                        variant="soft"
                        size="2"
                        onClick={() => onEstimateService(service.estimateType)}
                      >
                        {showStoreFix ? 'Estimate a Flutter app' : 'Estimate this service'}
                      </Button>
                    </Flex>
                  </Grid>
              </li>
            );
          })}
        </ul>
      </Box>
    </Section>
  );
}
