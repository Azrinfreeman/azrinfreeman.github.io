import { execFileSync } from 'node:child_process';
import { copyFileSync, existsSync, mkdtempSync, readFileSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const CARD_WIDTH = 1200;
const CARD_HEIGHT = 630;
const MAX_PNG_BYTES = 250_000;

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const PUBLIC_MEDIA = join(ROOT, 'public', 'media');

function requireFile(path, label) {
  if (!existsSync(path)) {
    throw new Error(`Missing required ${label}: ${path}`);
  }
  return path;
}

function toDataUri(path, mimeType) {
  const bytes = readFileSync(requireFile(path, mimeType));
  return `data:${mimeType};base64,${bytes.toString('base64')}`;
}

function findBrowserBinary() {
  const envPath = process.env.CHROME_PATH;
  if (envPath) {
    if (!existsSync(envPath)) {
      throw new Error(`CHROME_PATH does not exist: ${envPath}`);
    }
    return envPath;
  }

  const candidates = [
    'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
    'C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe',
    'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
    '/usr/bin/google-chrome',
    '/usr/bin/chromium',
    '/usr/bin/chromium-browser',
    '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
    '/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge',
  ];

  for (const candidate of candidates) {
    if (existsSync(candidate)) {
      return candidate;
    }
  }

  const lookupCommand = process.platform === 'win32' ? 'where' : 'which';
  for (const name of ['msedge', 'google-chrome', 'chromium', 'chromium-browser']) {
    try {
      const resolved = execFileSync(lookupCommand, [name], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] })
        .split(/\r?\n/)[0]
        ?.trim();
      if (resolved && existsSync(resolved)) {
        return resolved;
      }
    } catch {
      // Try next binary name.
    }
  }

  throw new Error('Could not locate Microsoft Edge or Chromium. Set CHROME_PATH to a Chromium-based browser executable.');
}

function findPythonBinary() {
  for (const cmd of ['python', 'python3']) {
    try {
      execFileSync(cmd, ['-c', 'import PIL'], { stdio: 'ignore' });
      return cmd;
    } catch {
      // Try next python command.
    }
  }
  throw new Error('Could not find Python with Pillow installed (`import PIL`).');
}

function buildFontFaces() {
  const sansLatin = toDataUri(
    join(ROOT, 'node_modules/@fontsource-variable/ibm-plex-sans/files/ibm-plex-sans-latin-wght-normal.woff2'),
    'font/woff2',
  );
  const mono400 = toDataUri(
    join(ROOT, 'node_modules/@fontsource/ibm-plex-mono/files/ibm-plex-mono-latin-400-normal.woff2'),
    'font/woff2',
  );
  const mono500 = toDataUri(
    join(ROOT, 'node_modules/@fontsource/ibm-plex-mono/files/ibm-plex-mono-latin-500-normal.woff2'),
    'font/woff2',
  );

  return `
    @font-face {
      font-family: 'IBM Plex Sans Variable';
      font-style: normal;
      font-display: block;
      font-weight: 100 700;
      src: url('${sansLatin}') format('woff2-variations');
    }
    @font-face {
      font-family: 'IBM Plex Mono';
      font-style: normal;
      font-display: block;
      font-weight: 400;
      src: url('${mono400}') format('woff2');
    }
    @font-face {
      font-family: 'IBM Plex Mono';
      font-style: normal;
      font-display: block;
      font-weight: 500;
      src: url('${mono500}') format('woff2');
    }
  `;
}

