// The candidate uses the final URLs. Local design previews keep the explicit view.
export const candidate = import.meta.env.MODE === 'candidate';
export const portfolioHome = candidate ? '/' : '/?view=playable';
export const hireHome = candidate ? '/hire/' : '/hire/?view=playable';

export function projectPath(id: string) {
  const key = encodeURIComponent(id);
  if (candidate) {
    return `/work/${key}/`;
  }
  return `/?view=playable&project=${key}#projects`;
}

export function readProjectId() {
  if (candidate && window.location.pathname.startsWith('/work/')) {
    return window.location.pathname.split('/')[2];
  }
  return new URLSearchParams(window.location.search).get('project');
}

// Keep filters when navigating locally. Copy project link uses the clean path.
export function studyLocation(id: string) {
  const url = new URL(window.location.href);
  if (candidate) {
    url.pathname = projectPath(id);
    url.searchParams.delete('project');
  } else {
    url.searchParams.set('project', id);
  }
  url.hash = 'projects';
  return url;
}

export function formatChapterTime(seconds: number) {
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins}:${String(secs).padStart(2, '0')}`;
}
