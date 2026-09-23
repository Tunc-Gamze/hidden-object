import http from 'node:http';
import { readFile } from 'node:fs/promises';
import { resolve, extname, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../', import.meta.url));
const port = Number(process.env.PORT || 5173);
const development = process.argv.includes('--dev') && process.env.NODE_ENV !== 'production';
const types = { '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript', '.svg': 'image/svg+xml', '.json': 'application/json' };
const server = http.createServer(async (req, res) => {
  try {
    const pathname = decodeURIComponent(new URL(req.url, 'http://localhost').pathname);
    if (pathname === '/runtime-config.js') {
      res.writeHead(200, { 'Content-Type': 'text/javascript', 'Cache-Control': 'no-store' });
      res.end(`export const development = ${development};`);
      return;
    }
    if (!development && pathname.replaceAll('\\', '/').toLowerCase().startsWith('/src/dev/')) {
      res.writeHead(404).end('Not found');
      return;
    }
    const path = resolve(root, '.' + (pathname === '/' ? '/index.html' : pathname));
    const relative = path.slice(root.length).replaceAll('\\', '/');
    if (!development && relative.toLowerCase().replace(/^\//, '').startsWith('src/dev/')) {
      res.writeHead(404).end('Not found');
      return;
    }
    if (!path.startsWith(root.endsWith(sep) ? root : root + sep) || relative.split('/').some(part => part.startsWith('.')) || !['/index.html', 'index.html'].includes(relative) && !relative.match(/^\/?(src|assets)\//)) {
      res.writeHead(403).end('Forbidden');
      return;
    }
    const data = await readFile(path);
    res.writeHead(200, { 'Content-Type': `${types[extname(path)] || 'application/octet-stream'}; charset=utf-8`, 'Cache-Control': 'no-store' });
    res.end(data);
  } catch {
    res.writeHead(404).end('Not found');
  }
});
server.on('error', error => {
  console.error(error.code === 'EADDRINUSE' ? `${port} portu kullanımda. Diğer sunucuyu kapatın veya PORT değişkenini ayarlayın.` : error.message);
  process.exitCode = 1;
});
server.listen(port, '0.0.0.0', () => console.log(`Saklı Köşe hazır: http://localhost:${port}`));
