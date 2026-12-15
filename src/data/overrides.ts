import type { ProjectCategory, ProjectItem } from '../types';

export interface ProjectOverride extends Partial<ProjectItem> {
  repoName: string;
  curatedGallery?: ProjectItem['gallery'];
}

export interface ManualProject extends Omit<ProjectItem, 'categoryLabel'> {
  repoKey: string;
  repoName: string;
}

export const CATEGORY_LABELS: Record<Exclude<ProjectCategory, 'all'>, string> = {
  mobile: 'Mobile (Flutter)',
  backend: 'Backend & Stripe',
  wordpress: 'WordPress & Websites',
  edtech: 'EdTech, Unity & AR',
  games: 'Games',
  tools: 'AI Bots, Web & Desktop',
};

// First item leads the selected work layout. Archive ordering is independent.
export const SELECTED_WORK = [
  'evergreen-ai-virtual-lab',
  'brainey-my',
  'e-lab-prime',
  'monster-rush',
  'microfun',
];

// Match synced images by filename so a change in gallery order keeps the right caption.
export const SCREENSHOT_LABELS: Record<string, string> = {
  'gbm-suara-poster.webp': 'Three-lane run',
  'gbm-suara-home.webp': 'Home screen',
  'gbm-suara-profile.webp': 'Player profile',
  'gbm-suara-finish.webp': 'Speaking prompt',
  'mathracing-demo-poster.webp': 'Race or practise',
  'mathracing-demo-shot-2.webp': 'Two-player race',
  'mathracing-demo-shot-3.webp': 'Race results',
  'genius-wordrace-demo-poster.webp': 'Race board',
  'genius-wordrace-demo-shot-2.webp': 'Main menu',
  'genius-wordrace-demo-shot-3.webp': 'First-letter quiz',
  'spacerun-demo-poster.webp': 'Start screen',
  'spacerun-demo-shot-2.webp': 'How to play',
  'spacerun-demo-shot-3.webp': 'Collect letters',
  'genius-celik-jawi-demo-poster.webp': 'Mission results',
  'genius-celik-jawi-demo-shot-2.webp': 'Choose an activity',
  'genius-celik-jawi-demo-shot-3.webp': 'Match Jawi letters',
  'counting-critter-carnival-poster.webp': 'Choose a game',
  'counting-critter-carnival-shot-2.webp': 'Counting practice',
  'counting-critter-carnival-shot-3.webp': 'Two-player maths',
  'soccer-pong-learning-poster.webp': 'Word Cup menu',
  'soccer-pong-learning-shot-2.webp': 'Game options',
  'hopboard-poster.webp': 'Pair devices',
  'hopboard-shot-2.webp': 'Copy across devices',
  'hopboard-shot-3.webp': 'Paste on another PC',
  'screenpace-poster.webp': 'Display controls',
  'screenpace-shot-2.webp': 'Refresh rate presets',
  'screenpace-shot-3.webp': 'Tray menu',
  'graduation-flower-card-poster.webp': 'Flower bouquets',
  'graduation-flower-card-shot-2.webp': 'Quiz and letter',
  'graduation-flower-card-shot-3.webp': 'Bouquet gallery',
  'betternotes-poster.webp': 'Notes overview',
  'betternotes-shot-2.webp': 'Note editor',
  'monitor-remote-poster.webp': 'Set brightness',
  'monitor-remote-shot-2.webp': 'Control audio',
  'monitor-remote-shot-3.webp': 'PC power options',
  'virtual-lab-poster.webp': 'Activity menu',
  'virtual-lab-shot-2.webp': 'Lab simulation',
  'virtual-lab-shot-3.webp': 'Digestive system',
  'unity-subscription-unlock-poster.webp': 'Unity and PHP',
  'unity-subscription-unlock-shot-2.webp': 'Account menu',
  'unity-subscription-unlock-shot-3.webp': 'Registration form',
  'jawi-jump-cover.webp': 'Jawi Jump',
  'jawi-jump-gameplay.webp': 'Choose a word',
  'jawi-jump-level-start.webp': 'Start a level',
  'belajar-jawi-gameplay.webp': 'Letter balloons',
  'belajar-jawi-menu.webp': 'Main menu',
  'belajar-jawi-levels.webp': 'Choose a level',
  'belajar-jawi-level-start.webp': 'Start a level',
  'brainey-poster.webp': 'Homepage hero',
  'brainey-shop.webp': 'WooCommerce shop',
  'brainey-product.webp': 'Product order page',
  'e-lab-prime-poster.webp': 'Water electrolysis',
  'e-lab-prime-pendulum.webp': 'Pendulum motion',
  'e-lab-prime-refraction.webp': 'Light refraction',
  'e-lab-prime-report.webp': 'Practical report',
  'e-lab-prime-staff.webp': 'Staff workspace',
  'microfun-poster.webp': 'Activities hub',
  'microfun-exhibit.webp': '3D organism exhibit',
  'microfun-mindmap.webp': 'Micro Thinker mind map',
  'microfun-quiz.webp': 'Malay quiz',
};

// Reading order groups related work without changing the catalogue or Classic.
export const CASE_STUDIES = [
  {
    id: 'genius-upkk-adventure',
    summary: 'I built a Unity island adventure around five-question UPKK quizzes in Malay. Each correct answer earns ten stars.',
  },
  {
    id: 'evergreen-ai-virtual-lab',
    summary: 'I connected a Malay-language Unity science lab to an AI tutor that gives hints based on the current experiment.',
  },
  {
    id: 'e-lab-prime',
    summary: 'I built an eight-experiment Form 1 3D virtual science lab in Unity 6 with bilingual Malay/English narration, practical reports, and PHP/MySQL progress sync.',
  },
  {
    id: 'microfun',
    summary: 'I built an eight-module Malay science game in Unity 6 with 15 interactive 3D microorganism exhibits, mind-map exercises, and narrated quizzes.',
  },
  {
    id: 'mathfun-education',
    summary: 'I combined timed maths games with camera-based augmented reality activities in Unity.',
  },
  {
    id: 'virtual-lab',
    summary: 'For these 3D Unity experiments, I used PHP and MySQL to save student progress and quiz results.',
  },
  {
    id: 'unity-subscription-unlock',
    summary: 'Before Unity unlocks a stage, my PHP API checks the player’s Stripe subscription. The walkthrough uses sample data.',
  },
  {
    id: 'brainey-my',
    summary: 'I built this WordPress and WooCommerce e-commerce site for Madu Kelulut with Elementor, theme customization, cPanel hosting, and one year of maintenance.',
  },
  {
    id: 'talentlink-job-portal-demo',
    summary: 'I built the Flutter app and connected it to Laravel APIs. It shipped as Student LMS. This demo uses fictional data.',
  },
  {
    id: 'appointly',
    summary: 'I designed this Flutter scheduler to work offline, with recurring appointments, local reminders and portable backups.',
  },
  {
    id: 'betternotes',
    summary: 'I gave each note its own sticky window in this Flutter app for Windows. Notes work offline and can sync through Supabase.',
  },
  {
    id: 'hopboard',
    summary: 'I paired Windows and Android devices in Flutter so users can copy text between them over encrypted local Wi-Fi.',
  },
  {
    id: 'monster-rush',
    summary: 'I built a maths arcade game with adaptive difficulty and a split-screen mode for two players on one device.',
  },
  {
    id: 'monitor-remote',
    summary: 'I built a Windows tray app that lets a phone browser control a PC over Wi-Fi. Users choose which controls to share.',
  },
  {
    id: 'screenpace',
    summary: 'My Windows utility lowers the display refresh rate during idle time or video playback and raises it for games.',
  },
  {
    id: 'hujan',
    summary: 'I packaged a Discord bot as a Windows tray app. It streams ambient sound and summarises meetings locally with consent.',
  },
  {
    id: 'graduation-flower-card',
    summary: 'I wrote a graduation card in vanilla JavaScript. A short quiz reveals a personal letter and eight bouquets drawn in code.',
  },
];

