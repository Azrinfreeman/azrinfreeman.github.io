import type {
  CommercialHighlightItem,
  DemoEmbed,
  EducationItem,
  ExperienceItem,
  ProjectCategory,
  ProjectItem,
} from '../types';
import generatedProjects from './generated-projects.json';
import { PROFILE } from './profile';
import {
  CATEGORY_LABELS,
  MANUAL_PROJECTS,
  PINNED_REPO_ORDER,
  PROJECT_OVERRIDES,
} from './overrides';

export { PROFILE };

export const PORTFOLIO_HERO = {
  headline: 'Software developer for web, mobile and Unity',
  subcopy:
    'I build Flutter apps with Laravel backends and Stripe billing, Unity learning games for schools, and AI-assisted tools. Based in Kota Bharu, available immediately, and ready to relocate anywhere in Malaysia.',
  highlightPoints: [
    'B.IT (Game Technology) from UTeM and a Diploma in IT from UTHM',
    'PHP/Laravel, MySQL, Flutter/Dart, Unity/C#, Stripe & OpenAI APIs',
    'Shipped EdTech apps, store releases and open-source tools since 2018',
  ],
};

export const EXPERIENCE: ExperienceItem[] = [
  {
    id: 'exp-hanana',
    title: 'Software / Unity Developer Officer',
    org: 'Hanana Academy Sdn Bhd',
    meta: 'Jan 2024 – Nov 2026 · Full-time · Tumpat, Kelantan (Hybrid)',
    detail:
      'Built Unity/C# educational apps and web learning games for Malaysian primary pupils, released as browser builds and signed Android apps. The shipped games are covered under Projects.',
  },
  {
    id: 'exp-techies',
    title: 'Unity / Flutter Developer',
    org: 'Techies Inc',
    meta: 'Feb 2019 – Jan 2024 · Freelance · Remote',
    detail:
      'Built Unity 3D virtual labs, Vuforia AR math activities and Flutter applications for education researchers and clients, backed by PHP REST APIs and MySQL for student progress tracking.',
  },
  {
    id: 'exp-independent',
    title: 'Independent Software Contracts',
    org: 'Self-employed',
    meta: '2018 – Present · Freelance',
    detail:
      'Delivered Flutter + Laravel projects such as the IKTISASS talent management portal, plus desktop utilities, Discord AI bots and open-source tools maintained on GitHub.',
  },
];

export const EDUCATION: EducationItem[] = [
  {
    id: 'edu-utem',
    degree: 'Bachelor of Information Technology (Game Technology)',
    school: 'Universiti Teknikal Malaysia Melaka (UTeM)',
    years: '2018 – 2022',
  },
  {
    id: 'edu-uthm',
    degree: 'Diploma in Information Technology',
    school: 'Universiti Tun Hussein Onn Malaysia (UTHM)',
    years: '2016 – 2018',
  },
];

export const PROJECT_CATEGORIES: { id: ProjectCategory; label: string }[] = [
  { id: 'all', label: 'All projects' },
  { id: 'mobile', label: 'Flutter apps' },
  { id: 'backend', label: 'Backend & Stripe' },
  { id: 'wordpress', label: 'WordPress & websites' },
  { id: 'edtech', label: 'EdTech, Unity & AR' },
  { id: 'games', label: 'Games' },
  { id: 'tools', label: 'AI bots, web & desktop' },
];

interface RawSyncedProject {
  repoKey: string;
  repoName: string;
  id: string;
  title: string;
  tagline: string;
  category: Exclude<ProjectCategory, 'all'>;
  featuredInReel?: boolean;
  durationBadge?: string;
  posterUrl?: string;
  loopVideoUrl?: string;
  videoUrl?: string;
  gallery?: { src: string; caption: string }[];
  stack: string[];
  problem: string;
  solution: string;
  highlights: string[];
  disclosureNote?: string;
  aiDirectedNote?: string;
  repoUrl?: string;
  releaseUrl?: string;
  releaseTag?: string;
  liveUrl?: string;
  liveLabel?: string;
  extraLinks?: { label: string; url: string }[];
  embedType?: DemoEmbed;
  mobileOk?: boolean;
  primaryLanguage?: string;
  updatedAt?: string;
}

