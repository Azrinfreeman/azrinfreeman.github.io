import { ArrowRightIcon } from '@radix-ui/react-icons';
import { COMMERCIAL_HIGHLIGHTS, EDUCATION, EXPERIENCE, PROFILE, PROJECTS } from '../data/portfolio';
import { GENIUS_SCENES } from '../data/overrides';
import type { ProjectItem } from '../types';
import { ContactFooter } from './ContactFooter';
import { TechnicalStack } from './TechnicalStack';
import { YardHorizon } from './YardHorizon';
import './playableBackground.css';

const roleWork: Record<string, { project: string; contract?: string }> = {
  'exp-hanana': { project: 'genius-upkk-adventure', contract: 'comm-hanana-games' },
  'exp-techies': { project: 'virtual-lab' },
  'exp-independent': { project: 'talentlink-job-portal-demo', contract: 'comm-iktisass' },
};

interface BackgroundProps {
  onStudy: (project: ProjectItem, trigger: HTMLButtonElement) => void;
}

export function PlayableBackground({ onStudy }: BackgroundProps) {
  return (
    <section className="work-history" id="experience" tabIndex={-1} aria-labelledby="experience-title">
      <div>
        <header>
          <h2 id="experience-title">Experience</h2>
          <a href={PROFILE.resumeUrl} target="_blank" rel="noopener noreferrer">Résumé (PDF)</a>
        </header>
        {EXPERIENCE.map((role) => {
          const work = roleWork[role.id];
          const contract = COMMERCIAL_HIGHLIGHTS.find((item) => item.id === work?.contract);
          const example = PROJECTS.find((item) => item.id === work?.project);
          const thumbnail = example?.id === 'genius-upkk-adventure' ? GENIUS_SCENES[1]?.src : example?.posterUrl;
          return (
            <article key={role.id}>
              <p className="role-dates">{role.meta}</p>
              <h3>{role.org}</h3>
              <strong>{role.title}</strong>
              <p>{role.detail}</p>
              {example && (
                <button className="role-example" onClick={(event) => onStudy(example, event.currentTarget)}>
                  {thumbnail && <img src={thumbnail} loading="lazy" alt="" />}
                  <span>{example.title} <small>View case study</small></span>
                  <ArrowRightIcon aria-hidden="true" />
                </button>
              )}
              {contract && (
                <details>
                  <summary>Contract details <span>Closed source</span></summary>
                  <p><strong>{contract.title}</strong></p>
                  <p>{contract.roleMeta}</p>
                  <p>{contract.summary}</p>
                </details>
              )}
            </article>
          );
        })}
      </div>
      <div className="credentials">
        <TechnicalStack compact />
        <section>
          <h2>Education</h2>
          {EDUCATION.map((course) => (
            <div key={course.id}>
              <h3>{course.degree}</h3>
              <p>{course.school} · {course.years}</p>
            </div>
          ))}
        </section>
      </div>
    </section>
  );
}

export function PlayableContact() {
  return (
    <section className="profile-band" id="about" tabIndex={-1} aria-labelledby="profile-title">
      <div className="profile-content">
        <img src="/media/azrin.webp" alt={PROFILE.name} width={570} height={712} loading="lazy" />
        <h2 id="profile-title">About me</h2>
        <div className="profile-copy">
          <p>
            I’m Azrin, based in {PROFILE.location} ({PROFILE.timezone}).
            I build revision games and virtual labs in Unity, and Flutter apps backed by Laravel APIs.
          </p>
          <p>Available for remote or hybrid work. {PROFILE.relocationNote}.</p>
          <ContactFooter variant="playable" />
        </div>
      </div>
      <YardHorizon closing />
    </section>
  );
}
