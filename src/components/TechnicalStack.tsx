import { STACK_GROUPS } from '../data/portfolio';

export function TechnicalStack() {
  return (
    <section id="stack" className="divider page-section border-t">
      <div className="page-width-narrow">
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
          For visual assets, I work from provided mockups or a component library.
        </p>
      </div>
    </section>
  );
}
