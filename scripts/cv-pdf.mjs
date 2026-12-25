// Prints /cv/ in each language to public/*.pdf with a local Chrome. Run after `npm run build`.
import { execFile } from 'node:child_process';
import { createServer } from 'node:http';
import { copyFile, mkdtemp, readFile, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { extname, join, normalize } from 'node:path';
import { promisify } from 'node:util';

const run = promisify(execFile);
const CHROME = process.env.CHROME ?? 'google-chrome';
const PAGES = [
  ['/cv/', 'Faycal_Rafa_CV_2026.pdf'],
  ['/fr/cv/', 'Faycal_Rafa_CV_2026_FR.pdf'],
  ['/ar/cv/', 'Faycal_Rafa_CV_2026_AR.pdf'],
];
const TYPES = { '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript', '.svg': 'image/svg+xml', '.webp': 'image/webp', '.woff2': 'font/woff2' };

const server = createServer(async (req, res) => {
  const path = normalize(new URL(req.url, 'http://x').pathname);
  const file = join('dist', path.endsWith('/') ? `${path}index.html` : path);
  try {
    res.writeHead(200, { 'content-type': TYPES[extname(file)] ?? 'application/octet-stream' }).end(await readFile(file));
  } catch {
    res.destroy();
  }
});
await new Promise((ready) => server.listen(0, '127.0.0.1', ready));
const { port } = server.address();

try {
  await Promise.all(PAGES.map(async ([path, name]) => {
    const profile = await mkdtemp(join(tmpdir(), 'cv-'));
    await run(CHROME, ['--headless=new', '--disable-gpu', `--user-data-dir=${profile}`, '--no-pdf-header-footer', '--virtual-time-budget=4000', `--print-to-pdf=public/${name}`, `http://127.0.0.1:${port}${path}`], { timeout: 60_000 });
    await copyFile(`public/${name}`, `dist/${name}`);
    await rm(profile, { recursive: true, force: true });
    console.log(name);
  }));
} finally {
  server.close();
}
