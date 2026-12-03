import { AspectRatio, Box, DataList, Grid, Heading, Section, Text } from '@radix-ui/themes';
import { PROFILE } from '../data/portfolio';

export function AboutBand() {
  return (
    <Section id="about" aria-labelledby="about-title" size={{ initial: '2', sm: '3' }}>
      <Grid columns={{ initial: '1', sm: '220px minmax(0, 1fr)' }} gap="6" align="center">
        <Box maxWidth="220px" width="100%">
          <AspectRatio ratio={4 / 5}>
            <img
              src="/media/azrin.webp"
              alt="Azrin Amran"
              width={570}
              height={712}
              loading="lazy"
              className="media-cover"
              style={{ borderRadius: 'var(--radius-3)' }}
            />
          </AspectRatio>
        </Box>

        <Box>
          <Heading as="h2" id="about-title" size="6" mb="3">
            About me
          </Heading>
          <Text as="p" size="3" mb="3" style={{ maxWidth: '58ch' }}>
            I&apos;m Azrin, a software developer in Kota Bharu, Malaysia. I ship Flutter apps with
            Laravel backends and Stripe billing, and I build Unity learning games for schools and
            education researchers.
          </Text>
          <Text as="p" size="2" color="gray" mb="4" style={{ maxWidth: '58ch' }}>
            Most of my recent work sits at the intersection of education and engineering:
            interactive learning modules, research prototypes, and the APIs that track learner
            progress. I care about clean handovers, tested features, and code the next developer can
            pick up without a briefing.
          </Text>

          <DataList.Root size="1" orientation={{ initial: 'vertical', sm: 'horizontal' }}>
            <DataList.Item>
              <DataList.Label>Location</DataList.Label>
              <DataList.Value>
                {PROFILE.location} ({PROFILE.timezone})
              </DataList.Value>
            </DataList.Item>
            <DataList.Item>
              <DataList.Label>Relocation</DataList.Label>
              <DataList.Value>{PROFILE.relocationNote}</DataList.Value>
            </DataList.Item>
          </DataList.Root>
        </Box>
      </Grid>
    </Section>
  );
}
