/** Landmark names match the Blender export. Offsets are in glTF world axes. */
export interface KampungStop {
  id: string;
  label: string;
  /** Node-name fragments; the largest matching node wins. */
  match: string[];
  /** Camera offset direction from the target (not normalized). */
  dir: [number, number, number];
  /** Camera distance from the target, in metres. */
  dist: number;
  /** Move the aim point away from the middle of the landmark. */
  aim?: [number, number, number];
}

export const KAMPUNG_STOPS: KampungStop[] = [
  { id: 'home', label: 'Home', match: ['RumahSaya'], dir: [-0.63, 0.30, 0.91], dist: 28, aim: [0.75, 0.2, 2.2] },
  { id: 'projects', label: 'Projects & Games', match: ['RumahSaya'], dir: [0.95, 0.2, -0.36], dist: 12, aim: [1.1, -0.65, -0.8] },
  { id: 'backend', label: 'Backend Lab', match: ['PintuGerbangKampung'], dir: [0.99, 0.39, -0.27], dist: 27, aim: [8, -0.3, -5.8] },
  { id: 'experience', label: 'Experience & Stack', match: ['Signpost_Padang'], dir: [0.52, 0.17, 0.84], dist: 5.2, aim: [-0.1, 0.55, 0] },
  { id: 'about', label: 'About & Contact', match: ['Clothesline_RumahSaya', 'JalanPelita_01'], dir: [0.05, 0.22, 1], dist: 10, aim: [0.35, 0.35, 0.9] },
];
