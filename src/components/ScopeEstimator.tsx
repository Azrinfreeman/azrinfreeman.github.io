import { useState } from 'react';
import {
  CheckIcon,
  ChevronDownIcon,
  ChevronUpIcon,
  CopyIcon,
  InfoCircledIcon,
} from '@radix-ui/react-icons';
import {
  Box,
  Button,
  Callout,
  Card,
  DataList,
  Flex,
  Grid,
  Heading,
  RadioCards,
  Section,
  SegmentedControl,
  Select,
  Separator,
  Text,
  TextArea,
} from '@radix-ui/themes';
import { useCopyFeedback } from '../hooks/useCopyFeedback';
import { ESTIMATOR_OPTIONS, PROFILE } from '../data/hire';
import type { Currency, DesignReadiness, EstimatorProjectType, EstimatorTier } from '../types';

interface ScopeEstimatorProps {
  tier: EstimatorTier;
  onChangeTier: (tier: EstimatorTier) => void;
  preview: boolean;
  selectedType: EstimatorProjectType;
  onChangeType: (type: EstimatorProjectType) => void;
  currency: Currency;
  onChangeCurrency: (currency: Currency) => void;
}

const TIER_LABELS: { id: EstimatorTier; label: string }[] = [
  { id: 'quick', label: 'Quick Fix / Add-on' },
  { id: 'mvp', label: 'Prototype / MVP' },
  { id: 'full', label: 'Full Build' },
];

