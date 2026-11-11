// Copies the playable game into www/ for the Android (Capacitor) app.
// Developer-only files (src/dev, level designer) never enter the app bundle.
import { cp, mkdir, rm, writeFile } from 'node:fs/promises';

const root = new URL('../', import.meta.url);
const out = new URL('www/', root);

await rm(out, { recursive: true, force: true });
await mkdir(out, { recursive: true });
await cp(new URL('index.html', root), new URL('index.html', out));
await cp(new URL('assets/', root), new URL('assets/', out), { recursive: true, filter: source => !/\.(md|txt)$/i.test(source) });
await cp(new URL('src/', root), new URL('src/', out), {
  recursive: true,
  filter: source => !source.replaceAll('\\', '/').includes('/src/dev'),
});
// Capacitor runtime (self-contained ESM) for src/platform/android.js.
await mkdir(new URL('vendor/', out), { recursive: true });
await cp(new URL('node_modules/@capacitor/core/dist/index.js', root), new URL('vendor/capacitor-core.js', out));
// Release builds always run in player mode; there is no server-side dev flag in the app.
await writeFile(new URL('runtime-config.js', out), 'export const development = false;\n');
console.log('www/ hazır (geliştirici araçları hariç).');
