// Smaller copies of the heavier homepage images, saved next to the original as `name-640w.webp`.
// If you replace one of these images, regenerate its copies or remove it from this list.
const copies: Record<string, { full: number; widths: number[] }> = {
  '/media/posters/brainey-poster.webp': { full: 1280, widths: [640, 1024] },
  '/media/posters/e-lab-prime-poster.webp': { full: 1280, widths: [640, 1024] },
  '/media/posters/microfun-poster.webp': { full: 1280, widths: [640, 1024] },
  '/media/posters/evergreen.webp': { full: 1056, widths: [640] },
  '/media/posters/genius-upkk-world.webp': { full: 699, widths: [240] },
};

export function srcSetFor(src: string | undefined) {
  const entry = src ? copies[src] : undefined;
  if (!src || !entry) {
    return undefined;
  }
  const smaller = entry.widths.map((width) => `${src.replace(/\.webp$/, `-${width}w.webp`)} ${width}w`);
  return [...smaller, `${src} ${entry.full}w`].join(', ');
}
