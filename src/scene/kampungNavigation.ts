export const KAMPUNG_SECTIONS = [
  { id: 'projects', label: 'Projects & Games', description: 'Games, applications, and playable demos' },
  { id: 'backend', label: 'Backend Lab', description: 'API and payment demos' },
  { id: 'experience', label: 'Experience & Stack', description: 'Work, education, and tools' },
  { id: 'about', label: 'About & Contact', description: 'Background and ways to get in touch' },
] as const;

export type KampungSection = typeof KAMPUNG_SECTIONS[number]['id'];

export const SECTION_HASHES: Record<KampungSection, string> = {
  projects: '#projects', backend: '#playground', experience: '#experience', about: '#about',
};

export const KAMPUNG_LANDMARKS = [
  { id: 'projects', node: 'Congkak_RumahSaya', label: 'Congkak', action: 'Open Projects & Games' },
  { id: 'backend', node: 'Pangkin_RumahSaya', label: 'Pangkin', action: 'Open Backend Lab' },
  { id: 'experience', node: 'Signpost_Padang', label: 'Signpost', action: 'Open Experience & Stack' },
  { id: 'about', node: 'Letterbox_RumahSaya', label: 'Letterbox', action: 'Open About & Contact' },
  { id: 'resume', node: 'Plaque_RumahSaya', label: 'Résumé (PDF)', action: 'Open résumé PDF' },
] as const;

export type LandmarkId = typeof KAMPUNG_LANDMARKS[number]['id'];
export type LandmarkPosition = { id: LandmarkId; x: number; y: number };
