import type { AudiencePreset, EstimatorOption, ServiceItem } from '../types';
import { PROFILE } from './profile';

export { PROFILE };

export const HIRE_AUDIENCE_PRESETS: AudiencePreset[] = [
  {
    id: 'client',
    label: 'Clients',
    headline: 'Flutter apps and Laravel APIs, from first build to store release',
    subcopy:
      'I build mobile apps, Stripe billing and desktop tools for small businesses, and fix Play Store and App Store releases that got stuck.',
    primaryCtaLabel: 'Estimate a project',
    secondaryCtaLabel: 'WhatsApp directly',
    secondaryCtaHref: `https://wa.me/${PROFILE.whatsappNumber}?text=${encodeURIComponent(
      "Hi Azrin, I saw your services page and I'd like to discuss a software project."
    )}`,
    highlightPoints: [
      'Stripe billing and server-side verification',
      'Play Store and App Store release fixes',
      'Staging demo before handover',
    ],
  },
  {
    id: 'researcher',
    label: 'Researchers',
    headline: 'Unity and AR prototypes for education',
    subcopy:
      'I build virtual science labs, Vuforia AR math activities and Malay and English AI tutors for Malaysian researchers and education teams.',
    primaryCtaLabel: 'Scope Your Prototype',
    secondaryCtaLabel: 'See EdTech & AR Demos',
    secondaryCtaHref: '/?category=edtech#projects',
    highlightPoints: [
      'Unity 2D/3D experiments, quizzes & Phaser browser games',
      'OpenAI API tutors with curriculum guardrails',
      'Offline-first Android APKs & web builds for schools',
    ],
  },
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'srv-api-stripe',
    title: 'PHP / Laravel APIs & Stripe Billing',
    summary:
      'Custom REST APIs, MySQL databases, Stripe subscription & server-side verification, cPanel migrations, and urgent hosting fixes.',
    starterRm: 350,
    starterUsd: 80,
    turnaround: '2–14 days depending on scope',
    deliverables: [
      'REST endpoints verified in Postman',
      'Stripe checkout, webhooks & entitlement checks',
      'cPanel / WordPress / PHP backup & server recovery',
    ],
    estimateType: 'api-stripe',
  },
  {
    id: 'srv-flutter',
    title: 'Flutter Apps & Store Publishing Fixes',
    summary:
      'Android/iOS Flutter app screens, API integration, Play Store & App Store submission troubleshooting, TestFlight, and signing fixes.',
    starterRm: 250,
    starterUsd: 60,
    turnaround: '1–21 days depending on scope',
    deliverables: [
      'Google Play & Apple App Store signing / rejection fixes',
      'Flutter mobile UI wired to Laravel or Supabase',
      'Offline storage, notifications & testable APK/IPA builds',
    ],
    estimateType: 'flutter-app',
  },
  {
    id: 'srv-edtech',
    title: 'EdTech, Unity 2D/3D/AR & AI Prototypes',
    summary:
      'Interactive learning apps, PhD research prototypes, Vuforia AR scenes, OpenAI API tutors with guardrails, and HTML5/Phaser games.',
    starterRm: 1500,
    starterUsd: 350,
    turnaround: '1–5 weeks depending on modules',
    deliverables: [
      'Unity 2D/3D/AR or Phaser + Capacitor Android builds',
      'Context-aware OpenAI tutoring & Malay/English flows',
      'Research-ready logging, quizzes & local/MySQL score sync',
    ],
    estimateType: 'edtech-unity',
  },
  {
    id: 'srv-bots-tools',
    title: 'AI Bots, Automation & Desktop Utilities',
    summary:
      'Custom Discord AI bots, Python automation scripts, OpenAI/Whisper workflows, and packaged Windows desktop tools with installers.',
    starterRm: 400,
    starterUsd: 95,
    turnaround: '3–14 days depending on scope',
    deliverables: [
      'Discord bots with OpenAI / local Whisper & SQLite',
      'Windows utilities packaged via Inno Setup installers',
      'Automated browser & API checks before handover',
    ],
    estimateType: 'bot-tool',
  },
];

