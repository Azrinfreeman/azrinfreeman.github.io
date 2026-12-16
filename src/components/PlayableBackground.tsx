import { srcSetFor } from '../data/imageCopies';
import { useState, type PointerEvent } from 'react';
import {
  ArrowRightIcon, CheckIcon, ChevronRightIcon, CopyIcon, EnvelopeClosedIcon, GitHubLogoIcon, LinkedInLogoIcon,
  PauseIcon, PlayIcon,
} from '@radix-ui/react-icons';
import { hireHome } from '../portfolioRoutes';
import { useCopyFeedback } from '../hooks/useCopyFeedback';
import { playUiSound } from '../hooks/useUiSound';
import {
  COMMERCIAL_HIGHLIGHTS, EDUCATION, EXPERIENCE, PROFILE, PROJECTS, STACK_GROUPS,
} from '../data/portfolio';
import { GENIUS_SCENES } from '../data/overrides';
import type { ProjectItem } from '../types';
import { AwanLarat } from './motifs/AwanLarat';
import { Ketupat } from './motifs/Ketupat';
import { Songket } from './motifs/Songket';
import { WovenRing } from './motifs/WovenRing';
import { YardHorizon } from './YardHorizon';

const roleWork: Record<string, { project: string; contract?: string }> = {
  'exp-hanana': { project: 'genius-upkk-adventure', contract: 'comm-hanana-games' },
  'exp-techies': { project: 'virtual-lab' },
  'exp-independent': { project: 'talentlink-job-portal-demo', contract: 'comm-iktisass' },
};

const toolbelt = [
  'Unity', 'C#', 'Flutter', 'Dart', 'Laravel', 'PHP', 'MySQL', 'Stripe', 'Supabase', 'OpenAI API',
  'Vuforia AR', 'Phaser',
];

function followPointer(event: PointerEvent<HTMLElement>) {
  const box = event.currentTarget.getBoundingClientRect();
  event.currentTarget.style.setProperty('--x', `${event.clientX - box.left}px`);
  event.currentTarget.style.setProperty('--y', `${event.clientY - box.top}px`);
}

function Toolbelt() {
  const [paused, setPaused] = useState(false);
  // The second copy makes the loop seamless. The skills tiles carry the same list as text.
  return (
    <div className="toolbelt" data-paused={paused}>
      <div className="toolbelt-window" aria-hidden="true">
        <div className="toolbelt-track">
          {[0, 1].map((copy) => (
            <ul key={copy}>
              {toolbelt.map((tool) => (
                <li key={tool}>{tool}<AwanLarat /></li>
              ))}
            </ul>
          ))}
        </div>
      </div>
      <button className="glass" onClick={() => setPaused(!paused)}
        aria-label={paused ? 'Play the scrolling tool list' : 'Pause the scrolling tool list'}>
        {paused ? <PlayIcon aria-hidden="true" /> : <PauseIcon aria-hidden="true" />}
      </button>
    </div>
  );
}

interface BackgroundProps {
  onStudy: (project: ProjectItem, trigger: HTMLButtonElement) => void;
}

export function PlayableBackground({ onStudy }: BackgroundProps) {
  return (
    <section className="journey" id="experience" tabIndex={-1} aria-labelledby="experience-title">
      <header>
        <h2 id="experience-title">Experience</h2>
        <a href={PROFILE.resumeUrl} target="_blank" rel="noopener noreferrer">Résumé (PDF)</a>
      </header>
      <div className="rope">
        {EXPERIENCE.map((role) => {
          const work = roleWork[role.id];
          const contract = COMMERCIAL_HIGHLIGHTS.find((item) => item.id === work?.contract);
          const example = PROJECTS.find((item) => item.id === work?.project);
          const thumbnail = example?.id === 'genius-upkk-adventure' ? GENIUS_SCENES[1]?.src : example?.posterUrl;
          const [dates, ...terms] = role.meta.split(' · ');
          return (
            <article key={role.id}>
              <Ketupat />
              <div className="role-when">
                <p className="role-dates">{dates}</p>
                {terms.length > 0 && <p>{terms.join(' · ')}</p>}
                {/present/i.test(dates ?? '') && <span className="role-now">Now</span>}
              </div>
              <div className="role-who">
                <h3>{role.org}</h3>
                <strong>{role.title}</strong>
              </div>
              <div className="role-what">
                <p>{role.detail}</p>
                {example && (
                  <button className="role-example" data-cursor="view" onClick={(event) => onStudy(example, event.currentTarget)}>
                    {thumbnail && <img srcSet={srcSetFor(thumbnail)} sizes="(max-width: 700px) 70px, 104px" src={thumbnail} loading="lazy" alt="" />}
                    <span>{example.title} <small>View case study</small></span>
                    <ArrowRightIcon aria-hidden="true" />
                  </button>
                )}
                {contract && (
                  <details className="disclosure">
                    <summary>
                      <ChevronRightIcon className="disclosure-chevron" aria-hidden="true" />
                      Contract details <span>Closed source</span>
                    </summary>
                    <div className="disclosure-body">
                      <p><strong>{contract.title}</strong></p>
                      <p>{contract.roleMeta}</p>
                      <p>{contract.summary}</p>
                    </div>
                  </details>
                )}
              </div>
            </article>
          );
        })}
      </div>

      <section className="skills" id="stack" tabIndex={-1} aria-labelledby="skills-title">
        <h2 id="skills-title">Technical skills</h2>
        <div className="tiles">
          {STACK_GROUPS.map((group, index) => (
            <div key={group.label} className="tile" onPointerEnter={followPointer} onPointerMove={followPointer}>
              <span className="tile-number" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
              <h3>{group.label}</h3>
              <p>{group.items.join(', ')}</p>
            </div>
          ))}
        </div>
        <p className="skill-note">
          * I use AI coding agents to draft changes in these projects. I review the code and test
          the affected features. For visual work, I use supplied mockups or a component library.
        </p>
        <Toolbelt />
      </section>

      <section className="education" aria-labelledby="education-title">
        <h2 id="education-title">Education</h2>
        <div className="courses">
          {EDUCATION.map((course) => (
            <div key={course.id}>
              <p className="course-years">{course.years}</p>
              <h3>{course.degree}</h3>
              <p>{course.school}</p>
            </div>
          ))}
        </div>
      </section>
    </section>
  );
}

