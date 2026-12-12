// npm run verify:images
//
// Checks every photo the site uses against the official source:
//  • each official URL answers 200 and is still the expected size,
//  • (optional) the official hospitality page still uses the photos recorded
//    as on-page, in the recorded files,
//  • any locally stored original is byte-for-byte identical to the official file,
//  • no image in the source code comes from anywhere but nambiarbuilders.com
//    or the project's own /images and /brand folders.
import { readFile, readdir } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import sharp from 'sharp';

const root = new URL('../', import.meta.url);
const cfg = JSON.parse(await readFile(new URL('scripts/image-sources.json', root), 'utf8'));
const manifest = JSON.parse(await readFile(new URL('src/data/image-manifest.json', root), 'utf8').catch(() => '{}'));
let problems = 0;

console.log('Official photo URLs\n');
for (const [key, spec] of Object.entries(cfg.photos)) {
  const url = cfg.base + spec.file;
  try {
    const res = await fetch(url, { signal: AbortSignal.timeout(30_000) });
    const buf = Buffer.from(await res.arrayBuffer());
    const { width, height } = res.ok ? await sharp(buf).metadata() : {};
    const sizeOk = width === spec.w && height === spec.h;
    const local = manifest[key];
    const hashOk = !local?.sha256 || local.sha256 === createHash('sha256').update(buf).digest('hex');
    const ok = res.ok && sizeOk && hashOk;
    if (!ok) problems++;
    console.log(`${ok ? 'OK  ' : 'FAIL'} ${key.padEnd(18)} ${res.status} ${width}x${height}${hashOk ? '' : '  local copy differs from official file'}  ${spec.file}`);
  } catch (e) {
    problems++;
    console.log(`FAIL ${key.padEnd(18)} ${e.message}  ${spec.file}`);
  }
}

console.log('\nOfficial hospitality page');
try {
  const html = await (await fetch('https://nambiarbuilders.com/hospitality/', { signal: AbortSignal.timeout(30_000) })).text();
  for (const [key, spec] of Object.entries(cfg.photos)) {
    if (!spec.onHospitalityPage) continue;
    const found = html.includes(spec.file);
    if (!found) problems++;
    console.log(`${found ? 'OK  ' : 'GONE'} ${key.padEnd(18)} ${spec.officialSection}`);
  }
} catch (e) {
  console.log(`Could not load the page (${e.message}).`);
}

console.log('\nImage sources in the code');
const bad = [];
async function scan(dir) {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const p = new URL(entry.name + (entry.isDirectory() ? '/' : ''), dir);
    if (entry.isDirectory()) await scan(p);
    else if (/\.(jsx?|css|html|json)$/.test(entry.name)) {
      const text = await readFile(p, 'utf8');
      for (const m of text.matchAll(/https?:\/\/[^\s"'`)]+\.(?:jpe?g|png|webp|gif|avif)/gi)) {
        if (!m[0].startsWith('https://nambiarbuilders.com/wp-content/uploads/')) bad.push(`${entry.name}: ${m[0]}`);
      }
      if (/unsplash|pexels|pixabay|shutterstock|istock/i.test(text)) bad.push(`${entry.name}: mentions a stock photo site`);
    }
  }
}
await scan(new URL('src/', root));
{
  const text = await readFile(new URL('index.html', root), 'utf8');
  for (const m of text.matchAll(/https?:\/\/[^\s"'`)]+\.(?:jpe?g|png|webp|gif|avif)/gi)) {
    if (!m[0].startsWith('https://nambiarbuilders.com/wp-content/uploads/')) bad.push(`index.html: ${m[0]}`);
  }
}
if (bad.length) { problems += bad.length; bad.forEach((b) => console.log('FAIL ' + b)); } else console.log('OK   only official nambiarbuilders.com photos and local copies of them');

console.log(problems ? `\n${problems} problem(s) found.` : '\nAll photos verified.');
process.exit(problems ? 1 : 0);
