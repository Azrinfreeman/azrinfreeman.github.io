import { InfoCircledIcon } from '@radix-ui/react-icons';
import { Badge, Box, Callout, Flex, Heading, Section, Separator, Text } from '@radix-ui/themes';
import { WORKFLOW_STEPS } from '../data/hire';

export function FreelanceWorkflow() {
  return (
    <Section id="process" size={{ initial: '2', sm: '3' }}>
      <Heading as="h2" size="6" mb="4">
        How I work
      </Heading>

      <Box asChild m="0" p="0" style={{ listStyle: 'none' }}>
        <ol role="list">
          {WORKFLOW_STEPS.map((item, index) => (
            <li key={item.step}>
              {index > 0 ? <Separator size="4" my="4" /> : null}
              <Flex align="start" gap="3">
                <Badge variant="soft" size="2" radius="full" aria-hidden="true">
                  {Number(item.step)}
                </Badge>
                <Box minWidth="0">
                  <Heading as="h3" size="4" mb="1">
                    {item.title}
                  </Heading>
                  <Text as="p" size="2" color="gray">
                    {item.detail}
                  </Text>
                </Box>
              </Flex>
            </li>
          ))}
        </ol>
      </Box>

      <Callout.Root variant="surface" color="gray" size="2" mt="5">
        <Callout.Icon>
          <InfoCircledIcon aria-hidden="true" />
        </Callout.Icon>
        <Callout.Text>
          For visual assets, I work from your mockups, a component library, or a functional-UI
          template; custom illustration and brand design are outside this scope.
        </Callout.Text>
      </Callout.Root>
    </Section>
  );
}