function renderHorizonSvg() {
  return `
    <svg class="sky-svg" viewBox="0 0 1200 630" preserveAspectRatio="none" aria-hidden="true">
      <g fill="#f4db9d">
        <path d="M560 72a24 24 0 1 0 20 35a26 26 0 0 1-20-35Z" />
        <circle cx="508" cy="80" r="2.2" />
        <circle cx="622" cy="64" r="1.8" />
        <circle cx="644" cy="94" r="2.4" />
        <circle cx="468" cy="112" r="1.6" />
      </g>
      <g transform="translate(612 134) rotate(-8) scale(1.35)">
        <path d="M0 -11 C5 -6 10 -2 12 2 C8 5 3 5 0 11 C-3 5 -8 5 -12 2 C-10 -2 -5 -6 0 -11 Z M-8 11 C-3 14 3 14 8 11" fill="#ecc27b" opacity="0.9" />
      </g>
    </svg>
    <svg class="yard-svg" viewBox="0 0 1440 228" preserveAspectRatio="none" aria-hidden="true">
      <defs>
        <g id="palm">
          <path d="M0 0Q-7-68 24-134Q0-69 12 0Z" />
          <path d="M23-129Q-14-164-44-114L-21-126L-20-133L-18-128L-6-130L-4-134L-3-129ZM23-132Q-10-134-20-84L-5-103L-4-110L-2-107L13-121ZM22-130Q29-174 74-155L56-153L51-156L52-152L39-146ZM22-130Q47-152 82-116L57-127L52-133L53-128L38-131ZM21-132Q50-131 53-88L40-107L40-113L37-110ZM21-130Q-7-148 1-171L11-158L11-152L15-154Z" />
        </g>
        <g id="home">
          <path d="M14 50H148V91H14ZM20 90H25V111H20ZM76 90H81V112H76ZM140 90H145V108H140Z" />
          <path d="M-5 56L42 7L39 0L50 7H138L174 56L153 53H11Z" />
          <path fill="#3b5847" d="M9 52L45 15L80 52ZM21 97H140V99H21Z" />
          <path d="M35 42L45 29L55 42Z" />
          <path fill="#ffd594" d="M28 64H41V83H28ZM48 64H61V83H48ZM99 64H110V81H99ZM121 64H132V81H121Z" />
          <path d="M26 70H64V72H26ZM96 70H134V72H96Z" />
          <path fill="none" stroke="#10221c" stroke-width="3" d="M2 116L20 89M15 116L33 89M9 105H23M13 99H27" />
        </g>
      </defs>
      <path fill="#2b4138" d="M0 105L97 135L169 102L208 111L249 96L355 133L412 121L445 103L464 107L516 82L571 98L590 95L731 154L838 142L920 162L1031 138L1076 143L1196 116L1223 123L1313 94L1440 140V228H0Z" />
      <path fill="#3b5847" d="M0 148L130 128L214 147L268 130L360 156L424 142L498 117L536 121L680 158L739 155L835 172L1001 154L1097 164L1200 140L1260 148L1350 123L1440 114V228H0Z" />
      <path fill="#354e42" d="M0 175H1440V228H0Z" />
      <path stroke="#b89b67" stroke-width="2" d="M641 180H719M663 186H696M627 192H681M685 192H711M645 197H725M691 204H740M665 209H693M634 216H707" />
      <g fill="#10221c">
        <use href="#palm" transform="translate(64 196) scale(-.82 .82)" />
        <use href="#home" transform="translate(106 105) scale(.78)" />
        <use href="#palm" transform="translate(260 190) scale(.48)" />
        <use href="#home" transform="translate(550 138) scale(.38)" />
        <use href="#palm" transform="translate(1372 190) scale(.58)" />
        <use href="#palm" transform="translate(1358 191) scale(-.36 .36)" />
        <path d="M0 171Q65 193 119 188Q158 183 203 196L321 201L201 206L246 211L131 213L170 218L341 228H0ZM470 181L578 172L721 180L850 176L1076 184L1260 171L1440 184V228H720L862 216L1144 211L911 203L994 196L695 194L769 188Z" />
      </g>
      <g fill="#ffd594" opacity="0.85">
        <circle cx="330" cy="166" r="2.8" />
        <circle cx="485" cy="158" r="2.4" />
        <circle cx="772" cy="168" r="2.6" />
        <circle cx="1115" cy="162" r="2.5" />
      </g>
    </svg>
  `;
}

