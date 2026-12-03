import { useState } from 'react';
import { CheckIcon, InfoCircledIcon } from '@radix-ui/react-icons';
import {
  Badge,
  Box,
  Button,
  Callout,
  Card,
  Code,
  Flex,
  Grid,
  Heading,
  ScrollArea,
  Section,
  Select,
  Separator,
  Table,
  Text,
  TextArea,
} from '@radix-ui/themes';
import {
  createMockApi,
  PLAYGROUND_REQUESTS,
  type PlaygroundEndpoint,
  type PlaygroundResponse,
} from '../data/backend-playground';
import { StripeSandbox } from './StripeSandbox';

const endpoints = Object.keys(PLAYGROUND_REQUESTS) as PlaygroundEndpoint[];
const STEP_ORDER: PlaygroundEndpoint[] = ['login', 'appointment', 'checkout', 'webhook'];

function sampleJson(endpoint: PlaygroundEndpoint) {
  return JSON.stringify(PLAYGROUND_REQUESTS[endpoint].example, null, 2);
}

export function BackendPlayground() {
  const [api, setApi] = useState(createMockApi);
  const [endpoint, setEndpoint] = useState<PlaygroundEndpoint>('login');
  const [body, setBody] = useState(() => sampleJson('login'));
  const [result, setResult] = useState<PlaygroundResponse>();
  const [requestCount, setRequestCount] = useState(0);
  const request = PLAYGROUND_REQUESTS[endpoint];
  const events = api.events();

  const stepDone: Record<PlaygroundEndpoint, boolean> = {
    login: api.signedIn(),
    appointment: api.hasAppointment(),
    checkout: api.hasSession(),
    webhook: events.length > 0,
  };

  function selectEndpoint(nextEndpoint: PlaygroundEndpoint) {
    setEndpoint(nextEndpoint);
    setBody(sampleJson(nextEndpoint));
    setResult(undefined);
  }

  function resetPlayground() {
    setApi(createMockApi());
    selectEndpoint('login');
  }

  let prerequisiteNote: string | null = null;
  if (endpoint === 'appointment' || endpoint === 'checkout') {
    prerequisiteNote = api.signedIn()
      ? 'The demo session token will be attached.'
      : 'Send the sign-in request first.';
  } else if (endpoint === 'webhook') {
    prerequisiteNote = 'Create a checkout session first, then use its ID here.';
  }

  return (
    <Section id="playground" size={{ initial: '2', sm: '3' }} aria-labelledby="playground-title">
      <Heading as="h2" id="playground-title" size="6" mb="2">
        Backend playground
      </Heading>
      <Text as="p" size="3" color="gray" style={{ maxWidth: '58ch' }}>
        Send the sample requests to sign in, book an appointment and try Stripe Checkout. The demo
        runs in this tab.
      </Text>

      <Box asChild m="0" p="0" mt="4" style={{ listStyle: 'none' }}>
        <ol aria-label="Demo flow progress">
          <Flex wrap="wrap" gap="4">
            {STEP_ORDER.map((id, index) => {
              const done = stepDone[id];
              const isCurrent = endpoint === id;

              return (
                <li key={id} aria-current={isCurrent ? 'step' : undefined}>
                  <Flex align="center" gap="2">
                    <Badge
                      radius="full"
                      variant={done ? 'solid' : 'surface'}
                      color={done ? undefined : 'gray'}
                      size="2"
                    >
                      {done ? <CheckIcon aria-hidden="true" /> : index + 1}
                    </Badge>
                    <Text
                      size="2"
                      weight={isCurrent ? 'bold' : 'medium'}
                      color={done || isCurrent ? undefined : 'gray'}
                    >
                      {PLAYGROUND_REQUESTS[id].stepLabel}
                    </Text>
                  </Flex>
                </li>
              );
            })}
          </Flex>
        </ol>
      </Box>

      <Card size="3" variant="surface" mt="4">
        <Grid columns={{ initial: '1', lg: '2' }} gap="6">
          <Box asChild minWidth="0">
            <form
              onSubmit={(event) => {
                event.preventDefault();
                setResult(api.send(endpoint, body));
                setRequestCount((count) => count + 1);
              }}
            >
              <Flex direction="column" gap="3">
                <Box>
                  <Text as="label" htmlFor="playground-request" size="2" weight="medium">
                    Request
                  </Text>
                  <Box mt="1">
                    <Select.Root
                      value={endpoint}
                      onValueChange={(value) => selectEndpoint(value as PlaygroundEndpoint)}
                      size="2"
                    >
                      <Select.Trigger id="playground-request" style={{ width: '100%' }} />
                      <Select.Content>
                        {endpoints.map((item) => (
                          <Select.Item key={item} value={item}>
                            {PLAYGROUND_REQUESTS[item].label}
                          </Select.Item>
                        ))}
                      </Select.Content>
                    </Select.Root>
                  </Box>
                </Box>

                <Box>
                  <Code size="2" variant="soft">
                    POST {request.path}
                  </Code>
                </Box>

                {prerequisiteNote ? (
                  <Callout.Root size="1" color="gray" variant="surface">
                    <Callout.Icon>
                      <InfoCircledIcon aria-hidden="true" />
                    </Callout.Icon>
                    <Callout.Text>{prerequisiteNote}</Callout.Text>
                  </Callout.Root>
                ) : null}

                <Box>
                  <Text as="label" htmlFor="playground-body" size="2" weight="medium">
                    JSON body
                  </Text>
                  <TextArea
                    id="playground-body"
                    mt="1"
                    rows={6}
                    resize="vertical"
                    maxLength={4000}
                    spellCheck={false}
                    value={body}
                    onChange={(event) => setBody(event.target.value)}
                    style={{ fontFamily: 'var(--code-font-family)' }}
                  />
                </Box>

                <Flex wrap="wrap" align="center" gap="2">
                  <Button type="submit" size="2">
                    Send request
                  </Button>
                  <Button
                    type="button"
                    variant="surface"
                    color="gray"
                    size="2"
                    onClick={() => setBody(sampleJson(endpoint))}
                  >
                    Restore sample
                  </Button>
                  <Button
                    type="button"
                    variant="ghost"
                    color="gray"
                    size="2"
                    onClick={resetPlayground}
                  >
                    Reset session
                  </Button>
                </Flex>
              </Flex>
            </form>
          </Box>

          <Box minWidth="0">
            <Heading as="h3" size="4" mb="2">
              Response
            </Heading>
            <Box role="status" aria-live="polite">
              {result ? (
                <Box key={requestCount}>
                  <Badge color={result.status < 400 ? 'green' : 'red'} variant="soft" size="2">
                    {result.status} {result.reason}
                  </Badge>
                  <Text as="p" size="2" color="gray" mt="2">
                    {result.explanation}
                  </Text>
                </Box>
              ) : (
                <Text as="p" size="2" color="gray">
                  Send a request to see its status, headers and JSON response.
                </Text>
              )}
            </Box>

            {result ? (
              <Box mt="4">
                <Code variant="ghost" size="1">
                  Content-Type: application/json
                </Code>
                <ScrollArea
                  type="auto"
                  scrollbars="both"
                  mt="2"
                  style={{
                    maxHeight: 256,
                    borderRadius: 'var(--radius-2)',
                    border: '1px solid var(--gray-a5)',
                    backgroundColor: 'var(--gray-a2)',
                  }}
                >
                  <Box p="3" tabIndex={0} aria-label="JSON response">
                    <pre
                      style={{
                        margin: 0,
                        fontFamily: 'var(--code-font-family)',
                        fontSize: '0.875rem',
                        whiteSpace: 'pre-wrap',
                        overflowWrap: 'anywhere',
                      }}
                    >
                      {JSON.stringify(result.body, null, 2)}
                    </pre>
                  </Box>
                </ScrollArea>
              </Box>
            ) : null}

            <Separator size="4" my="4" />

            <Heading as="h3" id="webhook-events-title" size="4" mb="2">
              Webhook events
            </Heading>
            {events.length > 0 ? (
              <Table.Root variant="surface" size="1" aria-labelledby="webhook-events-title">
                <Table.Header>
                  <Table.Row>
                    <Table.ColumnHeaderCell>Type</Table.ColumnHeaderCell>
                    <Table.ColumnHeaderCell>ID</Table.ColumnHeaderCell>
                    <Table.ColumnHeaderCell>Session</Table.ColumnHeaderCell>
                  </Table.Row>
                </Table.Header>
                <Table.Body>
                  {events.map((event) => (
                    <Table.Row key={event.id}>
                      <Table.Cell style={{ overflowWrap: 'anywhere' }}>
                        <Code variant="ghost" size="1">
                          {event.type}
                        </Code>
                      </Table.Cell>
                      <Table.Cell style={{ overflowWrap: 'anywhere' }}>
                        <Code variant="ghost" size="1">
                          {event.id}
                        </Code>
                      </Table.Cell>
                      <Table.Cell style={{ overflowWrap: 'anywhere' }}>
                        <Code variant="ghost" size="1">
                          {event.sessionId}
                        </Code>
                      </Table.Cell>
                    </Table.Row>
                  ))}
                </Table.Body>
              </Table.Root>
            ) : (
              <Text as="p" size="2" color="gray">
                No events recorded.
              </Text>
            )}
          </Box>
        </Grid>
      </Card>

      <StripeSandbox />
    </Section>
  );
}
