import { useState } from 'react';
import { StripeSandbox } from './StripeSandbox';
import {
  createMockApi,
  PLAYGROUND_REQUESTS,
  type PlaygroundEndpoint,
  type PlaygroundResponse,
} from '../data/backend-playground';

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

  return (
    <section id="playground" className="page-width-narrow page-section" aria-labelledby="playground-title">
      <h2 id="playground-title" className="section-title">Backend playground</h2>
      <p className="supporting-text mt-2 max-w-2xl">
        Send the sample requests to sign in, book an appointment and try Stripe Checkout. The demo runs in this tab.
      </p>

      <ol className="mt-5 flex flex-wrap gap-x-6 gap-y-2" aria-label="Demo flow progress">
        {STEP_ORDER.map((id, index) => (
          <li
            key={id}
            data-done={stepDone[id]}
            className="pg-step flex items-center gap-2 text-sm font-semibold"
            aria-current={endpoint === id ? 'step' : undefined}
          >
            <span className="pg-step-dot" aria-hidden="true">{index + 1}</span>
            {PLAYGROUND_REQUESTS[id].stepLabel}
          </li>
        ))}
      </ol>

      <div className="panel mt-4 grid min-w-0 md:grid-cols-2">
        <form
          className="grid min-w-0 content-start gap-3 rounded-t-[inherit] bg-[var(--bg-canvas)] p-4 sm:p-6 md:rounded-tr-none md:rounded-l-[inherit]"
          onSubmit={(event) => {
            event.preventDefault();
            setResult(api.send(endpoint, body));
            setRequestCount((count) => count + 1);
          }}
        >
          <label htmlFor="playground-request" className="text-sm font-semibold">Request</label>
          <select
            id="playground-request"
            className="field-input w-full"
            value={endpoint}
            onChange={(event) => selectEndpoint(event.target.value as PlaygroundEndpoint)}
          >
            {endpoints.map((item) => <option key={item} value={item}>{PLAYGROUND_REQUESTS[item].label}</option>)}
          </select>
          <code className="break-all text-sm font-semibold">POST {request.path}</code>
          {(endpoint === 'appointment' || endpoint === 'checkout') && (
            <p className="supporting-text text-sm">{api.signedIn() ? 'The demo session token will be attached.' : 'Send the sign-in request first.'}</p>
          )}
          {endpoint === 'webhook' && (
            <p className="supporting-text text-sm">Create a checkout session first, then use its ID here.</p>
          )}
          <label htmlFor="playground-body" className="text-sm font-semibold">JSON body</label>
          <textarea
            id="playground-body"
            className="field-input w-full resize-y font-mono text-sm"
            rows={6}
            maxLength={4000}
            spellCheck={false}
            value={body}
            onChange={(event) => setBody(event.target.value)}
          />
          <div className="flex flex-wrap items-center gap-2">
            <button type="submit" className="button button-primary">Send request</button>
            <button type="button" className="button" onClick={() => setBody(sampleJson(endpoint))}>Restore sample</button>
            <button type="button" className="text-link" onClick={resetPlayground}>Reset session</button>
          </div>
        </form>

        <div className="divider min-w-0 border-t p-4 sm:p-6 md:border-t-0 md:border-l">
          <h3 className="font-bold">Response</h3>
          <div role="status" className="mt-2 text-sm" aria-live="polite">
            {result ? (
              <div key={requestCount} className="response-land">
                <p data-tone={result.status < 400 ? 'ok' : 'error'} className="response-status inline-block rounded-md px-3 py-1 font-mono font-semibold">
                  {result.status} {result.reason}
                </p>
                <p className="supporting-text mt-2">{result.explanation}</p>
              </div>
            ) : (
              <p className="supporting-text">Send a request to see its status, headers and JSON response.</p>
            )}
          </div>
          {result && (
            <>
              <p className="supporting-text mt-4 break-all font-mono text-sm">Content-Type: application/json</p>
              <pre className="code-surface divider mt-2 max-h-64 overflow-auto rounded-[var(--radius-panel)] border p-3 text-sm whitespace-pre-wrap break-words" tabIndex={0} aria-label="JSON response">
                {JSON.stringify(result.body, null, 2)}
              </pre>
            </>
          )}
          <h3 id="webhook-events-title" className="divider mt-5 border-t pt-4 font-bold">Webhook events</h3>
          {events.length ? (
            <table className="pg-log mt-2 w-full table-fixed text-left text-sm" aria-labelledby="webhook-events-title">
              <thead className="supporting-text">
                <tr>
                  <th scope="col" className="w-2/5 font-semibold">Type</th>
                  <th scope="col" className="font-semibold">ID</th>
                  <th scope="col" className="font-semibold">Session</th>
                </tr>
              </thead>
              <tbody className="font-mono">
                {events.map((event) => (
                  <tr key={event.id}>
                    <td>{event.type}</td>
                    <td>{event.id}</td>
                    <td>{event.sessionId}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          ) : (
            <p className="supporting-text mt-2 text-sm">No events recorded.</p>
          )}
        </div>
      </div>
      <StripeSandbox />
    </section>
  );
}
