// Loads a TypeScript module from src/ in Node, with the project's `@/` alias.
import { fileURLToPath } from 'node:url';
import { createServer } from 'vite';

export async function load(path) {
  const root = fileURLToPath(new URL('..', import.meta.url));
  const server = await createServer({ root, configFile: false, appType: 'custom', logLevel: 'error', server: { middlewareMode: true, hmr: false, ws: false }, optimizeDeps: { noDiscovery: true }, resolve: { alias: { '@': `${root}src` } } });
  try {
    return await server.ssrLoadModule(path);
  } finally {
    await server.close();
  }
}
