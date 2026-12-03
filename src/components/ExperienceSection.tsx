import { EDUCATION, EXPERIENCE } from '../data/portfolio';

export function ExperienceSection() {
  return (
    <section id="experience" tabIndex={-1} className="divider page-section border-t">
      <div className="page-width-narrow grid gap-9 lg:grid-cols-[1.15fr_0.85fr] lg:gap-12">
        <div>
          <h2 className="section-title">Experience</h2>
          <ol className="mt-5 space-y-5" role="list">
            {EXPERIENCE.map((item) => (
              <li key={item.id} className="divider grid border-t pt-4 first:border-t-0 first:pt-0">
                <div>
                  <h3 className="font-bold">{item.title}</h3>
                  <p className="supporting-text mt-0.5 text-sm">{item.org}</p>
                  <p className="supporting-text mt-0.5 text-sm">{item.meta}</p>
                  <p className="supporting-text mt-2 text-sm leading-relaxed">{item.detail}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>

        <div>
          <h2 className="section-title">Education</h2>
          <ul className="mt-5 space-y-4" role="list">
            {EDUCATION.map((item) => (
              <li key={item.id} className="divider border-t pt-4 first:border-t-0 first:pt-0">
                <h3 className="font-bold">{item.degree}</h3>
                <p className="supporting-text mt-0.5 text-sm">{item.school}</p>
                <p className="supporting-text mt-0.5 text-sm">{item.years}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