export const GENIUS_SCENES = [
  { label: 'Main menu', src: '/media/posters/genius-upkk-menu.webp', caption: 'Genius UPKK main menu' },
  { label: 'Island', src: '/media/posters/genius-upkk-world.webp', caption: 'Exploring the island to gather resources' },
  { label: 'Quiz', src: '/media/posters/genius-upkk-quiz.webp', caption: 'A multiple-choice revision question in Malay' },
];

export const MOBILE_GAME_HERO = {
  id: 'monster-rush',
  summary: 'Solve the sums before the monsters reach the line. Play solo or share the screen with a friend.',
};

export const FEATURED_STORIES = [
  {
    id: 'genius-upkk-adventure',
    label: 'Games',
    summary: 'Build an island and try a five-question revision round.',
    note: 'I paired island progression with short quizzes. The questions and answer positions change between rounds. Each correct answer earns ten stars.',
    chapters: [],
  },
  {
    id: 'talentlink-job-portal-demo',
    label: 'Apps',
    summary: 'I built the Flutter app released as Student LMS. This demo uses fictional data.',
    note: 'I connected the iOS and Android app to Laravel APIs so applicants can track a job from the listing to the interview.',
    chapters: [
      { seconds: 15, end: 18, label: 'View a role' },
      { seconds: 21, end: 24, label: 'Track application' },
      { seconds: 24, end: 27, label: 'See interview' },
    ],
  },
  {
    id: 'unity-subscription-unlock',
    label: 'Backend',
    summary: 'See how a PHP service checks access to Unity content.',
    note: 'I connected the Unity client to a PHP service that checks subscription status. The walkthrough illustrates checkout with sample data.',
    chapters: [
      { seconds: 32, end: 35, label: 'Checkout' },
      { seconds: 36, end: 41, label: 'Server confirmation' },
    ],
  },
];

export const PINNED_REPO_ORDER: string[] = [
  'evergreen-ai-virtual-lab',
  'e-lab-prime',
  'microfun-demo',
  'talentlink-job-portal-demo',
  'unity-subscription-unlock',
  'brainey-my',
  'genius-upkk-adventure',
  'genius-celik-jawi-demo',
  'gbm-voice-demo',
  'genius-wordrace-demo',
  'jawi-jump-demo',
  'belajar-jawi-demo',
  'hopboard',
  'hzswitcher',
  'virtual-lab',
  'mathfuneducation',
  'monitor-remote',
  'hujan',
  'betternotes',
  'appointly',
  'graduation-flower-card',
];

