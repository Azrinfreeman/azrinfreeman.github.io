import { useEffect, useImperativeHandle, useRef, useState, type Ref } from 'react';
import { CheckIcon, ChevronRightIcon, InfoCircledIcon, LockClosedIcon, LockOpen1Icon, EnvelopeClosedIcon, IdCardIcon } from '@radix-ui/react-icons';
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
import { playUiSound } from '../hooks/useUiSound';
import { StripeSandbox } from './StripeSandbox';

const endpoints = Object.keys(PLAYGROUND_REQUESTS) as PlaygroundEndpoint[];
const STEP_ORDER: PlaygroundEndpoint[] = ['login', 'appointment', 'checkout', 'webhook'];

function sampleJson(endpoint: PlaygroundEndpoint) {
  return JSON.stringify(PLAYGROUND_REQUESTS[endpoint].example, null, 2);
}

interface Replay {
  api: ReturnType<typeof createMockApi>;
  requests: { endpoint: PlaygroundEndpoint; json: string }[];
  deliveries: PlaygroundResponse[];
  sessionId?: string;
  confirmation?: string;
  rejected?: PlaygroundResponse;
  failure?: PlaygroundResponse;
}

function startReplay(unknownCheckout = false): Replay {
  const api = createMockApi();
  const requests: Replay['requests'] = [];
  const login = sampleJson('login');
  requests.push({ endpoint: 'login', json: login });
  const signedIn = api.send('login', login);
  if (signedIn.status !== 200) {
    return { api, requests, deliveries: [], failure: signedIn };
  }

  const checkout = sampleJson('checkout');
  requests.push({ endpoint: 'checkout', json: checkout });
  const session = api.send('checkout', checkout);
  if (session.status !== 201 || !('id' in session.body) || typeof session.body.id !== 'string') {
    return { api, requests, deliveries: [], failure: session };
  }

  const event = { ...PLAYGROUND_REQUESTS.webhook.example, session_id: session.body.id };
  const confirmation = JSON.stringify(event, null, 2);
  const replay = { api, requests, sessionId: session.body.id, confirmation };
  const invalid = { ...event, session_id: 'cs_unknown' };
  const json = unknownCheckout ? JSON.stringify(invalid, null, 2) : confirmation;
  requests.push({ endpoint: 'webhook', json });
  const first = api.send('webhook', json);
  if (unknownCheckout && first.status === 404) {
    return { ...replay, deliveries: [], rejected: first };
  }
  if (first.status !== 200) {
    return { api, requests, deliveries: [], failure: first };
  }
  return { ...replay, deliveries: [first] };
}

export interface ReplayControls {
  start: () => void;
}

interface ReplayProps {
  replayRef?: Ref<ReplayControls>;
  onReturn?: () => void;
}

