import { STACK_GROUPS, WORKFLOW_STEPS } from '../data/portfolio';

export function ProcessAndStack() {
  return (
    <section id="process" className="divider page-section border-t">
      <div className="page-width-narrow grid gap-9 lg:grid-cols-[0.9fr_1.1fr] lg:gap-12">
        <div>
          <h2 className="section-title">How I work</h2>
          <ol className="mt-5 space-y-5" role="list">
            {WORKFLOW_STEPS.map((item) => (
              <li key={item.step} className="divider grid grid-cols-[auto_1fr] items-start gap-3 border-t pt-4 first:border-t-0 first:pt-0">
                <span className="pg-step-dot" aria-hidden="true">{Number(item.step)}</span>
                <div>
                  <h3 className="font-bold">{item.title}</h3>
                  <p className="supporting-text mt-1 text-sm leading-relaxed">{item.detail}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>

        <div>
          <h2 className="section-title">Technical stack</h2>
          <div className="mt-4 grid grid-cols-1 gap-x-8 gap-y-4 sm:grid-cols-2">
            {STACK_GROUPS.map((group) => (
              <div key={group.label} className="divider border-t pt-3">
                <h3 className="text-sm font-bold">{group.label}</h3>
                <p className="supporting-text mt-1 text-sm leading-relaxed">{group.items.join(', ')}</p>
              </div>
            ))}
          </div>
          <h3 className="mt-5 font-bold">AI-assisted development</h3>
          <p className="supporting-text mt-1 text-sm leading-relaxed">
            I use AI coding agents to draft implementations, then review changes and test the resulting flows.
            TypeScript, React, Node.js and .NET projects marked with an asterisk were built using this workflow.
            For visual assets, I work from your mockups or a component library.
          </p>
        </div>
      </div>
    </section>
  );
}