export const PROJECT_OVERRIDES: Record<string, ProjectOverride> = {
  'evergreen-ai-virtual-lab': {
    repoName: 'evergreen-ai-virtual-lab',
    id: 'evergreen-ai-virtual-lab',
    title: 'Evergreen STEM Virtual AI Lab',
    tagline:
      'Malay-language 2D science lab in Unity 6 with drag-and-drop experiments and an OpenAI guardrail tutor.',
    category: 'edtech',
    featuredInReel: true,
    reelLabel: 'Evergreen AI Lab',
    durationBadge: 'Video Trailer',
    posterUrl: '/media/posters/evergreen.webp',
    loopVideoUrl: '/media/videos/evergreen-loop.mp4',
    videoUrl: '/media/videos/evergreen-demo.mp4',
    liveUrl: 'https://azrinfreeman.github.io/evergreen-ai-virtual-lab/',
    liveLabel: 'Play Web Demo',
    embedType: 'unity',
    mobileOk: false,
    stack: ['Unity 6', 'C#', 'OpenAI API', 'Unity MCP', 'Claude Code', 'OpenAI Codex'],
    problem:
      'Secondary students needed a guided Malay-language virtual science lab where an AI assistant explains concepts without simply handing out direct quiz answers.',
    solution:
      'Connected Unity 6 in C# to the OpenAI Chat Completions API with per-activity system prompts and guardrails, paired with drag-and-drop experiments, quizzes, and a demo-safe fallback mode.',
    highlights: [
      'Per-activity context prompts keep tutor replies aligned to the exact experiment step.',
      'Guides learners toward hints instead of spoiling quiz answers.',
      'Environment-variable API key handling and scripted teaser capture mode.',
    ],
    disclosureNote: 'Public on GitHub with client permission.',
    aiDirectedNote:
      'Unity MCP, Claude Code, and OpenAI Codex were used to inspect scenes and polish uGUI interfaces, with all changes personally reviewed and tested.',
  },
  'microfun-demo': {
    repoName: 'microfun-demo',
    id: 'microfun',
    title: 'MicroFun',
    tagline:
      'Bahasa Melayu primary-school science learning game in Unity 6 covering microorganisms across 8 interactive activity modules, 15 3D organism exhibits, and Malay narration.',
    category: 'edtech',
    durationBadge: '4 Shots',
    posterUrl: '/media/posters/microfun-poster.webp',
    liveUrl: 'https://azrinfreeman.github.io/microfun-demo/',
    liveLabel: 'Play Web Demo',
    embedType: 'unity',
    mobileOk: false,
    gallery: [
      {
        src: '/media/posters/microfun-poster.webp',
        caption: 'Central Activities hub linking all eight microorganism learning modules.',
      },
      {
        src: '/media/posters/microfun-exhibit.webp',
        caption: 'Interactive 3D Bakteriofaj exhibit with drag-to-rotate, zoom controls, and Malay fact cards.',
      },
      {
        src: '/media/posters/microfun-mindmap.webp',
        caption: 'Micro Thinker interactive mind-map exercise with word bank, answer checks, and local saving.',
      },
      {
        src: '/media/posters/microfun-quiz.webp',
        caption: 'Unified Malay quiz interface with shuffled answers, progress indicator, and audio narration.',
      },
    ],
    stack: ['Unity 6', 'C#', 'URP', 'uGUI', 'TextMeshPro', 'Input System'],
    problem:
      'Malaysian primary science pupils studying microorganisms needed an interactive Bahasa Melayu learning app that combines microscopy exploration, growth conditions, everyday uses, and harmful effects beyond static worksheets.',
    solution:
      'Built an 8-module educational app in Unity 6 across 41 scenes, pairing illustrated lessons and 15 rotatable 3D organism exhibits with drag-and-drop experiments, a mind-map puzzle, Malay voice-over narration, and randomized quizzes.',
    highlights: [
      'Eight structured activity modules covering microorganism types, life processes, growth factors, real-world uses, harmful effects, and a mind-map synthesis exercise.',
      '15 interactive 3D organism exhibits across fungi, bacteria, algae, protozoa, and viruses with rotation controls and Malay fact cards.',
      '10 quiz scenes featuring shuffled answer options, per-question Malay audio narration, and progress indicators.',
      'Editor UI-builder and consistency-scanner pipeline keeping navigation, cards, and motion uniform across all 41 build scenes.',
    ],
    disclosureNote:
      'This repository serves only the generated WebGL demo build. The full Unity source project stays in a private repository.',
    aiDirectedNote:
      'Claude Code, OpenAI Codex, and Unity MCP were used to unify the Activity 1–8 UI builders, narration wiring, and scene QA scans, with all scenes and fixes reviewed and verified by the developer.',
  },
  'talentlink-job-portal-demo': {
    repoName: 'talentlink-job-portal-demo',
    id: 'talentlink-job-portal-demo',
    title: 'TalentLink Job & Talent Portal',
    tagline:
      'Flutter job, training and talent portal, published on the App Store and Google Play as "Student LMS".',
    category: 'mobile',
    featuredInReel: true,
    reelLabel: 'TalentLink Flutter',
    liveUrl: 'https://apps.apple.com/us/app/student-lms/id6760697438',
    liveLabel: 'App Store',
    extraLinks: [
      {
        label: 'Google Play',
        url: 'https://play.google.com/store/apps/details?id=com.stdc.iktisass&hl=en-US',
      },
    ],
    disclosureNote:
      'The client code is confidential. This public demo recreates the published app\'s flows with fictional data.',
    durationBadge: '40s Video',
    posterUrl: '/media/posters/talentlink.webp',
    videoUrl: '/media/videos/talentlink-demo.mp4',
    stack: ['Flutter', 'Dart', 'Responsive UI', 'Role Views'],
    problem:
      'A TVET learning programme needed one mobile app where students could find jobs, enrol in training and webinars, and keep track of their applications and sessions.',
    solution:
      'Built the production Flutter app for iOS and Android on top of Laravel REST APIs. It is live on both stores as "Student LMS". The client code is confidential, so this repo rebuilds the same flows offline with fictional data.',
    highlights: [
      'Live on the App Store and Google Play as "Student LMS" in the Education category.',
      'Students browse and apply for jobs, track interview invitations and offers, and enrol in training and webinars that appear in a calendar.',
      'Role-specific dashboards with responsive layouts and predictable state updates.',
      'Public demo packaged with a v1.0.0 GitHub release and a 40-second walkthrough.',
    ],
  },
  'unity-subscription-unlock': {
    repoName: 'Unity-Subscription-Unlock',
    id: 'unity-subscription-unlock',
    title: 'Stripe Subscription Unlock for Unity',
    tagline:
      'PHP REST API + MySQL + Stripe subscription verification template unlocking bundled Unity content.',
    category: 'backend',
    featuredInReel: true,
    reelLabel: 'Stripe + PHP API',
    durationBadge: '60s Video',
    posterUrl: '/media/posters/stripe-unity.webp',
    videoUrl: '/media/videos/stripe-unity-demo.mp4',
    stack: ['PHP', 'REST API', 'MySQL', 'Stripe API', 'C#', 'Unity', 'Postman'],
    problem:
      'Educational games needed to stay free to download while unlocking premium stages across a multi-game bundle through reliable monthly or annual subscriptions.',
    solution:
      'Engineered PHP REST endpoints for subscription activation, renewal, expiration, and server-side transaction verification with Stripe, wired to C# entitlement gates in Unity.',
    highlights: [
      'Every Stripe API call and callback verified in Postman before C# client integration.',
      'Server-side status verification prevents client-side entitlement tampering.',
      'New apps can reuse the subscription flow from the template.',
    ],
    disclosureNote:
      'Tested working prototype and reusable template, verified in testing but not launched to live end-users.',
  },
  'belajar-jawi-demo': {
    repoName: 'belajar-jawi-demo',
    id: 'belajar-jawi-demo',
    title: 'Belajar Jawi: Jawi Learning Game',
    tagline:
      'A Unity game that teaches Jawi to preschool and primary children, with player profiles, online score sync and a shared leaderboard.',
    category: 'edtech',
    liveUrl: 'https://azrinfreeman.github.io/belajar-jawi-demo/',
    durationBadge: '4 Shots',
    posterUrl: '/media/posters/belajar-jawi-gameplay.webp',
    gallery: [
      { src: '/media/posters/belajar-jawi-gameplay.webp', caption: 'Level 1: pick the Jawi letter from the balloons.' },
      { src: '/media/posters/belajar-jawi-menu.webp', caption: 'Main menu with games, zoo and leaderboard.' },
      { src: '/media/posters/belajar-jawi-levels.webp', caption: 'Level selection across six levels.' },
      { src: '/media/posters/belajar-jawi-level-start.webp', caption: 'Level start with timer, stars and reward progress.' },
    ],
    liveLabel: 'Play Offline Demo',
    embedType: 'unity',
    mobileOk: false,
    stack: ['Unity', 'C#', 'PHP', 'MySQL', 'UnityWebRequest', 'PlayerPrefs', 'TextMeshPro', 'Android'],
    problem:
      'Preschool and primary children need a playful way to practise Jawi (the Arabic-script Malay alphabet) and to see their progress.',
    solution:
      'A commercial learning game built in Unity with question and answer activities, an answer-arrangement puzzle, timed rounds, health and animal rewards. Progress is saved on the device, and scores are sent to a PHP server with a MySQL database that feeds a shared leaderboard. The project was later upgraded from Unity 2022 to Unity 6.',
    highlights: [
      'Sign-up is by player name only: no email, password or login. One device can hold several player profiles.',
      'Online score sync: the game sends the player name, a player ID, stars, rounds and device name to the server.',
      'Shared online leaderboard loaded from the server, and account deletion from inside the game.',
      'Local saving of profiles, scores and unlocked animals. No ads, in-app purchases or Unity Analytics.',
    ],
    disclosureNote:
      'This card describes the full project, whose source is private. The playable demo is a separate offline copy: it has no server connection, its leaderboard covers only the profiles on your device, and commercial branding is removed. Fonts include Advent Pro and Mouse Memoirs (SIL Open Font License). Art, audio and other third-party assets belong to their owners and are not licensed for reuse.',
    aiDirectedNote:
      'The Unity 6 upgrade and the offline demo were prepared with AI assistance (Claude Code), with the game and its content reviewed by the developer.',
  },
  hopboard: {
    repoName: 'hopboard',
    id: 'hopboard',
    liveUrl: 'https://azrinfreeman.github.io/hopboard/',
    title: 'Hopboard',
    tagline: 'Encrypted clipboard between PC and phone over Wi-Fi.',
    category: 'mobile',
    featuredInReel: true,
    reelLabel: 'Hopboard TLS',
    durationBadge: 'Video + 3 Shots',
    posterUrl: '/media/posters/hopboard.webp',
    videoUrl: '/media/videos/hopboard-demo.mp4',
    gallery: [
      { src: '/media/posters/hopboard.webp', caption: 'Hopboard main Windows & mobile pairing overview' },
      { src: '/media/posters/hopboard-copy.webp', caption: 'Instant copy-and-paste transfer across local devices' },
      { src: '/media/posters/hopboard-phone.webp', caption: 'Android mobile client receiving synced clipboard items' },
    ],
    stack: ['Flutter', 'Dart', 'TLS Encryption', 'Local Networking', 'Windows & Android'],
    problem:
      'I wanted to send links and OTP codes between my PC and phone without signing up for a cloud account.',
    solution:
      'Built an offline-ready Flutter desktop and mobile app that pairs devices with a six-digit code and transfers text over encrypted, certificate-pinned LAN sockets.',
    highlights: [
      'Zero cloud account or internet connection required.',
      'Certificate-pinned TLS channels, clipboard safeguards, and automated security/connection tests.',
      'Published Windows release build with documentation.',
    ],
  },
  hzswitcher: {
    repoName: 'HzSwitcher',
    id: 'hzswitcher',
    title: 'HzSwitcher',
    tagline:
      'Windows 10/11 tray app for switching monitor refresh rates and brightness with per-app profiles and automation.',
    category: 'tools',
    featuredInReel: true,
    reelLabel: 'HzSwitcher .NET',
    durationBadge: '55s Video',
    posterUrl: '/media/posters/hzswitcher.webp',
    videoUrl: '/media/videos/hzswitcher-demo.mp4',
    stack: ['C#', '.NET', 'Windows Forms', 'xUnit', 'Inno Setup'],
    problem:
      'My laptop was burning battery at 144Hz while I read documents, and Windows buries the refresh-rate switch three menus deep.',
    solution:
      'Created a native Windows tray utility with instant presets, global hotkeys, per-app profiles, automatic idle/video power-saver rules, and a fallback-rate safety net.',
    highlights: [
      'Automatic power-saver lowers refresh rate when idle or playing video.',
      'Includes xUnit tests for core logic and a packaged Inno Setup Windows installer.',
      'Built with AI coding agents, then personally reviewed, tested, and shipped.',
    ],
    aiDirectedNote:
      'Built by directing AI coding agents, then personally reviewed and verified with xUnit tests and Windows installer testing.',
  },
  'virtual-lab': {
    repoName: 'Virtual-Lab',
    id: 'virtual-lab',
    title: 'Virtual Biology Lab (Form 5)',
    tagline:
      'Unity 3D interactive biology laboratory connected to PHP REST APIs and MySQL for guided school experiments.',
    category: 'edtech',
    durationBadge: '60s Video',
    posterUrl: '/media/posters/virtual-lab.webp',
    videoUrl: '/media/videos/virtual-lab-demo.mp4',
    liveUrl: 'https://azrinfreeman.github.io/Virtual-Lab/',
    liveLabel: 'Play Web Demo',
    embedType: 'unity',
    mobileOk: false,
    gallery: [
      { src: '/media/posters/virtual-lab.webp', caption: 'Guided 3D virtual biology lab experiment scene' },
      { src: '/media/posters/virtual-lab-menu.webp', caption: 'Module selection and interactive lesson menu' },
      { src: '/media/posters/virtual-lab-anatomy.webp', caption: 'Interactive anatomy inspection and nutrition quiz' },
    ],
    stack: ['Unity 3D', 'C#', 'PHP', 'REST API', 'MySQL'],
    problem:
      'Form 5 biology students and researchers needed hands-on virtual lab simulations with persistent student progress and quiz scoring stored remotely.',
    solution:
      'Developed interactive 3D lab procedures, anatomy inspection modules, and quizzes in Unity, backed by PHP REST APIs and a MySQL database.',
    highlights: [
      'Combines interactive 3D apparatus simulation with PHP/MySQL account & results storage.',
      'Built for PhD educational research under Techies Inc freelance work.',
      'Includes full 60-second gameplay trailer and multi-module progression.',
    ],
    disclosureNote: 'Public on GitHub with client permission.',
  },
  'genius-upkk-adventure': {
    repoName: 'Genius-UPKK-Adventure',
    id: 'genius-upkk-adventure',
    title: 'Genius UPKK Adventure',
    tagline:
      'Unity 6 educational adventure game combining island-building progression with Malay UPKK revision quizzes.',
    category: 'games',
    durationBadge: '3 Shots',
    posterUrl: '/media/posters/genius-upkk.webp',
    curatedGallery: GENIUS_SCENES,
    liveUrl: 'https://azrinfreeman.github.io/Genius-UPKK-Adventure/',
    liveLabel: 'Play in browser',
    embedType: 'unity',
    mobileOk: false,
    stack: ['Unity 6', 'C#', 'URP', 'Input System', 'uGUI', 'WebGL'],
    problem:
      'Primary pupils preparing for UPKK needed an engaging revision format beyond static worksheets, combining exploration and progression with Malay subject quizzes.',
    solution:
      'Built an educational adventure game in Unity 6 on top of the Watermelon Core world-building framework, pairing resource gathering and stage progression with randomized 5-question UPKK quiz rounds across Akidah, Ibadah, Sirah, and Adab.',
    highlights: [
      '20 question groups across five world stages covering Akidah, Ibadah, Sirah, and Adab.',
      'Randomized questions and answer button positions (3 choices for levels 1-12, 4 choices for later levels) with +10 stars per correct answer.',
      'Local learner profile creation, switching, and star persistence in browser storage (with an in-memory fallback for sandboxed iframes).',
    ],
    disclosureNote:
      'Built at Hanana Academy Sdn Bhd and cleared for public portfolio release. Uses the Watermelon Core framework and bundled assets; browser demo disables remote reporting and runs with local rankings only.',
  },
  'genius-celik-jawi-demo': {
    repoName: 'genius-celik-jawi-demo',
    id: 'genius-celik-jawi-demo',
    title: 'Genius Jawi Adventure',
    tagline:
      'Bilingual (Malay/English) Jawi adventure for ages 4-7: 16 missions across listening, tracing, puzzles, word building and stories.',
    category: 'games',
    liveUrl: 'https://azrinfreeman.github.io/genius-celik-jawi-demo/',
    liveLabel: 'Play Web Demo',
    embedType: 'web',
    mobileOk: false,
    stack: ['JavaScript', 'HTML5 / CSS3', 'Canvas Tracing', 'Web Audio', 'PWA Service Worker', 'localStorage'],
    problem:
      'Young learners needed a friendly way to recognise, hear and write Jawi letters at home and in class, without accounts or adverts.',
    solution:
      'Built a storybook learning game with 16 missions in four chapters teaching all 37 Jawi letters, with local learner profiles, stars and stickers kept on-device, bundled Malaysian Malay and English voice prompts, and a parent dashboard. The public demo runs fully offline with the online league disabled.',
    highlights: [
      '16 missions across four chapters - Letter Grove, Discovery Trail, Reading Quarter and Story Finale - teaching all 37 Jawi letters.',
      'Listening, tracing, puzzle, spelling and story activities with bundled Malaysian Malay and English voice prompts.',
      'Local learner profiles with marks, stickers and unlocks saved on-device, plus a parent dashboard and pronunciation practice.',
      'Playable demo runs fully offline: no account, no tracking, no server calls, and nothing leaves your device.',
    ],
    disclosureNote:
      'Full source stays in a private repository; this repo serves only the generated demo build. Progress is saved in your browser on your own device.',
  },
  'spacerun-demo': {
    repoName: 'spacerun-demo',
    id: 'spacerun-demo',
    title: 'SpaceRun — Genius Jawi Bintang',
    tagline:
      'A Jawi letter-learning runner in Unity 6: collect letters, listen-and-choose, and build words across three levels.',
    category: 'games',
    liveUrl: 'https://azrinfreeman.github.io/spacerun-demo/',
    liveLabel: 'Play Web Demo',
    embedType: 'unity',
    mobileOk: false,
    stack: ['Unity 6', 'C#', 'URP 2D', 'Input System', 'WebGL', 'Android (IL2CPP / ARM64)'],
    problem:
      'Malaysian children learning Jawi (the Arabic-script Malay alphabet) needed a playful way to recognise letters, hear their sounds and build words — at home or in class, without accounts or adverts.',
    solution:
      'Built a 2D endless runner in Unity 6 where a young astronaut collects floating Jawi letters. Level 1 teaches letter recognition, Level 2 plays a letter sound and asks the player to pick the matching letter, and Level 3 does the same for syllables and words. All 114 letter/word entries with bundled spoken audio are data-driven from ScriptableObject configs, validated by an editor checker, and shipped on Android and the web.',
    highlights: [
      'Three levels with different learning mechanics — letter collection, listen-and-choose letters, and syllable/word building — covering 114 entries with bundled spoken Malay audio.',
      'One config-driven quiz engine (manager + spawner + collectible item) replaced ~1,500 lines of duplicated per-level code; wrong answers re-ask or replay depending on level design.',
      'Mobile performance work: object pooling for obstacles and choices, per-frame frustum caching, and compressed mono speech audio keep the playable WebGL build at ~22 MB.',
      '17 EditMode unit tests covering pooling, quiz selection, scoring, per-level high-score persistence and the content validator.',
    ],
    disclosureNote:
      'This repository serves only the generated WebGL demo build. The full Unity source project is published separately as Azrinfreeman/spacerun.',
    aiDirectedNote:
      'Claude Code was used via Unity MCP to audit, refactor and test the Unity project (pooling, quiz consolidation, Input System migration), with all changes personally reviewed and played.',
  },
  'mathracing-demo': {
    repoName: 'mathracing-demo',
    id: 'mathracing-demo',
    title: 'MathRacing',
    tagline:
      'Offline-first KSSR maths racing game for 2-5 pupils on one touchscreen — picture-count questions, seeded fairness, and teacher evidence that never leaves the device.',
    category: 'games',
    liveUrl: 'https://azrinfreeman.github.io/mathracing-demo/',
    liveLabel: 'Play Web Demo',
    embedType: 'web',
    mobileOk: true,
    stack: ['TypeScript', 'Phaser 4', 'Vite PWA', 'IndexedDB', 'Capacitor Android', 'Playwright'],
    problem:
      'Year 1-2 maths fluency practice in Malaysian classrooms usually means worksheets, or apps that need internet, accounts and a device per child — yet schools often share one touchscreen and may be offline.',
    solution:
      'MathRacing is an offline-first PWA (also packaged as an Android APK). Pupils race side-by-side on one touch screen, each answering picture-count questions aligned to KSSR Year 1-2 on their own panel, while cars cruise fairly with exact tie-breaks and gentle hints appear privately. Teachers get per-skill evidence stored only on the device, exportable as CSV.',
    highlights: [
      'One shared touchscreen for 2-5 pupils, with per-pupil multi-touch ownership so simultaneous answers can never cross panels.',
      'Every question is a picture to count with one whole-number answer — enforced by a curriculum validator (picture == answer) over all generated items, money handled in integer sen.',
      'Deterministic seeded races with tick-exact cruise movement and tie-breaks; a crash-proof render loop means a drawing error can never freeze the game mid-lesson.',
      'Privacy by design: runs fully offline after first load, no accounts or network calls in play, and pupil names are never persisted — evidence stays in the browser and exports as CSV.',
    ],
    disclosureNote:
      'This repository serves only the compiled demo build. The full MathRacing source stays in a private repository; progress and evidence are saved only in your browser on your own device.',
    aiDirectedNote:
      'Built by directing AI coding agents (a two-agent Claude/Codex workflow), then personally reviewed and verified with automated unit tests and full-browser Playwright races — including against the live demo itself.',
  },
  'jawi-jump-demo': {
    repoName: 'jawi-jump-demo',
    id: 'jawi-jump-demo',
    title: 'Jawi Jump — Modul 2',
    tagline:
      'A 3D runner in Unity where children hear a Jawi word and tap the right card to clear the obstacle.',
    category: 'edtech',
    liveUrl: 'https://azrinfreeman.github.io/jawi-jump-demo/',
    liveLabel: 'Play Web Demo',
    embedType: 'unity',
    mobileOk: false,
    stack: ['Unity 6', 'C#', 'URP', 'Cinemachine', 'TextMeshPro', 'WebGL', 'Android (IL2CPP)'],
    problem:
      'Malaysian children learning Jawi (the Arabic-script Malay alphabet) needed a playful way to recognise words by ear and sight — at home or in class, without accounts or adverts.',
    solution:
      'Designed and built (solo) a 3D runner in Unity: a spoken Jawi word plays while the character runs, and the player taps the card showing the matching word. Correct answers clear the obstacle and earn stars; wrong answers cost a heart. Four levels ramp up in difficulty, the last one timed, with local player profiles, a local leaderboard, stars, badges and unlockable characters. Built for Android, and ported to a fully offline WebGL demo for the browser.',
    highlights: [
      'Listen-and-choose gameplay: a spoken Jawi word plays and the player taps the matching word card to jump the obstacle.',
      'Four levels with increasing difficulty (the final level is timed), plus stars, badges and unlockable characters.',
      'Local player profiles with switching and deletion, and a leaderboard computed on-device — the demo build makes no network calls.',
      'Portrait and landscape layouts with tablet support, and bundled spoken audio prompts throughout.',
    ],
    disclosureNote:
      'This repository serves only the generated WebGL demo build. The full Unity source project stays in a private repository. Progress is saved in your browser on your own device.',
    aiDirectedNote:
      'The offline WebGL demo was prepared with AI assistance (Claude Code via Unity MCP) — debranding, local-only scores and ranking, the WebGL build and the cover image.',
  },
  'gbm-voice-demo': {
    repoName: 'gbm-voice-demo',
    id: 'gbm-voice-demo',
    title: 'GBM Suara — Malay Speaking Practice',
    tagline:
      'A shipped Unity speaking game for Hanana Academy — now with a hardened, offline Android demo you can install and play.',
    category: 'edtech',
    posterUrl: '/media/posters/gbm-suara-poster.webp',
    gallery: [
      {
        src: '/media/posters/gbm-suara-poster.webp',
        caption:
          'Three-lane runner: swipe to switch lanes, collect coins and dodge obstacles on the way to the finish platform.',
      },
      {
        src: '/media/posters/gbm-suara-home.webp',
        caption: 'Home screen with player profiles, levels, store and leaderboard shortcuts.',
      },
      {
        src: '/media/posters/gbm-suara-profile.webp',
        caption: 'First-launch player name entry — profiles stay on the device in the demo build.',
      },
      {
        src: '/media/posters/gbm-suara-finish.webp',
        caption: 'Reaching the finish platform (NEXT LEVEL gates) opens the speaking question.',
      },
    ],
    liveUrl:
      'https://github.com/Azrinfreeman/gbm-voice-demo/releases/latest/download/GBMSuaraDemo.apk',
    liveLabel: 'Download Android APK',
    mobileOk: false,
    stack: ['Unity 6', 'C#', 'Android (IL2CPP)', 'Android Speech Recognizer'],
    problem:
      'GBM Suara is a shipped Unity game for Hanana Academy that teaches Malay syllables: children race a three-lane runner to the finish platform, then say the target syllable aloud for the recogniser to check. The studio needed a portfolio demo anyone could play instantly in a browser — but the inherited codebase carried hidden breakage: the live recogniser could freeze the game outright, player profiles corrupted each other, and every build phoned home to a production server carrying live AdMob IDs.',
    solution:
      'Started with a full audit of the recogniser, scoring and save systems, then rebuilt the demo for the web: browser Malay speech recognition (ms-MY) bridged into Unity via a .jslib, the same best-match scoring, server features compiled out, and a fixed 20:9 layout. Live-mic testing exposed the real blocker — Chrome’s ms-MY model returns empty or garbled results for isolated 100–200 ms syllables like “bu”, stranding players. Rather than ship a broken web build, the demo pivoted to a hardened Android APK: identical voice detection to production, server and ads stripped, permissions minimised, and cleanliness verified inside the binary. The web demo is paused; the APK below is the playable one.',
    highlights: [
      'Diagnosed a total freeze in the shipped recogniser: four busy-wait loops keyed to Time.deltaTime spun forever whenever the pause menu set timeScale to 0. Removed in the live Android recogniser and its offline copy alike.',
      'Fixed wrong-answer feedback to show the closest accepted spelling (best-match scoring) instead of the last variant compared — production thresholds unchanged (0.67 on level 1, 0.87 on levels 2–3).',
      'Repaired player profiles end-to-end: per-player/per-level question saves with one-time migration stopped cross-level crashes (question 70 of level 3 loading into level 1), delete now removes the right keys, and slots work past player 9.',
      'Proved the WebGL dead end with real-mic tests — longer words recognised reliably while isolated syllables came back empty or as “Restriction” — then shipped the Android demo APK (72 MB, side-by-side .demo app ID) with zero server endpoints or ad IDs in the binary, verified by string inspection.',
      'Privacy by construction for a public demo: score upload, ranking fetch, Dreamlo leaderboard and online delete compiled out, camera/media permissions removed at manifest merge, and progress stored only on the child’s device.',
    ],
    disclosureNote:
      'Public demo APK only; the full Unity source stays in a private repository. Speech audio is processed by your phone speech service (usually Google) — please avoid real names or personal information while playing. The earlier WebGL demo is paused because browser speech recognition often missed short Malay syllables.',
    aiDirectedNote:
      'Claude Code was used via Unity MCP to audit the project, fix the voice and profile bugs and build the demo APK; all changes were reviewed and approved by the developer.',
  },
  'genius-wordrace-demo': {
    repoName: 'genius-wordrace-demo',
    id: 'genius-wordrace-demo',
    title: 'Genius Word Race',
    tagline:
      'English board-race game for Years 1-3: spin, move your car, and answer 134 Easy-English questions with recorded British-English voice prompts.',
    category: 'games',
    liveUrl: 'https://azrinfreeman.github.io/genius-wordrace-demo/',
    liveLabel: 'Play Web Demo',
    embedType: 'web',
    mobileOk: false,
    stack: ['Vanilla JavaScript', 'Vite', 'GSAP', 'Capacitor 6', 'Web Audio', 'Edge TTS voice clips', 'IndexedDB'],
    problem:
      'Young Malaysian learners needed a joyful, teacher-friendly English practice format for smartboards and tablets — speaking-first questions at an easy reading level, with no accounts or personal data.',
    solution:
      'Built a 1-4 player pass-and-play board race over a 30-tile track: spin a colour wheel, move your own car tile-by-tile (drag, tap, or teacher auto-hop), then answer Year 1-3 questions across choice, word-building, sequencing and sorting mechanics with hints, retries and streak bonuses — bundled British-English voice audio throughout, all progress kept on-device.',
    highlights: [
      '134 questions in 3 KPM-aligned Year 1-3 packs; difficulty adapts by board position, no repeats within 15 questions.',
      'Four answer mechanics (choice, build, sequence, sort) with tap-order alternatives to drag for accessibility.',
      'Recorded en-GB voice prompts with word-by-word highlighting; the same build ships as an offline Android smartboard app.',
      'Crash-safe racing (mid-race save/resume), hardened with unit tests and a headless browser e2e.',
    ],
    disclosureNote:
      'Full source stays in a private repository; this repo serves only the generated demo build. Question content is a teacher-review draft, not official KPM material. Demo progress stays in your browser.',
    aiDirectedNote:
      'Developed with AI coding assistance (Claude); game logic, the bug-hardening passes and the headless e2e suite were personally reviewed and tested.',
  },
  mathfuneducation: {
    repoName: 'MathFunEducation',
    id: 'mathfun-education',
    title: 'FunMath',
    tagline:
      'Educational mathematics app combining interactive quizzes, minigames, and Vuforia image-target AR activities.',
    category: 'edtech',
    durationBadge: 'Video Demo',
    posterUrl: '/media/posters/mathfun.webp',
    videoUrl: '/media/videos/mathfun-demo.mp4',
    liveUrl: 'https://azrinfreeman.github.io/MathFunEducation/',
    liveLabel: 'Play Web Demo',
    embedType: 'unity',
    mobileOk: false,
    stack: ['Unity', 'C#', 'Vuforia AR', 'Inno Setup'],
    problem:
      'Static math worksheets kept losing young learners halfway through, so I wanted lessons that respond to touch and reward progress.',
    solution:
      'Built a Unity mathematics app blending structured lessons, timed minigames, and camera-based Vuforia image-target augmented reality modules.',
    highlights: [
      'Blends traditional 2D quizzes with Vuforia AR markers for classroom demonstrations.',
      'Packaged with release assets and Windows installer support.',
    ],
  },
  'monitor-remote': {
    repoName: 'Monitor-Remote',
    id: 'monitor-remote',
    title: 'Monitor Remote',
    tagline:
      'Control a Windows screen, mouse, keyboard, and PC audio from any phone browser over local Wi-Fi.',
    category: 'tools',
    posterUrl: '/media/posters/monitor-remote.webp',
    stack: ['C#', '.NET', 'ASP.NET Core', 'Windows Forms', 'WebSockets', 'JavaScript'],
    problem:
      'I wanted to control my PC from across the room with the phone already in my hand, without installing a dedicated remote client.',
    solution:
      'Built a Windows tray host running an embedded ASP.NET Core + WebSocket server so any phone browser can pair via a six-digit code and view/control the chosen monitor.',
    highlights: [
      'Granular permissions for screen viewing, touch cursor/keyboard input, and PC audio volume.',
      'Session revocation and automated API, frontend, and launcher checks.',
      'Shipped release binary on GitHub.',
    ],
    aiDirectedNote:
      'Built by directing AI coding agents, then personally reviewed and verified with automated API and frontend checks.',
  },
  hujan: {
    repoName: 'Hujan',
    id: 'hujan',
    title: 'Hujan',
    tagline:
      'Node.js/TypeScript Discord bot with OpenAI chat, ambient voice streaming, local Whisper summaries & Electron tray UI.',
    category: 'tools',
    visualVariant: 'hujan',
    stack: ['Node.js', 'TypeScript', 'discord.js', 'OpenAI API', 'Whisper', 'Electron', 'SQLite'],
    problem:
      'Community servers wanted an AI companion that handles voice ambience and meeting summaries locally without leaking keys or recording without consent.',
    solution:
      'Packaged a discord.js + OpenAI bot inside an Electron Windows tray app with Windows DPAPI-protected credentials, an isolated AI worker process, and an owner-only local dashboard.',
    highlights: [
      'Streams ambient rain/sleep audio into voice channels and generates consent-gated local Whisper summaries.',
      'Bundles its own Node runtime and stores state in SQLite.',
      'Published Windows release on GitHub.',
    ],
    aiDirectedNote:
      'Built by directing AI coding agents, then personally reviewed and tested across Windows runtime packaging.',
  },
  betternotes: {
    repoName: 'BetterNotes',
    id: 'betternotes',
    title: 'BetterNotes',
    tagline:
      'Colorful Flutter sticky notes for Windows, web, and mobile with multi-window support and Supabase RLS sync.',
    category: 'mobile',
    visualVariant: 'betternotes',
    posterUrl: '/media/posters/betternotes-icon.webp',
    stack: ['Flutter', 'Dart', 'Supabase', 'PostgreSQL RLS', 'Unit & Widget Tests'],
    problem:
      'I kept losing notes when switching between my PC and phone, and I refused to pay a subscription just to keep them.',
    solution:
      'Developed an offline-first Flutter notes app with rich-text formatting, separate movable note windows on Windows, local backup/export, and optional Supabase PostgreSQL row-level security sync.',
    highlights: [
      'Includes Flutter unit and widget tests plus technical documentation.',
      'Published Windows release alongside a dedicated web docs page.',
    ],
    liveUrl: 'https://azrinfreeman.github.io/BetterNotes/',
    liveLabel: 'Project Page',
  },
  appointly: {
    repoName: 'Appointly',
    id: 'appointly',
    title: 'Appointly',
    tagline:
      'Flutter appointment manager with recurring schedules, client records, local reminders, and JSON backup.',
    category: 'mobile',
    visualVariant: 'appointly',
    stack: ['Flutter', 'Dart', 'Local Reminders', 'JSON Backup'],
    problem:
      'I kept seeing tutors and small clinics pay monthly SaaS fees for scheduling that a simple offline app could handle.',
    solution:
      'Built a fast Flutter booking manager supporting recurring appointments, per-client views, local notifications, and portable JSON export/import.',
    highlights: [
      'Offline-first data layer with local reminders and JSON export/import for portable backups.',
      'Built to test Flutter scheduling patterns, local notifications, and predictable state updates.',
      'Works fully offline and can be extended with REST API sync.',
    ],
  },
  'graduation-flower-card': {
    repoName: 'graduation-flower-card',
    id: 'graduation-flower-card',
    title: 'Graduation Flower Card',
    tagline:
      'Customizable interactive graduation web experience with playful quiz, typewriter letter, audio controls & 8 procedural 3D/2D/SVG flower bouquets.',
    category: 'tools',
    stack: ['JavaScript', 'HTML5 / CSS3', '3D / SVG Animation', 'Web Audio'],
    problem:
      'I wanted to send a graduation card that felt personal, not another static template running ads on a rented platform.',
    solution:
      'Built a zero-dependency interactive web application in vanilla HTML, CSS, and JavaScript featuring a playful two-question quiz, confetti reveal, typewriter message, CC0 sound effects, and 8 switchable procedural 3D/2D/SVG flower bouquets.',
    highlights: [
      'Eight code-drawn 3D, 2D, and SVG flower bouquets with zero external image dependencies.',
      'Eight CC0 sound-effect clips and optional background music with fade-in and volume controls.',
      'Responsive layout verified from 320px mobile screens to wide desktop viewports.',
    ],
    aiDirectedNote:
      'Built by directing AI coding agents, then personally reviewed and verified across mobile and desktop viewports.',
    liveUrl: 'https://azrinfreeman.github.io/graduation-flower-card/',
    embedType: 'web',
    mobileOk: true,
    liveLabel: 'Live Web Demo',
  },
  'counting-critter-carnival': {
    repoName: 'Counting-Critter-Carnival',
    aiDirectedNote:
      'Built by directing AI coding agents, then personally reviewed and verified with automated unit and browser tests.',
  },
  'monster-rush': {
    repoName: 'monster-rush',
    aiDirectedNote:
      'Built by directing AI coding agents, then personally reviewed and verified with automated unit and browser tests.',
  },
};

