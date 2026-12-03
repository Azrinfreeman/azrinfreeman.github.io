import { Box, Grid, Heading, Section, Separator, Text } from '@radix-ui/themes';
import { EDUCATION, EXPERIENCE } from '../data/portfolio';

export function ExperienceSection() {
  return (
    <Section id="experience" tabIndex={-1} size={{ initial: '2', sm: '3' }}>
      <Grid columns={{ initial: '1', lg: '1.15fr 0.85fr' }} gap="7">
        <Box>
          <Heading as="h2" size="6" mb="4">
            Experience
          </Heading>
          <Box asChild m="0" p="0" style={{ listStyle: 'none' }}>
            <ol role="list">
              {EXPERIENCE.map((item, index) => (
                <li key={item.id}>
                  {index > 0 ? <Separator size="4" my="4" /> : null}
                  <Heading as="h3" size="4" mb="1">
                    {item.title}
                  </Heading>
                  <Text as="p" size="2" color="gray">
                    {item.org}
                  </Text>
                  <Text as="p" size="2" color="gray" mb="2">
                    {item.meta}
                  </Text>
                  <Text as="p" size="2" color="gray">
                    {item.detail}
                  </Text>
                </li>
              ))}
            </ol>
          </Box>
        </Box>

        <Box>
          <Heading as="h2" size="6" mb="4">
            Education
          </Heading>
          <Box asChild m="0" p="0" style={{ listStyle: 'none' }}>
            <ul role="list">
              {EDUCATION.map((item, index) => (
                <li key={item.id}>
                  {index > 0 ? <Separator size="4" my="4" /> : null}
                  <Heading as="h3" size="4" mb="1">
                    {item.degree}
                  </Heading>
                  <Text as="p" size="2" color="gray">
                    {item.school}
                  </Text>
                  <Text as="p" size="2" color="gray">
                    {item.years}
                  </Text>
                </li>
              ))}
            </ul>
          </Box>
        </Box>
      </Grid>
    </Section>
  );
}