function renderCardDocument(card, assets) {
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="UTF-8" />
<style>
  ${assets.fontFaces}
  * {
    box-sizing: border-box;
    margin: 0;
    padding: 0;
  }
  html, body {
    width: ${CARD_WIDTH}px;
    height: ${CARD_HEIGHT}px;
    overflow: hidden;
    background: #212c25;
  }
  .og-canvas {
    position: relative;
    width: ${CARD_WIDTH}px;
    height: ${CARD_HEIGHT}px;
    overflow: hidden;
    background: #212c25;
    color: #f1eedb;
    font-family: 'IBM Plex Sans Variable', 'IBM Plex Sans', system-ui, sans-serif;
  }
  .sky-svg {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    pointer-events: none;
    z-index: 1;
  }
  .yard-svg {
    position: absolute;
    left: 0;
    right: 0;
    bottom: 0;
    width: 100%;
    height: 226px;
    pointer-events: none;
    z-index: 1;
  }
  .layout {
    position: relative;
    z-index: 2;
    height: 100%;
    display: grid;
    grid-template-columns: 1.07fr 0.93fr;
    gap: 34px;
    padding: 38px 44px 70px;
    align-items: start;
  }
  .left {
    display: flex;
    flex-direction: column;
    gap: 15px;
  }
  .id-row {
    display: flex;
    align-items: center;
    gap: 18px;
  }
  .avatar-ring {
    width: 84px;
    height: 84px;
    border-radius: 50%;
    padding: 3px;
    background: linear-gradient(135deg, #ecc27b, #536357);
    flex-shrink: 0;
    box-shadow: 0 8px 20px rgba(0, 0, 0, 0.35);
  }
  .avatar-ring img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    object-position: 50% 18%;
    border-radius: 50%;
    display: block;
    filter: contrast(1.04) saturate(0.95);
  }
  .id-text {
    display: flex;
    flex-direction: column;
    gap: 2px;
  }
  .name {
    font-size: 27px;
    font-weight: 700;
    color: #f1eedb;
    letter-spacing: -0.015em;
    line-height: 1.15;
  }
  .place {
    font-size: 19px;
    color: #becbbb;
  }
  h1 {
    font-size: 56px;
    font-weight: 700;
    line-height: 1.03;
    letter-spacing: -0.025em;
    color: #f1eedb;
    margin-top: 4px;
  }
  h1 em {
    font-family: Georgia, 'Times New Roman', serif;
    font-style: italic;
    font-weight: 400;
    color: #ecc27b;
    padding-inline: 2px;
  }
  h1 span {
    color: #ecc27b;
  }
  .pitch {
    font-size: 22px;
    line-height: 1.38;
    color: #d6dfd3;
    max-width: 32ch;
  }
  .cta-row {
    display: flex;
    align-items: center;
    gap: 20px;
    margin-top: 6px;
  }
  .cta-btn {
    display: inline-flex;
    align-items: center;
    gap: 11px;
    background: #ecc27b;
    color: #212c25;
    font-size: 21px;
    font-weight: 700;
    padding: 13px 23px;
    border-radius: 6px;
    white-space: nowrap;
    box-shadow: 0 8px 24px rgba(0, 0, 0, 0.28);
  }
  .domain {
    font-family: 'IBM Plex Mono', ui-monospace, monospace;
    font-size: 18px;
    font-weight: 500;
    color: #becbbb;
  }
  .stage-wrap {
    position: relative;
    display: flex;
    align-items: flex-start;
    justify-content: flex-end;
    padding-top: 20px;
  }
  .stage-card {
    width: 100%;
    max-width: 492px;
    background: #18221c;
    border: 1.5px solid #536357;
    border-radius: 10px;
    overflow: hidden;
    box-shadow: 0 24px 54px rgba(0, 0, 0, 0.45);
  }
  .stage-tabs {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 12px 17px 10px;
    background: #141d18;
    border-bottom: 1px solid #304136;
    font-size: 18px;
    color: #9cb09e;
  }
  .tabs-left {
    display: flex;
    gap: 19px;
  }
  .tab-active {
    color: #f1eedb;
    font-weight: 650;
    border-bottom: 3px solid #ecc27b;
    padding-bottom: 3px;
  }
  .live-pill {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    font-size: 17px;
    color: #ecc27b;
    font-weight: 600;
  }
  .live-dot {
    width: 10px;
    height: 10px;
    border-radius: 50%;
    background: #ecc27b;
  }
  .stage-media {
    position: relative;
    height: 266px;
    overflow: hidden;
    background: #0f1612;
  }
  .stage-media img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    object-position: 50% 42%;
    display: block;
  }
  .stage-play-badge {
    position: absolute;
    left: 17px;
    bottom: 17px;
    display: inline-flex;
    align-items: center;
    gap: 8px;
    background: rgba(24, 34, 28, 0.92);
    border: 1.5px solid rgba(236, 194, 123, 0.72);
    color: #f1eedb;
    font-size: 18px;
    font-weight: 650;
    padding: 7px 15px;
    border-radius: 6px;
  }
  .stage-foot {
    padding: 12px 17px;
    display: flex;
    justify-content: space-between;
    align-items: center;
    font-size: 18px;
    color: #becbbb;
  }
  .stage-foot strong {
    color: #f1eedb;
    font-weight: 600;
  }
  .scope-body {
    padding: 16px 17px;
    background: #141c17;
    display: flex;
    flex-direction: column;
    gap: 10px;
    height: 266px;
    justify-content: space-between;
  }
  .scope-row {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    padding: 12px 14px;
    border-radius: 7px;
    background: #1c2720;
    border: 1px solid #304136;
  }
  .scope-row.is-selected {
    border-color: rgba(236, 194, 123, 0.72);
    background: #223027;
  }
  .scope-title {
    font-size: 17px;
    font-weight: 600;
    color: #f1eedb;
  }
  .scope-sub {
    font-size: 13.5px;
    color: #9cb09e;
    margin-top: 2px;
  }
  .scope-rate {
    font-family: 'IBM Plex Mono', ui-monospace, monospace;
    font-variant-numeric: tabular-nums;
    font-size: 16px;
    font-weight: 500;
    color: #ecc27b;
    white-space: nowrap;
  }