export function ScopeEstimator({
  tier,
  onChangeTier,
  preview,
  selectedType,
  onChangeType,
  currency,
  onChangeCurrency,
}: ScopeEstimatorProps) {
  const [designReadiness, setDesignReadiness] = useState<DesignReadiness>('ready-specs');
  const [customNote, setCustomNote] = useState('');
  const { copied, copyStatus, copy } = useCopyFeedback(
    'Brief copied.',
    'Could not copy the brief. Open the brief preview to copy it manually.',
  );
  const [briefOpen, setBriefOpen] = useState(false);

  const option =
    ESTIMATOR_OPTIONS.find((item) => item.id === selectedType) ?? ESTIMATOR_OPTIONS[0];
  const tierData = option.tiers[tier];

  const priceRange =
    currency === 'RM'
      ? `RM ${tierData.rmMin.toLocaleString()} – RM ${tierData.rmMax.toLocaleString()}`
      : `$${tierData.usdMin.toLocaleString()} – $${tierData.usdMax.toLocaleString()}`;

  const tierTitle = TIER_LABELS.find((item) => item.id === tier)?.label ?? 'Prototype / MVP';
  const designLabel =
    designReadiness === 'ready-specs'
      ? 'I already have designs / clear specs'
      : 'Functional UI / prototype template needed';

  const extraTime = preview && designReadiness === 'need-prototype';
  const timeline = extraTime ? `${tierData.timeline} + 1–3 days for UI` : tierData.timeline;
  const briefText = [
    'Hi Azrin, I used your project estimator and want to discuss a project:',
    `- Project type: ${option.label}`,
    `- Scope tier: ${tierTitle}`,
    `- Design / specs: ${designLabel}`,
    `- Ballpark shown: ${priceRange} (${timeline})`,
    customNote.trim() ? `- Details: ${customNote.trim()}` : null,
  ]
    .filter(Boolean)
    .join('\n');

  const whatsappHref = `https://wa.me/${PROFILE.whatsappNumber}?text=${encodeURIComponent(briefText)}`;
  const emailHref = `mailto:${PROFILE.email}?subject=${encodeURIComponent(
    `Project Inquiry: ${option.shortLabel} (${tierTitle})`,
  )}&body=${encodeURIComponent(briefText)}`;

  const handleCopyBrief = () => copy(briefText);

  return (
    <Section id="estimate" tabIndex={-1} size={{ initial: '2', sm: '3' }}>
      <Flex justify="between" align="start" wrap="wrap" gap="4" mb="5">
        <Box>
          <Heading as="h2" size="6" mb="2">
            Project estimator
          </Heading>
          <Text as="p" size="3" color="gray" style={{ maxWidth: '52ch' }}>
            Choose a scope to see a price range and timeline. Add a note to include it in your
            project brief.
          </Text>
        </Box>
        <SegmentedControl.Root
          value={currency}
          onValueChange={(value) => onChangeCurrency(value as Currency)}
          size="2"
          aria-label="Estimator currency"
        >
          <SegmentedControl.Item value="RM">RM</SegmentedControl.Item>
          <SegmentedControl.Item value="USD">USD</SegmentedControl.Item>
        </SegmentedControl.Root>
      </Flex>

      <Grid columns={{ initial: '1', lg: '1.15fr 0.85fr' }} gap="6" align="start">
        <Flex direction="column" gap="5" minWidth="0">
          <Box>
            <Text as="label" htmlFor="estimator-type" size="2" weight="bold">
              Project type
            </Text>
            <Box mt="2">
              <Select.Root
                value={selectedType}
                onValueChange={(value) => {
                  const found = ESTIMATOR_OPTIONS.find((item) => item.id === value);
                  if (found) {
                    onChangeType(found.id);
                  }
                }}
                size="2"
              >
                <Select.Trigger
                  id="estimator-type"
                  aria-describedby="estimator-type-description"
                  style={{ width: '100%' }}
                />
                <Select.Content>
                  {ESTIMATOR_OPTIONS.map((item) => (
                    <Select.Item key={item.id} value={item.id}>
                      {item.shortLabel}
                    </Select.Item>
                  ))}
                </Select.Content>
              </Select.Root>
            </Box>
            <Text id="estimator-type-description" as="p" size="2" color="gray" mt="2">
              {option.description}
            </Text>
          </Box>

          <Box asChild style={{ border: 0, margin: 0, padding: 0 }}>
            <fieldset>
              <Text asChild size="2" weight="bold" mb="2" style={{ display: 'block' }}>
                <legend id="estimator-scope-label">Scope</legend>
              </Text>
              <RadioCards.Root
                aria-labelledby="estimator-scope-label"
                value={tier}
                onValueChange={(value) => onChangeTier(value as EstimatorTier)}
                columns={{ initial: '1', sm: '3' }}
                size="1"
              >
                {TIER_LABELS.map((item) => (
                  <RadioCards.Item key={item.id} value={item.id}>
                    <Text size="2" weight="medium">
                      {item.label}
                    </Text>
                  </RadioCards.Item>
                ))}
              </RadioCards.Root>
              {preview && (
                <a className="estimate-jump" href="#estimate-summary">
                  See estimate · {priceRange}
                </a>
              )}
            </fieldset>
          </Box>

          <Box asChild style={{ border: 0, margin: 0, padding: 0 }}>
            <fieldset>
              <Text asChild size="2" weight="bold" mb="2" style={{ display: 'block' }}>
                <legend id="estimator-design-label">Designs and requirements</legend>
              </Text>
              <RadioCards.Root
                aria-labelledby="estimator-design-label"
                value={designReadiness}
                onValueChange={(value) => setDesignReadiness(value as DesignReadiness)}
                columns={{ initial: '1', sm: '2' }}
                size="1"
              >
                <RadioCards.Item value="ready-specs">
                  <Text size="2" weight="medium">
                    I have designs or specs
                  </Text>
                </RadioCards.Item>
                <RadioCards.Item value="need-prototype">
                  <Text size="2" weight="medium">
                    I need a functional prototype
                  </Text>
                </RadioCards.Item>
              </RadioCards.Root>

              {designReadiness === 'need-prototype' ? (
                <Callout.Root size="1" color="gray" variant="surface" mt="2">
                  <Callout.Icon>
                    <InfoCircledIcon aria-hidden="true" />
                  </Callout.Icon>
                  <Callout.Text>
                    A component-based interface and interaction flow typically add 1–3 days. Custom
                    illustration, 3D assets and brand design are outside this scope.
                  </Callout.Text>
                </Callout.Root>
              ) : null}
            </fieldset>
          </Box>

          <Box>
            <Text as="label" htmlFor="estimator-note" size="2" weight="bold">
              Brief note{' '}
              <Text weight="regular" color="gray">
                (optional)
              </Text>
            </Text>
            <TextArea
              id="estimator-note"
              placeholder={preview ? 'What should it do, who will use it, and when do you need it?' : undefined}
              mt="2"
              rows={3}
              resize="vertical"
              value={customNote}
              onChange={(event) => setCustomNote(event.target.value)}
            />
          </Box>
        </Flex>

        <Box minWidth="0" style={{ position: 'sticky', top: 72 }}>
          <Card size="3" variant="surface" asChild>
            <section aria-labelledby="estimate-summary">
              <Heading as="h3" id="estimate-summary" tabIndex={-1} size="5">
                Project estimate
              </Heading>

              <DataList.Root size="2" mt="4" orientation={preview ? { initial: 'vertical', xs: 'horizontal' } : 'horizontal'}>
                <DataList.Item>
                  <DataList.Label>Scope</DataList.Label>
                  <DataList.Value>
                    <Text weight="bold">{tierTitle}</Text>
                  </DataList.Value>
                </DataList.Item>
                <DataList.Item>
                  <DataList.Label>Timeline</DataList.Label>
                  <DataList.Value>
                    <Text weight="bold">{timeline}</Text>
                  </DataList.Value>
                </DataList.Item>
              </DataList.Root>

              <Separator size="4" my="3" />

              <Box aria-live="polite" aria-atomic="true">
                <Text as="p" size="2" color="gray" mb="1">
                  Estimated range{preview && ` for ${option.shortLabel}`}
                </Text>
                <Text
                  as="p"
                  size="7"
                  weight="bold"
                  className="tabular-nums"
                  data-testid="estimator-price"
                >
                  {priceRange}
                </Text>
              </Box>
              <Text as="p" size="2" color="gray" mt="2">
                I confirm a fixed quote after reviewing your requirements.
              </Text>

              <Separator size="4" my="4" />

              <Heading as="h4" size="3" mb="1">
                Typical deliverable
              </Heading>
              <Text as="p" size="2" color="gray">
                {tierData.deliverableHint}
              </Text>

              <Separator size="4" my="4" />

              <Button
                type="button"
                variant="ghost"
                color="gray"
                size="2"
                aria-expanded={briefOpen}
                aria-controls="estimate-brief"
                onClick={() => setBriefOpen((open) => !open)}
                style={{ width: '100%', justifyContent: 'space-between' }}
              >
                <span>Preview your brief</span>
                {briefOpen ? (
                  <ChevronUpIcon aria-hidden="true" />
                ) : (
                  <ChevronDownIcon aria-hidden="true" />
                )}
              </Button>

              {briefOpen ? (
                <Box
                  id="estimate-brief"
                  p="3"
                  mt="2"
                  style={{
                    backgroundColor: 'var(--gray-a2)',
                    borderRadius: 'var(--radius-2)',
                    border: '1px solid var(--gray-a5)',
                  }}
                >
                  <Text
                    as="p"
                    size="2"
                    color="gray"
                    style={{ whiteSpace: 'pre-wrap', overflowWrap: 'anywhere' }}
                  >
                    {briefText}
                  </Text>
                </Box>
              ) : null}

              {preview && (
                <Text as="p" size="2" color="gray" mt="3">
                  Review the draft in your email app or WhatsApp before sending. Leave out passwords and private data.
                </Text>
              )}
              <Flex wrap="wrap" gap="2" mt="4">
                <Button asChild size="2">
                  <a href={whatsappHref} target="_blank" rel="noopener noreferrer">
                    {preview ? 'Open WhatsApp' : 'Send via WhatsApp'}
                  </a>
                </Button>
                <Button asChild variant="surface" color="gray" size="2">
                  <a href={emailHref}>{preview ? 'Draft email' : 'Send via email'}</a>
                </Button>
                <Button
                  type="button"
                  variant="surface"
                  color="gray"
                  size="2"
                  onClick={handleCopyBrief}
                >
                  {copied ? <CheckIcon aria-hidden="true" /> : <CopyIcon aria-hidden="true" />}
                  {copied ? 'Copied' : 'Copy brief'}
                </Button>
              </Flex>

              <Box role="status" mt="2">
                {copyStatus ? (
                  <Text size="2" color="gray">
                    {copyStatus}
                  </Text>
                ) : null}
              </Box>
            </section>
          </Card>
        </Box>
      </Grid>
    </Section>
  );
}
