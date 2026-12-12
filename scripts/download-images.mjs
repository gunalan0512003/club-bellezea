// One-step image pipeline:  npm run images
//
// 1. Downloads every official photo listed in scripts/image-sources.json from
//    nambiarbuilders.com into scripts/raw/ (skips files already downloaded).
// 2. Copies each original file, byte-for-byte and unchanged, to
//    public/images/original/ — this is the full-quality source the site uses
//    for large screens.
// 3. Writes smaller responsive WebP copies (480 / 800 / 1280 px, never
//    upscaled) of the SAME photograph to public/images/ for phones and tablets,
//    plus a tiny blurred placeholder.
// 4. Writes src/data/image-manifest.json, which the site reads automatically.
//    Any photo not in the manifest is shown straight from nambiarbuilders.com.
//
// Nothing here ever substitutes a different photograph: if a download fails,
// the site keeps loading that exact photo from its official URL.
import { readFile, writeFile, mkdir, access, copyFile } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import sharp from 'sharp';

const root = new URL('../', import.meta.url);
const cfg = JSON.parse(await readFile(new URL('scripts/image-sources.json', root), 'utf8'));
const WIDTHS = [480, 800, 1280];
const QUALITY = 86;

const RAW = new URL('scripts/raw/', root);
const OUT = new URL('public/images/', root);
const ORIG = new URL('public/images/original/', root);
await mkdir(RAW, { recursive: true });
await mkdir(ORIG, { recursive: true });

const exists = (u) => access(u).then(() => true, () => false);

// 30 s timeout and one retry, so a slow or unreachable server can never hang a build.
async function download(url, tries = 2) {
  for (let attempt = 1; ; attempt++) {
    try {
      const res = await fetch(url, { signal: AbortSignal.timeout(30_000), headers: { 'User-Agent': 'club-bellezea-site-build' } });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      return Buffer.from(await res.arrayBuffer());
    } catch (err) {
      if (attempt >= tries) throw err;
      await new Promise((r) => setTimeout(r, 1500));
    }
  }
}

// --if-missing: do nothing when optimised images are already in the project
// (used by the Vercel build so committed images are never re-downloaded).
if (process.argv.includes('--if-missing')) {
  const current = JSON.parse(await readFile(new URL('src/data/image-manifest.json', root), 'utf8').catch(() => '{}'));
  if (Object.keys(current).length >= Object.keys(cfg.photos).length) {
    console.log('Optimised images already present — skipping download.');
    process.exit(0);
  }
}

const manifest = {};
const missing = [];
for (const [key, spec] of Object.entries(cfg.photos)) {
  const ext = spec.file.split('.').pop().toLowerCase();
  const raw = new URL(`${key}.orig`, RAW);
  if (!(await exists(raw))) {
    try {
      await writeFile(raw, await download(cfg.base + spec.file));
    } catch (err) {
      missing.push(spec.file);
      console.error(`MISSING ${spec.file} (${err.message}) — the site will keep loading it from nambiarbuilders.com.`);
      continue;
    }
  }

  const bytes = await readFile(raw);
  let img = sharp(bytes).rotate();
  let { width: W, height: H } = await img.metadata();
  if (spec.w && (W !== spec.w || H !== spec.h)) {
    console.warn(`WARNING ${key}: downloaded ${W}x${H}, expected ${spec.w}x${spec.h}. Check the official page.`);
  }

  // Original, untouched (skipped for photos that need a crop — the crop is made from it below).
  let original = null;
  if (!spec.crop) {
    original = `/images/original/${key}.${ext}`;
    await copyFile(raw, new URL(`${key}.${ext}`, ORIG));
  }

  if (spec.crop) {
    const [l, t, r, b] = spec.crop;
    const region = { left: Math.round(l * W), top: Math.round(t * H), width: Math.round((r - l) * W), height: Math.round((b - t) * H) };
    img = img.extract(region);
    W = region.width; H = region.height;
  }
  const buf = await img.toBuffer();
  // Smaller WebP sizes only; the largest size is the untouched original (or the full-size crop).
  const widths = WIDTHS.filter((w) => w < W);
  if (!original) widths.push(W);

  for (const w of widths) {
    await sharp(buf).resize({ width: w }).webp({ quality: QUALITY, effort: 6 }).toFile(new URL(`${key}-${w}.webp`, OUT).pathname);
  }
  const tiny = await sharp(buf).resize({ width: 24 }).webp({ quality: 40 }).toBuffer();
  manifest[key] = {
    width: W,
    height: H,
    widths,
    original,
    sha256: createHash('sha256').update(bytes).digest('hex'),
    lqip: `data:image/webp;base64,${tiny.toString('base64')}`,
    ...(spec.note ? { note: spec.note } : {}),
  };
  console.log(`${key}: ${W}x${H} -> ${widths.join(', ') || '—'}${original ? ' + original' : ''}`);
}

await writeFile(new URL('src/data/image-manifest.json', root), JSON.stringify(manifest, null, 1) + '\n');
console.log(`\nDone: ${Object.keys(manifest).length} of ${Object.keys(cfg.photos).length} official photos stored locally.`);
if (missing.length) console.log(`Not downloaded (still shown from nambiarbuilders.com):\n  ${missing.join('\n  ')}`);
