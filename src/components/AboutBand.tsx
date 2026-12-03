import { PROFILE } from '../data/portfolio';

export function AboutBand() {
  return (
    <section id="about" aria-labelledby="about-title" className="divider page-section border-t">
      <div className="page-width-narrow grid items-center gap-8 sm:grid-cols-[auto_1fr] sm:gap-10">
        <img
          src="/media/azrin.webp"
          alt="Azrin Amran"
          width={570}
          height={712}
          loading="lazy"
          className="hero-reel w-56 max-w-full object-cover sm:w-64"
        />
        <div>
          <h2 id="about-title" className="section-title">About me</h2>
          <p className="mt-4 max-w-xl leading-relaxed">
            I'm Azrin, a software developer in Kota Bharu, Malaysia. I ship Flutter apps with
            Laravel backends and Stripe billing, and I build Unity learning games for schools
            and education researchers.
          </p>
          <p className="supporting-text mt-3 max-w-xl text-sm leading-relaxed">
            Most of my recent work sits at the intersection of education and engineering:
            interactive learning modules, research prototypes, and the APIs that track learner
            progress. I care about clean handovers, tested features, and code the next
            developer can pick up without a briefing.
          </p>
          <p className="supporting-text mt-4 text-sm">
            {PROFILE.location} ({PROFILE.timezone}) · {PROFILE.relocationNote}
          </p>
        </div>
      </div>
    </section>
  );
}