function buildMergedProjects(): ProjectItem[] {
  // Keep manual entries authoritative if a matching GitHub repo is later tagged "portfolio".
  const manualKeys = new Set<string>();
  for (const item of MANUAL_PROJECTS) {
    manualKeys.add((item.repoKey || item.repoName || item.id).toLowerCase());
    manualKeys.add(item.id.toLowerCase());
  }

  const syncedList = ((generatedProjects as RawSyncedProject[]) || []).filter((raw) => {
    const key = (raw.repoKey || raw.repoName || raw.id).toLowerCase();
    const id = raw.id.toLowerCase();
    return !manualKeys.has(key) && !manualKeys.has(id);
  });

  const rawList = [...syncedList, ...MANUAL_PROJECTS];

  const merged = rawList.map((raw): ProjectItem & { _repoKey: string } => {
    const key = (raw.repoKey || raw.repoName || raw.id).toLowerCase();
    const ov = PROJECT_OVERRIDES[key] || {};
    const category = ov.category ?? raw.category ?? 'tools';
    const posterUrl = raw.posterUrl ?? ov.posterUrl;
    const videoUrl = raw.videoUrl ?? ov.videoUrl;
    const loopVideoUrl = raw.loopVideoUrl ?? ov.loopVideoUrl;
    const gallery = ov.curatedGallery ?? raw.gallery ?? ov.gallery;
    const visualVariant =
      ov.visualVariant ?? (!posterUrl && !videoUrl ? 'auto' : undefined);

    return {
      _repoKey: key,
      id: ov.id ?? raw.id,
      title: ov.title ?? raw.title,
      tagline: ov.tagline ?? raw.tagline,
      category,
      categoryLabel: CATEGORY_LABELS[category],
      featuredInReel: Boolean(raw.featuredInReel ?? ov.featuredInReel),
      reelLabel: ov.reelLabel ?? ov.title ?? raw.title,
      durationBadge:
        raw.durationBadge ??
        ov.durationBadge ??
        (videoUrl ? 'Video Demo' : gallery && gallery.length > 1 ? `${gallery.length} Shots` : undefined),
      posterUrl,
      loopVideoUrl,
      videoUrl,
      gallery,
      visualVariant,
      stack: ov.stack ?? raw.stack,
      problem: ov.problem ?? raw.problem,
      solution: ov.solution ?? raw.solution,
      highlights: ov.highlights ?? raw.highlights,
      disclosureNote: ov.disclosureNote ?? raw.disclosureNote,
      aiDirectedNote: ov.aiDirectedNote ?? raw.aiDirectedNote,
      repoUrl: raw.repoUrl,
      releaseUrl: raw.releaseUrl ?? ov.releaseUrl,
      releaseTag: raw.releaseTag ?? ov.releaseTag,
      liveUrl: ov.liveUrl ?? raw.liveUrl,
      liveLabel: ov.liveLabel ?? raw.liveLabel,
      extraLinks: ov.extraLinks ?? raw.extraLinks,
      embedType: ov.embedType ?? raw.embedType,
      mobileOk: ov.mobileOk ?? raw.mobileOk,
      primaryLanguage: raw.primaryLanguage,
      updatedAt: raw.updatedAt,
    };
  });

  merged.sort((a, b) => {
    const idxA = PINNED_REPO_ORDER.indexOf(a._repoKey);
    const idxB = PINNED_REPO_ORDER.indexOf(b._repoKey);
    if (idxA !== -1 && idxB !== -1) return idxA - idxB;
    if (idxA !== -1) return -1;
    if (idxB !== -1) return 1;
    return (b.updatedAt || '').localeCompare(a.updatedAt || '');
  });

  return merged.map(({ _repoKey: _, ...item }) => item);
}

export const PROJECTS: ProjectItem[] = buildMergedProjects();

