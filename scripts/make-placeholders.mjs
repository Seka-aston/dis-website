// Generates neutral placeholder photos, favicons and the Open Graph image.
// Run with `npm run placeholders`. Placeholder photos are only written if missing,
// so real photos dropped into src/assets/images/ are never overwritten.
import sharp from 'sharp';
import { existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('..', import.meta.url));
const img = (f) => `${root}src/assets/images/${f}`;

// name, width, height, background, text colour, label (matches the design's placeholder colours)
const placeholders = [
  ['hero-team.jpg', 900, 1200, '#1C4A86', '#C9D6EA', 'Team at work'],
  ['hero-training.jpg', 800, 800, '#14A3A0', '#06203F', 'Training session'],
  ['hero-entrepreneur.jpg', 800, 800, '#2D5B9A', '#DDE7F5', 'Entrepreneur'],
  ['service-credentialing.jpg', 1200, 900, '#1C4A86', '#C9D6EA', 'Professional at work'],
  ['who-we-serve.jpg', 1040, 1300, '#D6E6EE', '#4A5E7E', 'Maine entrepreneurs'],
  ['about-office.jpg', 1100, 1100, '#1C4A86', '#C9D6EA', 'Office at 21 Saco Street'],
  ['headshot-munyaneza.jpg', 1280, 800, '#D6E6EE', '#4A5E7E', 'Headshot'],
  ['headshot-kabagambe.jpg', 1280, 800, '#D6E6EE', '#4A5E7E', 'Headshot'],
];

for (const [file, w, h, bg, fg, label] of placeholders) {
  if (existsSync(img(file))) continue;
  const fs = Math.round(Math.min(w, h) / 22);
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}">
    <rect width="100%" height="100%" fill="${bg}"/>
    <text x="50%" y="50%" fill="${fg}" font-family="Helvetica, Arial, sans-serif" font-size="${fs}"
      text-anchor="middle" dominant-baseline="middle">${label}</text></svg>`;
  await sharp(Buffer.from(svg)).jpeg({ quality: 80 }).toFile(img(file));
  console.log('placeholder', file);
}

// Favicons from the logo mark (white background kept: the mark has no transparency yet).
const mark = `${root}src/assets/brand/dis-logo-mark.png`;
const square = (size, pad) =>
  sharp(mark)
    .resize(size - pad * 2, size - pad * 2, { fit: 'contain', background: '#FFFFFF' })
    .extend({ top: pad, bottom: pad, left: pad, right: pad, background: '#FFFFFF' });
await square(32, 1).png().toFile(`${root}public/favicon-32.png`);
await square(180, 14).png().toFile(`${root}public/apple-touch-icon.png`);
await square(512, 40).png().toFile(`${root}public/icon-512.png`);

// Open Graph image, 1200x630, in the hero style.
const logo = await sharp(`${root}src/assets/brand/dis-logo-full.png`).resize({ height: 150 }).toBuffer();
const logoMeta = await sharp(logo).metadata();
const og = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630">
  <defs><pattern id="d" width="26" height="26" patternUnits="userSpaceOnUse">
    <circle cx="13" cy="13" r="1.4" fill="rgba(95,224,215,0.18)"/></pattern></defs>
  <rect width="1200" height="630" fill="#0A2A5E"/><rect width="1200" height="630" fill="url(#d)"/>
  <rect x="64" y="64" width="${logoMeta.width + 48}" height="198" rx="28" fill="#FFFFFF"/>
  <text x="64" y="388" fill="#FFFFFF" font-family="Helvetica, Arial, sans-serif" font-weight="700" font-size="62">Ideas. People. Opportunities.</text>
  <text x="64" y="462" fill="#5FE0D7" font-family="Helvetica, Arial, sans-serif" font-weight="700" font-size="62">A brighter tomorrow.</text>
  <text x="64" y="548" fill="#C9D6EA" font-family="Helvetica, Arial, sans-serif" font-size="28">D.I.S. One Stop Center · 21 Saco Street, Westbrook, Maine</text></svg>`;
await sharp(Buffer.from(og))
  .composite([{ input: logo, left: 88, top: 88 }])
  .jpeg({ quality: 86 })
  .toFile(`${root}public/og-image.jpg`);
console.log('favicons + og-image written');
