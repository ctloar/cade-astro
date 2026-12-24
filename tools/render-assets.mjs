// Regenerates the static image assets in public/ that are derived from
// source files in this directory. No dependencies; a local Chrome is the
// only requirement.
//
//   npm run assets
//
// Produces:
//   public/og.png              1200x630  share card      <- tools/og-card.html
//   public/work/loarbudget.jpg 1620x1012  project card   <- tools/loarbudget-card.html
//   public/work/cookbooks.jpg 1620x1012  project card    <- tools/cookbooks-card.html
//   public/work/casa.jpg      1620x1012  project card    <- tools/casa-card.html
//   public/work/eyarc.jpg     1620x1012  project card    <- tools/eyarc-card.html
//   public/work/mummy.jpg     1620x1012  project card    <- tools/mummy-card.html
//   public/work/kidney.jpg    1620x1012  project card    <- tools/kidney-card.html
//   public/apple-touch-icon.png  180x180  iOS home screen <- public/favicon.svg
//   public/favicon-32.png         32x32   PNG fallback    <- public/favicon.svg
//   public/favicon.ico          16/32/48  legacy icon     <- public/favicon.svg

import { execFileSync } from 'node:child_process';
import { existsSync, readFileSync, writeFileSync, rmSync, mkdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, resolve } from 'node:path';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const pub = (f) => resolve(root, 'public', f);

const CANDIDATES = [
  process.env.CHROME_PATH,
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/Applications/Chromium.app/Contents/MacOS/Chromium',
  '/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge',
  '/usr/bin/google-chrome',
  '/usr/bin/chromium',
].filter(Boolean);

const chrome = CANDIDATES.find((p) => existsSync(p));
if (!chrome) {
  console.error(
    'No Chrome binary found. Set CHROME_PATH to one, e.g.\n' +
      '  CHROME_PATH="/path/to/chrome" npm run assets',
  );
  process.exit(1);
}

/** Screenshot a local file at an exact pixel size. */
function shoot(sourcePath, outPath, width, height) {
  execFileSync(
    chrome,
    [
      '--headless=new',
      '--disable-gpu',
      '--hide-scrollbars',
      '--force-device-scale-factor=1',
      `--window-size=${width},${height}`,
      // give webfonts time to load and paint before the capture
      '--virtual-time-budget=6000',
      `--default-background-color=00000000`,
      `--screenshot=${outPath}`,
      `file://${sourcePath}`,
    ],
    { stdio: 'ignore' },
  );
  console.log(`  ${outPath.replace(root + '/', '')}  ${width}x${height}`);
}

/**
 * Rasterise an SVG at an exact size. Chrome sizes a standalone SVG
 * document to its intrinsic dimensions rather than the viewport, so the
 * markup is wrapped in an HTML shell pinned to the target box first.
 */
function shootSvg(svgPath, outPath, size) {
  const shell = resolve(root, `public/.shell-${size}.html`);
  writeFileSync(
    shell,
    `<!doctype html><meta charset="utf-8">` +
      `<style>html,body{margin:0;padding:0;width:${size}px;height:${size}px;` +
      `overflow:hidden}svg{display:block;width:${size}px;height:${size}px}</style>` +
      readFileSync(svgPath, 'utf8'),
  );
  shoot(shell, outPath, size, size);
  rmSync(shell);
}

/**
 * Pack PNGs into an .ico. Modern browsers and Windows Vista+ read
 * PNG-compressed ICO entries, so no BMP encoding is needed.
 */
function buildIco(pngPaths, outPath) {
  const images = pngPaths.map(({ size, path }) => ({
    size,
    data: readFileSync(path),
  }));

  const header = Buffer.alloc(6);
  header.writeUInt16LE(0, 0); // reserved
  header.writeUInt16LE(1, 2); // type: 1 = icon
  header.writeUInt16LE(images.length, 4);

  const dirSize = 16 * images.length;
  let offset = header.length + dirSize;

  const entries = images.map(({ size, data }) => {
    const e = Buffer.alloc(16);
    e.writeUInt8(size >= 256 ? 0 : size, 0); // width  (0 means 256)
    e.writeUInt8(size >= 256 ? 0 : size, 1); // height
    e.writeUInt8(0, 2); // palette size
    e.writeUInt8(0, 3); // reserved
    e.writeUInt16LE(1, 4); // colour planes
    e.writeUInt16LE(32, 6); // bits per pixel
    e.writeUInt32LE(data.length, 8);
    e.writeUInt32LE(offset, 12);
    offset += data.length;
    return e;
  });

  writeFileSync(
    outPath,
    Buffer.concat([header, ...entries, ...images.map((i) => i.data)]),
  );
  console.log(
    `  ${outPath.replace(root + '/', '')}  ${images.map((i) => i.size).join('/')}`,
  );
}

/**
 * Re-encode a PNG as JPEG and drop the original. Card thumbnails are
 * photographic enough that PNG costs ~4x the bytes for no visible gain at
 * the size they render. Uses sips, which ships with macOS.
 */
function toJpeg(pngPath, jpgPath, quality) {
  if (!existsSync('/usr/bin/sips')) {
    console.error(
      `Cannot re-encode ${pngPath}: /usr/bin/sips not found (macOS only).\n` +
        'Convert it by hand, or adjust this script for your platform.',
    );
    process.exit(1);
  }
  execFileSync(
    '/usr/bin/sips',
    ['-s', 'format', 'jpeg', '-s', 'formatOptions', String(quality), pngPath, '--out', jpgPath],
    { stdio: 'ignore' },
  );
  rmSync(pngPath);
  const kb = Math.round(readFileSync(jpgPath).length / 1024);
  console.log(`  ${jpgPath.replace(root + '/', '')}  ${kb} KB (q${quality})`);
}

console.log('Rendering assets…');

// 1. Open Graph / Twitter share card
shoot(resolve(root, 'tools/og-card.html'), pub('og.png'), 1200, 630);

// 2. Project card thumbnails (16:10, rendered at 2x)
mkdirSync(pub('work'), { recursive: true });
for (const id of ['loarbudget', 'cookbooks', 'casa', 'eyarc', 'mummy', 'kidney']) {
  shoot(resolve(root, `tools/${id}-card.html`), pub(`work/${id}.png`), 1620, 1012);
  toJpeg(pub(`work/${id}.png`), pub(`work/${id}.jpg`), 80);
}

// 3. Icons, rasterised from the same favicon.svg the site serves
const svg = resolve(root, 'public/favicon.svg');
shootSvg(svg, pub('apple-touch-icon.png'), 180);
shootSvg(svg, pub('favicon-32.png'), 32);

// 4. Legacy .ico, packed from temporary renders at the classic sizes
const icoParts = [16, 32, 48].map((size) => {
  const path = pub(`.ico-${size}.png`);
  shootSvg(svg, path, size);
  return { size, path };
});
buildIco(icoParts, pub('favicon.ico'));
icoParts.forEach(({ path }) => rmSync(path));

console.log('Done.');
