import { readFile, writeFile, mkdir, rm, cp, readdir } from 'node:fs/promises';
import { readFileSync, existsSync } from 'node:fs';
import { join, resolve, basename } from 'node:path';
import { fileURLToPath } from 'node:url';
import * as esbuild from 'esbuild';

const ROOT = resolve(fileURLToPath(import.meta.url), '../..');
const SRC = join(ROOT, 'src');
const DIST = join(ROOT, 'dist');

async function walk(dir) {
  const out = [];
  if (!existsSync(dir)) return out;
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const full = join(dir, entry.name);
    if (entry.isDirectory()) out.push(...await walk(full));
    else out.push(full);
  }
  return out;
}

async function clean() {
  await rm(DIST, { recursive: true, force: true });
  await mkdir(DIST, { recursive: true });
}

async function bundleComponents() {
  const all = (await walk(join(SRC, 'components'))).filter(f => f.endsWith('.js')).sort();
  // Only auto-register files in components/oc-*/ folders; skip shared helpers (_shared).
  const files = all.filter(f => !f.includes('/_'));
  if (files.length === 0) return;
  const entry = files.map(f => `import '${f}';`).join('\n');
  const tmp = join(SRC, '.components-entry.js');
  await writeFile(tmp, entry);
  try {
    await esbuild.build({
      entryPoints: [tmp],
      bundle: true,
      format: 'iife',
      minify: true,
      outfile: join(DIST, 'components.js'),
      target: ['es2022'],
      logLevel: 'warning',
    });
  } finally {
    await rm(tmp, { force: true });
  }
}

async function bundleStyles() {
  const tokens = [join(SRC, 'tokens', 'tokens.css')];
  const styles = (await walk(join(SRC, 'styles'))).filter(f => f.endsWith('.css')).sort();
  const components = (await walk(join(SRC, 'components'))).filter(f => f.endsWith('.css')).sort();
  const order = [...tokens, ...styles, ...components].filter(f => existsSync(f));

  const parts = [];
  for (const f of order) {
    parts.push(`/* ${f.replace(ROOT + '/', '')} */\n` + await readFile(f, 'utf8'));
  }
  const tmp = join(SRC, '.styles-entry.css');
  await writeFile(tmp, parts.join('\n\n'));
  try {
    await esbuild.build({
      entryPoints: [tmp],
      minify: true,
      loader: { '.css': 'css' },
      outfile: join(DIST, 'styles.css'),
      logLevel: 'warning',
    });
  } finally {
    await rm(tmp, { force: true });
  }
}

const PARTIAL_RE = /\{\{>\s*([a-z0-9\-_/]+)\s*\}\}/gi;
const VAR_RE = /\{\{\s*([a-z0-9_]+)\s*\}\}/gi;
const META_RE = /<!--\s*meta:([a-z0-9_]+)\s*=\s*(.+?)\s*-->/gi;

function renderTemplate(html) {
  const meta = {};
  for (const m of html.matchAll(META_RE)) meta[m[1]] = m[2];
  html = html.replace(META_RE, '').replace(/^\s*\n+/, '');
  html = html.replace(PARTIAL_RE, (_, name) => {
    const p = join(SRC, 'partials', `${name}.html`);
    if (!existsSync(p)) throw new Error(`Partial not found: ${name}`);
    return readFileSync(p, 'utf8');
  });
  html = html.replace(VAR_RE, (_, key) => meta[key] ?? '');
  return html;
}

async function buildPages() {
  const pages = (await walk(join(SRC, 'pages'))).filter(f => f.endsWith('.html'));
  for (const p of pages) {
    const rendered = renderTemplate(await readFile(p, 'utf8'));
    await writeFile(join(DIST, basename(p)), rendered);
  }
}

async function copyAssets() {
  const assets = join(SRC, 'assets');
  if (existsSync(assets)) {
    await cp(assets, join(DIST, 'assets'), { recursive: true });
  }
}

async function applyBasePath() {
  const base = (process.env.BASE_PATH || '').replace(/\/$/, '');
  if (!base) return;
  const files = (await walk(DIST)).filter(f => /\.(html|js|css)$/.test(f));
  const absRe = /(["'(])\/(?!\/)/g;
  for (const f of files) {
    const original = await readFile(f, 'utf8');
    const patched = original.replace(absRe, `$1${base}/`);
    if (patched !== original) await writeFile(f, patched);
  }
}

export async function build() {
  const t0 = Date.now();
  await clean();
  await bundleStyles();
  await bundleComponents();
  await buildPages();
  await copyAssets();
  await applyBasePath();
  console.log(`✓ build complete in ${Date.now() - t0}ms`);
}

if (import.meta.url === `file://${process.argv[1]}`) {
  build().catch(err => { console.error(err); process.exit(1); });
}
