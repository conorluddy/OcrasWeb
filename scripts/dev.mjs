import chokidar from 'chokidar';
import { spawn } from 'node:child_process';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { build } from './build.mjs';

const ROOT = resolve(fileURLToPath(import.meta.url), '../..');

let rebuilding = false;
let pending = false;

async function rebuild() {
  if (rebuilding) { pending = true; return; }
  rebuilding = true;
  try {
    await build();
  } catch (err) {
    console.error('✗ build failed:', err.message);
  } finally {
    rebuilding = false;
    if (pending) { pending = false; rebuild(); }
  }
}

await rebuild();

chokidar.watch(resolve(ROOT, 'src'), { ignoreInitial: true, ignored: /\/\.[^/]+$/ })
  .on('all', (event, path) => {
    console.log(`→ ${event} ${path.replace(ROOT + '/', '')}`);
    rebuild();
  });

const server = spawn('npx', ['serve', 'dist', '-l', '3000'], {
  cwd: ROOT,
  stdio: 'inherit',
});
process.on('SIGINT', () => { server.kill('SIGINT'); process.exit(0); });