export const ESTIMATOR_OPTIONS: EstimatorOption[] = [
  {
    id: 'api-stripe',
    label: 'Bug Fix / PHP API / Stripe Integration',
    shortLabel: 'API & Stripe',
    description: 'REST API debugging, Stripe subscription verification, MySQL queries, or cPanel server fixes.',
    tiers: {
      quick: {
        rmMin: 350,
        rmMax: 900,
        usdMin: 80,
        usdMax: 210,
        timeline: '2–5 days',
        deliverableHint: 'Root-cause fix, Postman test proof & deployment to your cPanel/server.',
      },
      mvp: {
        rmMin: 1200,
        rmMax: 2800,
        usdMin: 280,
        usdMax: 650,
        timeline: '1–2 weeks',
        deliverableHint: 'Custom Laravel/PHP REST API endpoints + Stripe subscription verification + MySQL schema.',
      },
      full: {
        rmMin: 3000,
        rmMax: 6500,
        usdMin: 700,
        usdMax: 1500,
        timeline: '3–5 weeks',
        deliverableHint: 'Full backend module with role-based auth, admin endpoints, Stripe billing & docs.',
      },
    },
  },
  {
    id: 'store-publish',
    label: 'Play Store / App Store Publishing & Build Fix',
    shortLabel: 'Store Publish',
    description: 'Resolve Android/iOS signing errors, SDK target bumps, TestFlight uploads, or store review rejections.',
    tiers: {
      quick: {
        rmMin: 250,
        rmMax: 650,
        usdMin: 60,
        usdMax: 150,
        timeline: '1–4 days',
        deliverableHint: 'Fix build/signing errors and upload a passing AAB/IPA to Play Console or App Store Connect.',
      },
      mvp: {
        rmMin: 750,
        rmMax: 1600,
        usdMin: 175,
        usdMax: 370,
        timeline: '4–8 days',
        deliverableHint: 'Upgrade legacy Flutter/Android/iOS packages, fix permissions & guide through beta review.',
      },
      full: {
        rmMin: 1800,
        rmMax: 3500,
        usdMin: 420,
        usdMax: 820,
        timeline: '1.5–3 weeks',
        deliverableHint: 'Multi-store release rescue, Capacitor Android packaging & compliance fixes.',
      },
    },
  },
  {
    id: 'flutter-app',
    label: 'Flutter Mobile App (Android / iOS / Desktop)',
    shortLabel: 'Flutter App',
    description: 'Cross-platform mobile apps with predictable state management, REST API sync, or Supabase PostgreSQL.',
    tiers: {
      quick: {
        rmMin: 500,
        rmMax: 1200,
        usdMin: 120,
        usdMax: 280,
        timeline: '3–6 days',
        deliverableHint: 'Add 1–3 new screens, fix API state bugs, or implement local storage/reminders.',
      },
      mvp: {
        rmMin: 1800,
        rmMax: 4000,
        usdMin: 420,
        usdMax: 920,
        timeline: '2–3 weeks',
        deliverableHint: 'Working 4–7 screen Flutter MVP connected to Laravel API or Supabase with auth.',
      },
      full: {
        rmMin: 4500,
        rmMax: 9500,
        usdMin: 1050,
        usdMax: 2200,
        timeline: '4–7 weeks',
        deliverableHint: 'Complete multi-role Flutter app + backend API + store submission handover.',
      },
    },
  },
  {
    id: 'edtech-unity',
    label: 'Unity 2D/3D/AR or AI Learning Prototype',
    shortLabel: 'Unity / AR / EdTech',
    description: 'PhD research interventions, STEM simulations, Vuforia AR, Phaser web games, or OpenAI tutors.',
    tiers: {
      quick: {
        rmMin: 600,
        rmMax: 1400,
        usdMin: 140,
        usdMax: 320,
        timeline: '3–7 days',
        deliverableHint: 'Fix C# bugs, add quiz scoring, or wire OpenAI/MySQL into an existing Unity/Phaser project.',
      },
      mvp: {
        rmMin: 1800,
        rmMax: 3800,
        usdMin: 420,
        usdMax: 880,
        timeline: '1.5–3 weeks',
        deliverableHint: 'Working interactive learning module / research prototype (PC, Web, or Android APK).',
      },
      full: {
        rmMin: 4200,
        rmMax: 8500,
        usdMin: 980,
        usdMax: 1950,
        timeline: '3–6 weeks',
        deliverableHint: 'Multi-level 2D/3D/AR application with AI tutor guardrails, voice-overs & database tracking.',
      },
    },
  },
  {
    id: 'web-laravel',
    label: 'PHP / Laravel / WordPress Web App',
    shortLabel: 'Web / Laravel',
    description: 'Database-driven PHP/Laravel web tools, dashboards, cPanel deployments, or WordPress fixes.',
    tiers: {
      quick: {
        rmMin: 300,
        rmMax: 850,
        usdMin: 70,
        usdMax: 195,
        timeline: '2–5 days',
        deliverableHint: 'WordPress/cPanel repair, migration, SSL setup, or PHP form/database bug fix.',
      },
      mvp: {
        rmMin: 1400,
        rmMax: 3200,
        usdMin: 320,
        usdMax: 740,
        timeline: '1.5–3 weeks',
        deliverableHint: 'Custom PHP/Laravel + MySQL portal with login, role access & responsive views.',
      },
      full: {
        rmMin: 3500,
        rmMax: 7500,
        usdMin: 820,
        usdMax: 1750,
        timeline: '3–6 weeks',
        deliverableHint: 'Full web system with admin dashboard, payment gateway, Playwright tests & cPanel deploy.',
      },
    },
  },
  {
    id: 'bot-tool',
    label: 'Custom Discord AI Bot / Script / Desktop Tool',
    shortLabel: 'AI Bot / Tool',
    description: 'Discord bots with OpenAI/Whisper, Python automation scripts, or Windows utilities.',
    tiers: {
      quick: {
        rmMin: 400,
        rmMax: 950,
        usdMin: 95,
        usdMax: 220,
        timeline: '2–5 days',
        deliverableHint: 'Custom slash commands, Python automation script, or OpenAI prompt workflow.',
      },
      mvp: {
        rmMin: 1100,
        rmMax: 2400,
        usdMin: 260,
        usdMax: 560,
        timeline: '1–2 weeks',
        deliverableHint: 'Self-hosted Discord AI bot or desktop utility with SQLite persistence & local config.',
      },
      full: {
        rmMin: 2600,
        rmMax: 5500,
        usdMin: 600,
        usdMax: 1280,
        timeline: '2.5–5 weeks',
        deliverableHint: 'Packaged Electron/.NET app with Inno Setup installer, dashboard & automated checks.',
      },
    },
  },
];

export const WORKFLOW_STEPS = [
  {
    step: '01',
    title: 'Agree on scope and price',
    detail: 'We agree on 4–6 clear bullet deliverables, timeline, and 2 revision rounds before any coding starts.',
  },
  {
    step: '02',
    title: 'First working build',
    detail: 'I deliver an early working build quickly using reusable templates and AI-accelerated drafts, and review every line myself.',
  },
  {
    step: '03',
    title: 'Walkthrough before final payment',
    detail: 'You verify the working feature on a staging server or a screen-recorded walkthrough before the final invoice.',
  },
  {
    step: '04',
    title: 'Source code and handover',
    detail: 'You receive the source code, deployment notes, and verified builds. 40 to 50 percent deposit, the rest on delivery.',
  },
];