</style>
</head>
<body>
  <div class="og-canvas">
    ${renderHorizonSvg()}
    <div class="layout">
      <div class="left">
        <div class="id-row">
          <div class="avatar-ring">
            <img src="${assets.avatarUri}" alt="Azrin Amran" />
          </div>
          <div class="id-text">
            <div class="name">Azrin Amran</div>
            <div class="place">Kota Bharu, Malaysia</div>
          </div>
        </div>
        <h1>${card.headlineHtml}</h1>
        <p class="pitch">${card.pitch}</p>
        <div class="cta-row">
          <span class="cta-btn">${card.ctaLabel}</span>
          <span class="domain">${card.domain}</span>
        </div>
      </div>
      <div class="stage-wrap">
        ${card.rightPanelHtml}
      </div>
    </div>
  </div>
</body>
</html>`;
}

function optimizePng(pythonBin, rawPngPath, outputPath) {
  const script = `
import pathlib, sys
from PIL import Image

raw_path = pathlib.Path(sys.argv[1])
out_path = pathlib.Path(sys.argv[2])
target_w = int(sys.argv[3])
target_h = int(sys.argv[4])
max_bytes = int(sys.argv[5])

with Image.open(raw_path) as im:
    rgb = im.convert('RGB').resize((target_w, target_h), Image.Resampling.LANCZOS)

rgb.save(out_path, format='PNG', optimize=True)
if out_path.stat().st_size > max_bytes:
    for colors in (256, 192, 128):
        quantized = rgb.quantize(colors=colors, method=Image.Quantize.MAXCOVERAGE, dither=Image.Dither.FLOYDSTEINBERG)
        quantized.save(out_path, format='PNG', optimize=True)
        if out_path.stat().st_size <= max_bytes:
            break

with Image.open(out_path) as check:
    if check.size != (target_w, target_h):
        raise SystemExit(f"Unexpected output dimensions: {check.size}")

final_size = out_path.stat().st_size
if final_size > max_bytes:
    raise SystemExit(f"PNG exceeded size budget ({final_size} > {max_bytes} B): {out_path}")