export const COMMERCIAL_HIGHLIGHTS: CommercialHighlightItem[] = [
  {
    id: 'comm-iktisass',
    title: 'Talent Management Application (IKTISASS)',
    roleMeta: 'Freelance contract (2025)',
    summary:
      'Built the Flutter mobile application and the Laravel REST API connecting it to an existing Laravel and MySQL-backed web platform, extending the website into a mobile-first app with administrator/user role functionality and responsive data dashboards.',
    stack: ['Flutter', 'Dart', 'Laravel REST API', 'MySQL', 'Role-Based Dashboards'],
  },
  {
    id: 'comm-hanana-games',
    title: 'Primary-School Web & Android Learning Games (Hanana Academy)',
    roleMeta: 'Software / Unity Developer Officer (Jan 2024 – Nov 2026)',
    summary:
      'Developed Unity/C# educational applications and shipped browser and signed Android learning games for Malaysian primary pupils using Phaser, Vite, and Capacitor, including an offline-first PWA and Malay/English voice-overs generated with Microsoft Edge neural TTS (msedge-tts).',
    stack: ['Unity / C#', 'Phaser', 'Vite', 'Capacitor Android', 'PWA (Offline-First)', 'msedge-tts'],
  },
];

export const PROCESS_STEPS = [
  {
    title: 'Figure out the actual problem',
    body: 'Before I open Unity or write a migration, I want to know who’s going to use it, what’s annoying them today, and what really has to be in v1. A 20-minute chat here can save a week later.',
  },
  {
    title: 'Get something clickable early',
    body: 'I put a rough build together fast, on a real phone or a staging server. It’s much easier to tell me “no, not like that” when you can tap it.',
  },
  {
    title: 'Do the boring parts properly',
    body: 'Auth, payment webhooks, offline mode, database indexes. Nobody screenshots this stuff, but it’s what breaks after launch. I also try to write it so the next dev doesn’t hate me.',
  },
  {
    title: 'Ship it and stay around',
    body: 'Store release, server deploy, a short handover doc for your team, whatever it needs to run without me. And if something breaks the week after, you can still message me.',
  },
];

export interface Testimonial {
  id: string;
  quote: string;
  name: string;
  role: string;
}

// Real, approved quotes only. The Kind words section stays hidden while this is empty.
export const TESTIMONIALS: Testimonial[] = [];

// Made-up placeholders for previewing the layout in `npm run dev`. Never shown in a build.
export const TESTIMONIAL_DRAFTS: Testimonial[] = [
  {
    id: 'draft-hanana',
    quote: 'Azrin didn’t just hand over a Unity build and call it a day. When our test tablets lagged on the Malay voice-over scenes, he stripped it down, made it work offline, and got the APK ready before the school term started.',
    name: '[Name]',
    role: '[Role], Hanana Academy',
  },
  {
    id: 'draft-iktisass',
    quote: 'We already had a Laravel web system and needed a mobile app without rebuilding everything from scratch. He wired the REST API cleanly, handled the admin roles properly, and actually flagged edge cases we hadn’t thought of.',
    name: '[Name]',
    role: 'Project Lead, IKTISASS',
  },
  {
    id: 'draft-techies',
    quote: 'Most devs we talked to either knew Unity or knew backend, not both. Azrin built the 3D lab activities and the PHP progress tracking together, which saved us weeks of back-and-forth.',
    name: '[Name]',
    role: 'Client / Researcher, Techies Inc',
  },
];

export const STACK_GROUPS = [
  {
    label: 'Backend & APIs',
    items: ['PHP', 'Laravel (REST API)', 'MySQL / SQL', 'Stripe API', 'Supabase / PostgreSQL', 'Python (Automation & APIs)', 'cPanel & WordPress'],
  },
  {
    label: 'Mobile & Web',
    items: ['Flutter', 'Dart', 'JavaScript', 'HTML / CSS', 'Play Store & App Store Publishing', 'Node.js / Next.js / React / TypeScript*'],
  },
  {
    label: 'EdTech, Games & Desktop',
    items: ['Unity 6 / Unity 2D & 3D', 'C#', 'Vuforia AR', 'Phaser + Vite + Capacitor', '.NET / WinForms / WinUI 3*', 'Inno Setup Installers'],
  },
  {
    label: 'AI Integration & Verification',
    items: ['OpenAI API (Prompt & Guardrails)', 'Claude Code & OpenAI Codex', 'Unity MCP', 'Postman API Testing', 'Playwright / Vitest / xUnit'],
  },
];
