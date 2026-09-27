// Original SVG illustrations. Re-run after editing art; no build dependency.
import { writeFile } from 'node:fs/promises';

const themes = [
  { id: 'kitchen', wall: '#e5d7bc', wood: '#af8358', trim: '#e8cfa3', accent: '#8a9c83', depth: '#c7bc9f', type: 'tile', clutter: 1 },
  { id: 'greenhouse', wall: '#bfcdbb', wood: '#83937a', trim: '#d1d7af', accent: '#60825e', depth: '#9eaf9a', type: 'glass', clutter: 2 },
  { id: 'atelier', wall: '#dacabd', wood: '#aa8071', trim: '#edd3b0', accent: '#8d9d9e', depth: '#beafa0', type: 'plaster', clutter: 3 },
  { id: 'attic', wall: '#bcab94', wood: '#806a53', trim: '#c6a67b', accent: '#898571', depth: '#a3927e', type: 'beams', clutter: 4 },
  { id: 'archive', wall: '#b5beb0', wood: '#697d70', trim: '#c2bb91', accent: '#99795e', depth: '#889b8c', type: 'cabinet', clutter: 5 },
];

function decoration(x, y, type, t) {
  const wrap = art => `<g transform="translate(${x} ${y})">${art}</g>`;
  if (type % 5 === 0) return wrap(`<path d="M-27-43H27L20 0H-20Z" fill="${t.accent}" stroke="${t.wood}" stroke-width="2"/><path d="M0-43V-91M0-58Q-48-75-27-97Q2-92 0-58M0-72Q33-111 41-88Q27-60 0-72" fill="#6a845d" stroke="#576f51" stroke-width="3"/>`);
  if (type % 5 === 1) return wrap(`<path d="M-37-10H36V0H-37Z" fill="${t.accent}"/><path d="M-30-23H31V-11H-30Z" fill="${t.trim}"/><path d="M-39-34H23V-24H-39Z" fill="${t.wood}"/><path d="M-25-18H25M-32-5H30" stroke="#ece0bc" stroke-width="3"/>`);
  if (type % 5 === 2) return wrap(`<rect x="-24" y="-62" width="48" height="62" rx="8" fill="${t.trim}" stroke="${t.wood}" stroke-width="2"/><path d="M-27-65H27V-55H-27Z" fill="${t.wood}"/><path d="M-12-37H12V-17H-12Z" fill="#ece2c7"/><path d="M-7-31H7M-7-24H7" stroke="${t.accent}" stroke-width="2"/>`);
  if (type % 5 === 3) return wrap(`<path d="M-38-52H38V0H-38Z" fill="${t.accent}" stroke="${t.wood}" stroke-width="3"/><path d="M-38-40H38M-5-52V0" stroke="${t.trim}" stroke-width="3"/><path d="M-12-28H12V-15H-12Z" fill="${t.trim}"/><circle cy="-21" r="2" fill="${t.wood}"/>`);
  return wrap(`<path d="M-29 0V-86H29V0Z" fill="${t.wood}"/><path d="M-22-79H22V-8H-22Z" fill="#e7ddc2"/><path d="M-12-23 0-61 13-23Z" fill="${t.accent}"/><circle cy="-53" r="9" fill="${t.trim}"/>`);
}

for (const t of themes) {
  let art = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="960" viewBox="0 0 1200 960"><defs><linearGradient id="wall" x2="0" y2="1"><stop stop-color="${t.wall}"/><stop offset="1" stop-color="${t.depth}"/></linearGradient><pattern id="grain" width="80" height="80" patternUnits="userSpaceOnUse"><path d="M0 40H80M40 0V80" fill="none" stroke="${t.trim}" stroke-width="1" opacity=".24"/></pattern><filter id="shadow"><feDropShadow dx="0" dy="6" stdDeviation="5" flood-color="#3b3027" flood-opacity=".18"/></filter></defs><rect width="1200" height="960" fill="url(#wall)"/><rect width="1200" height="960" fill="url(#grain)"/>`;
  if (t.type === 'glass') art += `<path d="M30 38Q600-80 1170 38V920H30Z" fill="#dce5c6" opacity=".28"/><path d="M35 950V35Q600-80 1165 35V950M300 10V950M600 0V950M900 10V950" fill="none" stroke="#758d79" stroke-width="13"/><path d="m60 0 380 0 500 960H710Z" fill="#f4ecc5" opacity=".14"/>`;
  if (t.type === 'tile') art += `<path d="M0 235H1200M0 465H1200M0 695H1200M230 0V960M530 0V960M830 0V960M1130 0V960" stroke="#f4e8cd" stroke-width="4" opacity=".7"/>`;
  if (t.type === 'beams') art += `<path d="M0 0 600 100 1200 0M0 0V960M1200 0V960" stroke="#695945" stroke-width="44" fill="none"/><path d="M600 0V945" stroke="#8d755b" stroke-width="20"/>`;
  if (t.type === 'cabinet') art += `<rect x="28" y="22" width="1144" height="895" rx="18" fill="#5b7064"/><rect x="46" y="39" width="1108" height="853" rx="6" fill="url(#wall)"/><path d="M300 30V899M600 30V899M900 30V899" stroke="#708476" stroke-width="14"/>`;
  if (t.type === 'plaster') art += `<path d="M75 0V960M1125 0V960" stroke="#b79982" stroke-width="20"/><path d="m90 60 200-28m640 488 160 22m-964 90 200-10" stroke="#ead9c1" stroke-width="8" opacity=".4"/>`;
  for (let row = 0; row < 4; row++) {
    const y = (0.19 + row * .24) * 960;
    art += `<g filter="url(#shadow)"><rect x="52" y="${y}" width="1096" height="19" rx="3" fill="${t.wood}"/><path d="M52 ${y}H1148" stroke="${t.trim}" stroke-width="5"/><path d="M88 ${y+19}v31m1020-31v31" stroke="${t.wood}" stroke-width="12"/></g>`;
    // Props occupy the gaps between safe target slots; never identical target art.
    for (let column = 0; column < 4; column++) {
      const x = 255 + column * 300;
      art += decoration(x, y, row + column + themes.indexOf(t), t);
      if (t.clutter >= 3) art += decoration(x - 56, y, (row + column + 1) % 3 + 1, t).replace('transform="translate', 'opacity=".86" transform="translate');
      if (t.clutter >= 5) art += `<path d="m${x-95} ${y-8}h24m-20-7h17m-15-7h22" stroke="${t.trim}" stroke-width="6"/>`;
    }
  }
  art += `<path d="M0 926H1200V960H0Z" fill="${t.wood}"/><path d="M0 936H1200" stroke="${t.trim}" stroke-width="3"/><path d="M18 0V926M1182 0V926" stroke="${t.trim}" stroke-width="12"/></svg>`;
  await writeFile(new URL(`../assets/${t.id}.svg`, import.meta.url), art);
}
console.log('Five original room illustrations generated.');
