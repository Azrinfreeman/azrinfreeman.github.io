import { InfoCircledIcon } from '@radix-ui/react-icons';
import { Callout, Card, Grid, Heading, Section, Strong, Text } from '@radix-ui/themes';
import { STACK_GROUPS } from '../data/portfolio';

export function TechnicalStack({ compact = false }: { compact?: boolean }) {
  if (compact) {
    return (
      <section id="stack" tabIndex={-1}>
        <h2>Technical skills</h2>
        {STACK_GROUPS.map((group) => (
          <div key={group.label}>
            <h3>{group.label}</h3>
            <p>{group.items.join(', ')}</p>
          </div>
        ))}
        <p className="skill-note">
          * I use AI coding agents to draft changes in these projects. I review the code and test
          the affected features. For visual work, I use supplied mockups or a component library.
        </p>
      </section>
    );
  }
  return (
    <Section id="stack" size={{ initial: '2', sm: '3' }}>
      <Heading as="h2" size="6" mb="4">
        Technical stack
      </Heading>

      <Grid columns={{ initial: '1', sm: '2' }} gap="4">
        {STACK_GROUPS.map((group) => (
          <Card key={group.label} size="2" variant="surface">
            <Heading as="h3" size="3" mb="2">
              {group.label}
            </Heading>
            <Text as="p" size="2" color="gray">
              {group.items.join(', ')}
            </Text>
          </Card>
        ))}
      </Grid>

      <Callout.Root variant="surface" color="gray" size="2" mt="5">
        <Callout.Icon>
          <InfoCircledIcon aria-hidden="true" />
        </Callout.Icon>
        <Callout.Text>
          <Strong>AI-assisted development:</Strong> I use AI coding agents to draft
          implementations, then review changes and test the resulting flows. TypeScript, React,
          Node.js and .NET projects marked with an asterisk were built using this workflow. For
          visual assets, I work from provided mockups or a component library.
        </Callout.Text>
      </Callout.Root>
    </Section>
  );
}