function earliestYear() {
  let earliest: number | null = null;
  for (const role of EXPERIENCE) {
    const years = role.meta.match(/\b20\d\d\b/g) ?? [];
    for (const text of years) {
      const year = Number(text);
      if (earliest === null || year < earliest) {
        earliest = year;
      }
    }
  }
  return earliest;
}

const firstYear = earliestYear();
const playable = PROJECTS.filter((project) =>
  project.liveUrl && (project.embedType === 'unity' || project.category === 'games')
);
const stats: [string, string][] = [];
if (firstYear !== null) {
  stats.push([`${new Date().getFullYear() - firstYear}+`, 'years building software and games']);
}
stats.push(
  [String(PROJECTS.length), 'projects in this portfolio'],
  [String(playable.length), 'games and labs you can play right now'],
);
const fields = ['EdTech', 'Games', 'Mobile apps', 'E-commerce', 'Backend & APIs'];

export function PlayableAbout() {
  return (
    <section className="about-band" id="about" tabIndex={-1} aria-labelledby="profile-title">
      <div className="portrait">
        <WovenRing />
        <img src="/media/azrin.webp" alt={PROFILE.name} width={570} height={712} loading="lazy" />
      </div>
      <div>
        <h2 id="profile-title">About me</h2>
        <p>
          In Genius UPKK Adventure, pupils gather resources to build an island, then try a
          five-question revision round. In my virtual labs, I used PHP and MySQL to save their
          progress and quiz results.
        </p>
        <p>
          Some of my projects solve smaller problems. Hopboard lets you copy text between a Windows
          PC and an Android phone over Wi-Fi. ScreenPace lowers the display refresh rate when the
          PC is idle or playing video and raises it for games.
        </p>
        <p>Available for remote or hybrid work. {PROFILE.relocationNote}.</p>
        <div className="ruler">
          <i aria-hidden="true" />
          <dl>
            {stats.map(([value, label]) => (
              <div key={label}>
                <dt>{label}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
      <div className="worked-across">
        <h3>Worked across</h3>
        <ul>
          {fields.map((field) => <li key={field}>{field}</li>)}
        </ul>
      </div>
    </section>
  );
}

export function PlayableContact({
  paused = false,
  litHouses,
}: {
  paused?: boolean;
  litHouses?: [boolean, boolean];
} = {}) {
  const { copied, copyStatus, copy } = useCopyFeedback(
    'Email address copied.',
    'Could not copy the address. Use the email link.',
  );
  async function copyEmail() {
    const ok = await copy(PROFILE.email);
    if (ok) {
      playUiSound('tap');
    }
  }
  const whatsappHref = `https://wa.me/${PROFILE.whatsappNumber}?text=${encodeURIComponent(
    "Hi Azrin, I'm reaching out from your portfolio site.",
  )}`;

  return (
    <footer className="playable contact-dusk" id="contact" tabIndex={-1} aria-labelledby="contact-title">
      <Songket />
      <div className="contact-content">
        <h2 className="contact-headline" id="contact-title">
          If you wanna talk business, <span>let’s talk.</span>
        </h2>
        <a className="contact-address" href={`mailto:${PROFILE.email}`}>{PROFILE.email}</a>
        <div className="contact-pills">
          <a className="gold" href={`mailto:${PROFILE.email}`}><EnvelopeClosedIcon aria-hidden="true" /> Email me</a>
          <button className="glass" onClick={copyEmail}>
            {copied ? <CheckIcon aria-hidden="true" /> : <CopyIcon aria-hidden="true" />}
            {copied ? 'Copied' : 'Copy email'}
          </button>
          <a className="glass" href={whatsappHref} target="_blank" rel="noopener noreferrer">WhatsApp</a>
          <a className="glass" href={PROFILE.linkedinUrl} target="_blank" rel="me noopener noreferrer">
            <LinkedInLogoIcon aria-hidden="true" /> LinkedIn
          </a>
          <a className="glass" href={PROFILE.githubUrl} target="_blank" rel="me noopener noreferrer">
            <GitHubLogoIcon aria-hidden="true" /> GitHub
          </a>
        </div>
        <span role="status" className="copy-status">{copyStatus}</span>
        <nav className="contact-links" aria-label="Résumé and services">
          <a href={PROFILE.resumeUrl} target="_blank" rel="noopener noreferrer">Résumé (PDF)</a>
          <a href={hireHome} target="_blank" rel="noopener noreferrer">Freelance services</a>
        </nav>
        <p className="contact-sign">{PROFILE.name}, game and software developer. {PROFILE.location}.</p>
      </div>
      <YardHorizon closing paused={paused} litHouses={litHouses} />
    </footer>
  );
}
