import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { PROJECTS } from '../src/data/portfolio';
import { CASE_STUDIES } from '../src/data/overrides';

const origin = 'https://azrinfreeman.github.io';

function escapeHtml(value: string) {
  return value.replaceAll('&', '&amp;').replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;').replaceAll('"', '&quot;');
}

// Preserve the built entry scripts, styles and theme bootstrap on every deep link.
function replaceSection(html: string, start: string, end: string, content: string) {
  const first = html.indexOf(start);
  const last = html.indexOf(end, first + start.length);
  if (first < 0 || last < 0) {
    throw new Error(`Cannot find project page markers ${start} and ${end} in index.html`);
  }
  return html.slice(0, first) + content + html.slice(last);
}

export function writeProjectPages(output: string) {
  const home = readFileSync(join(output, 'index.html'), 'utf8');
  const homeTitle = home.split('<title>')[1].split('</title>')[0];
  const pages = new Set<string>();
  for (const project of PROJECTS) {
    // Synced repository names and summaries are external input.
    const id = project.id;
    if (!/^[a-z0-9_-]+$/.test(id) || pages.has(id)) {
      throw new Error(`Invalid or duplicate project ID: ${id}`);
    }
    pages.add(id);
    const url = `${origin}/work/${id}/`;
    const title = escapeHtml(project.title);
    const study = CASE_STUDIES.find((item) => item.id === id);
    const description = escapeHtml(study?.summary ?? project.tagline);
    let image = '/media/og-card-v2.png';
    const poster = project.posterUrl;
    if (poster?.startsWith('/media/') && !poster.includes('..') && existsSync(join(output, poster))) {
      image = poster;
    }
    const imageUrl = escapeHtml(origin + image);
    const imageAlt = escapeHtml(`${project.title}: ${study?.summary ?? project.tagline}`);
    const imageDimensions = image === '/media/og-card-v2.png'
      ? `\n    <meta property="og:image:width" content="1200" />\n    <meta property="og:image:height" content="630" />`
      : '';
    const metadata = `<link rel="canonical" href="${url}" />
    <title>${title} | Azrin Amran</title>
    <meta name="portfolio-title" content="${homeTitle}" />
    <meta name="description" content="${description}" />
    <meta property="og:type" content="article" />
    <meta property="og:site_name" content="Azrin Amran" />
    <meta property="og:url" content="${url}" />
    <meta property="og:title" content="${title} | Azrin Amran" />
    <meta property="og:description" content="${description}" />
    <meta property="og:image" content="${imageUrl}" />${imageDimensions}
    <meta property="og:image:alt" content="${imageAlt}" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${title} | Azrin Amran" />
    <meta name="twitter:description" content="${description}" />
    <meta name="twitter:image" content="${imageUrl}" />
    `;
    let html = replaceSection(home, '<link rel="canonical"', '<link rel="icon"', metadata);
    html = replaceSection(html, '<script type="application/ld+json">', '<meta name="theme-color"', '');
    html = replaceSection(html, '<noscript>', '</noscript>', `<noscript><main>
      <h1>${title}</h1><p>${description}</p>
      <a href="/#projects">More projects by Azrin Amran</a>
    </main>`);
    const directory = join(output, 'work', id);
    mkdirSync(directory, { recursive: true });
    writeFileSync(join(directory, 'index.html'), html);
  }

  const sitemap = join(output, 'sitemap.xml');
  const urls = Array.from(pages, (id) => `  <url><loc>${origin}/work/${id}/</loc></url>`);
  const xml = readFileSync(sitemap, 'utf8');
  writeFileSync(sitemap, xml.replace('</urlset>', urls.join('\n') + '\n</urlset>'));
}