function EventReplay({ replayRef, onReturn }: ReplayProps) {
  const [run, setRun] = useState<Replay>();
  const primary = useRef<HTMLButtonElement>(null);
  const section = useRef<HTMLElement>(null);
  useImperativeHandle(replayRef, () => ({
    start() {
      const nextRun = startReplay();
      setRun(nextRun);
      if (nextRun.deliveries.length === 1) {
        playUiSound('unlock');
      }
      primary.current?.focus({ preventScroll: true });
      section.current?.scrollIntoView({ block: 'start', behavior: 'instant' });
    },
  }), []);
  const events = run?.api.events() ?? [];
  const count = events.length;
  const deliveries = run?.deliveries.length ?? 0;
  const needsCorrection = run?.rejected && deliveries === 0;
  const attempts = deliveries + (run?.rejected ? 1 : 0);
  const second = run?.deliveries[1]?.body;
  const duplicate = second && 'duplicate' in second && second.duplicate === true;
  const first = run?.deliveries[0]?.body;
  let subscription = '';
  if (first && 'subscription' in first && typeof first.subscription === 'string') {
    subscription = first.subscription;
  }

  function resend() {
    if (!run?.confirmation) {
      return;
    }
    const requests = [...run.requests];
    const json = run.confirmation;
    if (needsCorrection) {
      requests.push({ endpoint: 'webhook', json });
    }
    const response = run.api.send('webhook', json);
    if (response.status !== 200) {
      playUiSound('reject');
      setRun({ ...run, requests, failure: response });
      return;
    }
    const nextDeliveries = [...run.deliveries, response];
    const isDuplicate = 'duplicate' in response.body && response.body.duplicate === true;
    if (needsCorrection || nextDeliveries.length === 1) {
      playUiSound('unlock');
    } else if (isDuplicate) {
      playUiSound('tap');
    }
    setRun({ ...run, requests, deliveries: nextDeliveries });
  }

  function reset() {
    setRun(undefined);
    primary.current?.focus({ preventScroll: true });
  }

  let label = 'Run simulation';
  let advance = () => {
    const nextRun = startReplay();
    setRun(nextRun);
    if (nextRun.deliveries.length === 1) {
      playUiSound('unlock');
    }
  };
  if (run?.failure || deliveries === 2) {
    label = 'Reset example';
    advance = reset;
  } else if (run) {
    label = needsCorrection ? 'Use the correct checkout ID' : 'Resend payment event';
    advance = resend;
  }

  let explanation = 'Start a simulated checkout to unlock Pulau Akidah.';
  if (run?.failure) {
    explanation = 'The request failed. Check the response below or reset the example.';
  } else if (duplicate) {
    explanation = 'This confirmation already arrived. The level stays unlocked.';
  } else if (needsCorrection) {
    explanation = 'We couldn’t match that checkout. The level is still locked.';
  } else if (deliveries === 1) {
    explanation = 'The confirmation matches. Pulau Akidah is unlocked.';
  }

  return (
    <section className="event-replay" ref={section} id="replay" tabIndex={-1} aria-labelledby="replay-title">
      <Text size="2" color="gray">Browser simulation / No payments or Stripe requests</Text>
      <h3 id="replay-title">When should a game unlock a level?</h3>
      <ol className="event-flow" aria-label="Payment confirmation flow" data-deliveries={attempts}>
        <li data-complete={run?.api.hasSession() ?? false}>
          <IdCardIcon />
          <div><strong>Checkout</strong><small>{run?.sessionId ?? 'Monthly plan'}</small></div>
        </li>
        <li data-complete={count > 0} data-rejected={needsCorrection}>
          <EnvelopeClosedIcon key={attempts} />
          <div>
            <strong>{attempts} {attempts === 1 ? 'delivery' : 'deliveries'}</strong>
            <small>{needsCorrection ? '404 · Unknown checkout' : events[0]?.id ?? 'Awaiting confirmation'}</small>
          </div>
        </li>
        <li data-complete={subscription === 'active'} data-duplicate={Boolean(duplicate)}>
          {subscription === 'active' ? <LockOpen1Icon /> : <LockClosedIcon />}
          <div>
            <strong>{subscription === 'active' ? 'Pulau Akidah unlocked' : 'Pulau Akidah locked'}</strong>
            <small>{count} recorded {count === 1 ? 'event' : 'events'}</small>
          </div>
        </li>
      </ol>
      <p role="status">
        {duplicate && <strong className="duplicate-result"><CheckIcon /> Duplicate ignored</strong>}
        {explanation}
      </p>
      <Flex gap="3" wrap="wrap" align="center">
        <Button ref={primary} onClick={advance}>{label}</Button>
        {!run && (
          <Button variant="surface" onClick={() => {
            const nextRun = startReplay(true);
            setRun(nextRun);
            if (nextRun.rejected) {
              playUiSound('reject');
            }
            primary.current?.focus({ preventScroll: true });
          }}>Try an unknown checkout</Button>
        )}
        {run && !run.failure && deliveries < 2 && (
          <Button variant="surface" onClick={reset}>Reset example</Button>
        )}
        {onReturn && <Button variant="ghost" onClick={onReturn}>Back to walkthrough</Button>}
      </Flex>
      {run && (
        <>
          {run.failure && (
            <div role="alert">
              {run.failure.status} {run.failure.reason}. {run.failure.explanation}
              <pre>{JSON.stringify(run.failure.body, null, 2)}</pre>
            </div>
          )}
          <details className="disclosure">
            <summary>
              <ChevronRightIcon className="disclosure-chevron" aria-hidden="true" />
              Inspect requests and responses
            </summary>
            <div className="disclosure-body">
              <Grid columns={{ initial: '1', sm: '2' }} gap="3" mt="4">
                {run.rejected && (
                  <div className="delivery rejected">
                    <strong>Unknown checkout / {run.rejected.status} {run.rejected.reason}</strong>
                    <pre>{JSON.stringify(run.rejected.body, null, 2)}</pre>
                    <Text size="2">{run.rejected.explanation}</Text>
                  </div>
                )}
                {run.deliveries.map((response, index) => (
                  <div key={index} className="delivery">
                    <strong>{index === 0 ? 'Accepted' : 'Duplicate'} / {response.status} {response.reason}</strong>
                    <pre>{JSON.stringify(response.body, null, 2)}</pre>
                    <Text size="2">{response.explanation}</Text>
                  </div>
                ))}
              </Grid>
              {run.requests.map(({ endpoint, json }) => (
                <div key={json}>
                  <code>POST {PLAYGROUND_REQUESTS[endpoint].path}</code>
                  <pre>{json}</pre>
                </div>
              ))}
            </div>
          </details>
        </>
      )}
    </section>
  );
}

export function BackendPlayground({ guided = false, replayRef, onReturn }: ReplayProps & { guided?: boolean }) {
  const [expanded, setExpanded] = useState(window.location.hash === '#playground');
  const [labVisited, setLabVisited] = useState(expanded);
  useEffect(() => {
    function reveal() {
      if (window.location.hash === '#playground') {
        setLabVisited(true);
        setExpanded(true);
      }
    }
    window.addEventListener('hashchange', reveal);
    return () => window.removeEventListener('hashchange', reveal);
  }, []);

  return (
    <Section id="playground" size={{ initial: '2', sm: '3' }} aria-labelledby="playground-title">
      <Heading as="h2" id="playground-title" size="6" mb="2">
        {guided ? 'Backend lab' : 'Backend playground'}
      </Heading>
      {guided && (
        <>
          <EventReplay replayRef={replayRef} onReturn={onReturn} />
          <Button variant="surface" aria-expanded={expanded} aria-controls="manual-lab"
            onClick={() => {
              setLabVisited(true);
              setExpanded(!expanded);
            }}>
            {expanded ? 'Hide API playground' : 'Try the API playground'}
          </Button>
        </>
      )}
      <div id="manual-lab" hidden={guided && !expanded}>
        {(!guided || labVisited) && <ManualPlayground />}
      </div>
    </Section>
  );
}

function ManualPlayground() {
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
    <>
      <Text as="p" size="3" color="gray" style={{ maxWidth: '58ch' }}>
        Send the sample requests to sign in, book an appointment and try Stripe Checkout. The demo
        runs in this tab.
      </Text>

      <Flex asChild wrap="wrap" gap="4" m="0" p="0" mt="4" style={{ listStyle: 'none' }}>
        <ol aria-label="Demo flow progress">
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
        </ol>
      </Flex>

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
    </>
  );
}