// Non-GitHub client and live website projects kept safe across GitHub sync runs.
export const MANUAL_PROJECTS: ManualProject[] = [
  {
    repoKey: 'brainey-my',
    repoName: 'brainey-my',
    id: 'brainey-my',
    title: 'Brainey — Madu Kelulut Store',
    tagline:
      'WordPress and WooCommerce e-commerce site for Malaysian Madu Kelulut (stingless bee honey), built with Elementor, custom theme styling, and cPanel hosting.',
    category: 'wordpress',
    durationBadge: '3 Shots',
    posterUrl: '/media/posters/brainey-poster.webp',
    gallery: [
      {
        src: '/media/posters/brainey-poster.webp',
        caption: 'Homepage hero banner featuring Brainey branding, navigation, and WooCommerce store links.',
      },
      {
        src: '/media/posters/brainey-shop.webp',
        caption: 'WooCommerce storefront displaying Madu Kelulut 150g, 270g, and 680g product listings.',
      },
      {
        src: '/media/posters/brainey-product.webp',
        caption: 'Product ordering view with RM pricing, quantity controls, and Add to Cart.',
      },
    ],
    liveUrl: 'https://brainey.my/',
    liveLabel: 'Visit website',
    stack: ['WordPress', 'Elementor', 'WooCommerce', 'PHP', 'Theme Customization', 'cPanel'],
    problem:
      'Brainey needed an online storefront to showcase its dehydrated Madu Kelulut (stingless bee honey) products, share its brand story, and let customers order directly from the website.',
    solution:
      'Built the full WordPress website using Elementor with custom theme styling and WooCommerce store configuration for direct online ordering, deployed on cPanel hosting with one year of ongoing maintenance.',
    highlights: [
      'Full Elementor page build and theme customization aligned to Brainey branding and product line.',
      'WooCommerce catalog and cart setup for Madu Kelulut 150g, 270g, and 680g variants with direct online ordering.',
      'Deployed and managed on cPanel hosting with updates, backups, and site maintenance for one year.',
    ],
    disclosureNote: 'Client e-commerce website; source and hosting credentials remain private.',
  },
  {
    repoKey: 'e-lab-prime',
    repoName: 'E-Lab-Prime',
    id: 'e-lab-prime',
    title: 'E-Lab Prime',
    tagline:
      'Form 1 3D virtual science laboratory in Unity 6 with 8 guided experiments, bilingual Malay/English narration, practical report export, and PHP/MySQL progress sync.',
    category: 'edtech',
    durationBadge: '5 Shots',
    liveUrl: 'https://azrinfreeman.github.io/e-lab-prime-demo/',
    liveLabel: 'Play Web Demo',
    embedType: 'unity',
    mobileOk: false,
    posterUrl: '/media/posters/e-lab-prime-poster.webp',
    gallery: [
      {
        src: '/media/posters/e-lab-prime-poster.webp',
        caption: 'Experiment 2 (Water Electrolysis): 3D beaker, electrodes, wiring, ammeter, and live gas data display.',
      },
      {
        src: '/media/posters/e-lab-prime-pendulum.webp',
        caption: 'Experiment 1 (Pendulum Motion): interactive string-length slider, protractor, stopwatch, and voice guide.',
      },
      {
        src: '/media/posters/e-lab-prime-refraction.webp',
        caption: 'Experiment 8 (Light Refraction): top-down ray box, glass block, protractor, and 3D experiment notebook.',
      },
      {
        src: '/media/posters/e-lab-prime-report.webp',
        caption: 'Science Practical Report compiling all eight experiments with recorded tables, plotted graphs, and export.',
      },
      {
        src: '/media/posters/e-lab-prime-staff.webp',
        caption: 'In-Unity Canvas Administrator & Teacher workspace for managing classes, teachers, students, and audit logs.',
      },
    ],
    stack: ['Unity 6', 'C#', 'URP', 'PHP 8', 'MySQL', 'TextMeshPro', 'uGUI'],
    problem:
      'Form 1 science pupils needed a hands-on virtual lab where they can manipulate 3D apparatus, record measurements, review graphs, and complete practical reports in both Bahasa Melayu and English.',
    solution:
      'Built an 8-experiment 3D science laboratory in Unity 6 (URP) featuring interactive apparatus, step-by-step guides with offline Malay and English voice narration, plotted practical reports with PDF/image export, and a PHP 8/MySQL backend for server-validated student progress and rewards. Added an in-Unity Canvas workspace for teachers and administrators to manage classes, enrollment codes, and student records.',
    highlights: [
      'Eight interactive 3D experiments covering pendulum motion, water electrolysis, heating water, evaporation, dissolving rate, air composition, light reflection, and light refraction.',
      'Bilingual Bahasa Melayu and English UI across scenes, paired with bundled offline voice narration cues and replay/mute controls.',
      'Unified Friendly Science visual and accessibility theme across 19 canonical scenes, preserving accurate scientific apparatus colours, graphs, and measurements.',
      'PHP 8 REST API and MySQL backend with server-side quiz grading, XP/credit receipt tracking, and an offline-queued Unity sync client.',
      'Native Unity Canvas Teacher and Administrator workspace with class codes, student progress inspection, and audit logs.',
    ],
    disclosureNote:
      'Built in Unity 6 with a dedicated PHP/MySQL backend; the full updated source code remains private while the public WebGL demo serves only the compiled offline guest build (server sign-in and staff sync disabled; progress stays in your browser). Student account sync is deployed on a private API host; the in-Unity Teacher/Admin server package is implemented and verified locally pending remote deployment.',
    aiDirectedNote:
      'Claude Code, OpenAI Codex, and Unity MCP were used to unify the Friendly Science UI theme, bilingual narration wiring, report export, and backend/staff QA suites, with all scenes and changes reviewed and verified by the developer.',
  },
];