print(final_size)
`;
  return execFileSync(
    pythonBin,
    ['-c', script, rawPngPath, outputPath, String(CARD_WIDTH), String(CARD_HEIGHT), String(MAX_PNG_BYTES)],
    { encoding: 'utf8' },
  ).trim();
}

function playTriangle(size, fill = 'currentColor') {
  return `<svg width="${size}" height="${size}" viewBox="0 0 12 12" fill="none" aria-hidden="true"><path d="M2.5 1.75L10.25 6L2.5 10.25V1.75Z" fill="${fill}" /></svg>`;
}

function main() {
  const browserBin = findBrowserBinary();
  const pythonBin = findPythonBinary();
  const avatarUri = toDataUri(join(PUBLIC_MEDIA, 'azrin.webp'), 'image/webp');
  const gameShotUri = toDataUri(join(PUBLIC_MEDIA, 'posters', 'genius-upkk-world.webp'), 'image/webp');
  const assets = {
    fontFaces: buildFontFaces(),
    avatarUri,
    gameShotUri,
  };

  const cards = [
    {
      id: 'home',
      versionedFile: 'og-card-v2.png',
      legacyFile: 'og-card.png',
      headlineHtml: 'Game <em>&amp;</em> software developer<span>.</span>',
      pitch: 'Play Unity learning games, inspect Flutter apps &amp; replay Laravel webhooks right in the browser.',
      ctaLabel: `${playTriangle(18)}<span>Play live demos</span>`,
      domain: 'azrinfreeman.github.io',
      rightPanelHtml: `
        <div class="stage-card">
          <div class="stage-tabs">
            <div class="tabs-left">
              <span class="tab-active">Games</span>
              <span>Apps</span>
              <span>Backend</span>
            </div>
            <span class="live-pill"><span class="live-dot"></span>Live demo</span>
          </div>
          <div class="stage-media">
            <img src="${gameShotUri}" alt="Genius UPKK Adventure" />
            <span class="stage-play-badge">${playTriangle(14, '#ecc27b')}<span>Play here</span></span>
          </div>
          <div class="stage-foot">
            <strong>Genius UPKK Adventure</strong>
            <span>Unity web build</span>
          </div>
        </div>
      `,
    },
    {
      id: 'hire',
      versionedFile: 'og-card-hire-v2.png',
      legacyFile: 'og-card-hire.png',
      headlineHtml: 'Freelance apps <em>&amp;</em> Unity builds<span>.</span>',
      pitch: 'Compare services, estimate a Flutter app or Unity EdTech prototype, and prepare a brief.',
      ctaLabel: `${playTriangle(18)}<span>Scope your project</span>`,
      domain: 'azrinfreeman.github.io/hire',
      rightPanelHtml: `
        <div class="stage-card">
          <div class="stage-tabs">
            <div class="tabs-left">
              <span class="tab-active">Clients</span>
              <span>Researchers</span>
            </div>
            <span class="live-pill"><span class="live-dot"></span>Scope estimator</span>
          </div>
          <div class="scope-body">
            <div class="scope-row is-selected">
              <div>
                <div class="scope-title">Flutter Apps &amp; Store Fixes</div>
                <div class="scope-sub">Android, iOS, TestFlight &amp; signing</div>
              </div>
              <span class="scope-rate">From RM 250</span>
            </div>
            <div class="scope-row">
              <div>
                <div class="scope-title">Laravel APIs &amp; Stripe</div>
                <div class="scope-sub">REST endpoints, webhooks &amp; MySQL</div>
              </div>
              <span class="scope-rate">From RM 350</span>
            </div>
            <div class="scope-row">
              <div>
                <div class="scope-title">Unity EdTech &amp; AI Prototypes</div>
                <div class="scope-sub">2D/3D/AR scenes &amp; HTML5 builds</div>
              </div>
              <span class="scope-rate">From RM 1,500</span>
            </div>
          </div>
          <div class="stage-foot">
            <strong>Interactive brief ready</strong>
            <span>RM / USD toggle</span>
          </div>
        </div>
      `,
    },
  ];

  const scratchDir = mkdtempSync(join(tmpdir(), 'og-cards-'));
  try {
    const stagedOutputs = [];
    for (const card of cards) {
      const htmlPath = join(scratchDir, `${card.id}.html`);
      const rawPngPath = join(scratchDir, `${card.id}-raw.png`);
      const stagedPngPath = join(scratchDir, `${card.id}-opt.png`);
      const profileDir = join(scratchDir, `profile-${card.id}`);

      writeFileSync(htmlPath, renderCardDocument(card, assets), 'utf8');

      execFileSync(
        browserBin,
        [
          '--headless',
          '--disable-gpu',
          '--no-sandbox',
          '--hide-scrollbars',
          `--user-data-dir=${profileDir}`,
          '--force-device-scale-factor=2',
          `--window-size=${CARD_WIDTH},${CARD_HEIGHT}`,
          '--virtual-time-budget=2000',
          `--screenshot=${rawPngPath}`,
          pathToFileURL(htmlPath).href,
        ],
        { stdio: ['ignore', 'ignore', 'pipe'] },
      );

      if (!existsSync(rawPngPath)) {
        throw new Error(`Browser failed to write screenshot for ${card.id}: ${rawPngPath}`);
      }

      const finalBytes = optimizePng(pythonBin, rawPngPath, stagedPngPath);
      stagedOutputs.push({
        card,
        stagedPngPath,
        finalBytes,
      });
    }

    for (const { card, stagedPngPath, finalBytes } of stagedOutputs) {
      const versionedPath = join(PUBLIC_MEDIA, card.versionedFile);
      const legacyPath = join(PUBLIC_MEDIA, card.legacyFile);
      copyFileSync(stagedPngPath, versionedPath);
      copyFileSync(stagedPngPath, legacyPath);
      const legacyBytes = statSync(legacyPath).size;
      console.log(`${card.versionedFile} (${finalBytes} B) -> synced ${card.legacyFile} (${legacyBytes} B)`);
    }
  } finally {
    rmSync(scratchDir, { recursive: true, force: true });
  }
}

main();
