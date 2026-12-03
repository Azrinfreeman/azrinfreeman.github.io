import { WORKFLOW_STEPS } from '../data/hire';

export function FreelanceWorkflow() {
  return (
    <section id="process" className="divider page-section border-t">
      <div className="page-width-narrow">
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
        <p className="supporting-text mt-6 text-sm leading-relaxed">
          For visual assets, I work from your mockups, a component library, or a functional-UI template;
          custom illustration and brand design are outside this scope.
        </p>
      </div>
    </section>
  );
}
