// Generates original app-icon / splash sources (resources/) and the 512px Play icon.
// Run: node scripts/generate-brand-assets.mjs && npx capacitor-assets generate --android --assetPath resources
import sharp from 'sharp';
import { mkdir } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';

const green = '#31584b';
const greenDark = '#1f3b34';
const cream = '#f6f4ed';
const gold = '#dbb568';

const background = `<svg xmlns="http://www.w3.org/2000/svg" width="1024" height="1024" viewBox="0 0 1024 1024">
<defs><radialGradient id="g" cx=".4" cy=".35" r=".8"><stop offset="0" stop-color="${green}"/><stop offset="1" stop-color="${greenDark}"/></radialGradient></defs>
<rect width="1024" height="1024" fill="url(#g)"/>
${Array.from({ length: 22 }, (_, i) => `<circle cx="${(i * 197) % 1024}" cy="${(i * 331) % 1024}" r="${3 + i % 3}" fill="${cream}" opacity=".12"/>`).join('')}
</svg>`;

// Content stays inside the adaptive-icon safe zone (radius ≈ 300px around the centre).
const mark = `<g>
<circle cx="478" cy="478" r="150" fill="${cream}" fill-opacity=".14" stroke="${cream}" stroke-width="50"/>
<path d="M586 586 690 690" stroke="${cream}" stroke-width="62" stroke-linecap="round"/>
<path d="m478 392 24 48 53 8-38 37 9 53-48-25-48 25 9-53-38-37 53-8Z" fill="${gold}" stroke="#aa8348" stroke-width="8" stroke-linejoin="round"/>
</g>`;
const foreground = `<svg xmlns="http://www.w3.org/2000/svg" width="1024" height="1024" viewBox="0 0 1024 1024">${mark}</svg>`;
const iconOnly = background.replace('</svg>', `<g transform="translate(512 512) scale(1.45) translate(-525 -525)">${mark}</g></svg>`);
const splash = (bg, scale) => `<svg xmlns="http://www.w3.org/2000/svg" width="2732" height="2732" viewBox="0 0 2732 2732">
<rect width="2732" height="2732" fill="${bg}"/>
<g transform="translate(${1366 - 512 * scale} ${1366 - 512 * scale}) scale(${scale})">
<rect x="112" y="112" width="800" height="800" rx="200" fill="${green}"/>${mark}</g></svg>`;

const out = new URL('../resources/', import.meta.url);
await mkdir(out, { recursive: true });
const write = (svg, name, size) => sharp(Buffer.from(svg)).resize(size, size).png().toFile(fileURLToPath(new URL(name, out)));
await write(background, 'icon-background.png', 1024);
await write(foreground, 'icon-foreground.png', 1024);
await write(iconOnly, 'icon-only.png', 1024);
await write(splash(cream, .62), 'splash.png', 2732);
await write(splash('#1f2523', .62), 'splash-dark.png', 2732);

const store = new URL('../docs/store/', import.meta.url);
await mkdir(store, { recursive: true });
await sharp(Buffer.from(iconOnly)).resize(512, 512).png().toFile(fileURLToPath(new URL('icon-512.png', store)));
console.log('resources/ ve docs/store/icon-512.png üretildi.');
