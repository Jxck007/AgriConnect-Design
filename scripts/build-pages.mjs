import { cpSync, mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { join, resolve } from 'node:path';

const root = resolve(fileURLToPath(new URL('..', import.meta.url)));
const output = join(root, 'dist');
const assets = [
  'tavi-payment-failure.png',
  'tavi-payment-pending.png',
  'tavi-payment-processing.png',
  'tavi-payment-success.png',
];

// Pages Git builds must fail closed until both production and preview Access
// protection have been enabled in the Cloudflare dashboard.
if (process.env.CF_PAGES === '1') {
  if (process.env.CLOUDFLARE_PAGES_ACCESS_ENABLED !== 'true') {
    throw new Error('Enable Cloudflare Access for production and preview hosts; set CLOUDFLARE_PAGES_ACCESS_ENABLED=true.');
  }
  if (process.env.CLOUDFLARE_PAGES_PROJECT !== 'agriconnect-design') {
    throw new Error('Set CLOUDFLARE_PAGES_PROJECT to agriconnect-design before building.');
  }
}

const qa = spawnSync('bash', ['scripts/qa-offline.sh'], { cwd: root, stdio: 'inherit' });
if (qa.status !== 0) process.exit(qa.status ?? 1);

const build = spawnSync(process.execPath, ['v1/build-html.mjs'], {
  cwd: root,
  encoding: 'utf8',
  stdio: 'inherit',
});
if (build.status !== 0) process.exit(build.status ?? 1);

const revision = process.env.CF_PAGES_COMMIT_SHA || process.env.GITHUB_SHA || gitRevision();
if (!/^[a-f0-9]{7,40}$/i.test(revision)) throw new Error('Build revision must be a Git SHA.');

rmSync(output, { recursive: true, force: true });
mkdirSync(join(output, 'assets'), { recursive: true });
cpSync(join(root, 'Prototype.html'), join(output, 'prototype.html'));
for (const asset of assets) cpSync(join(root, 'assets', asset), join(output, 'assets', asset));
cpSync(join(root, 'public', '_headers'), join(output, '_headers'));

writeFileSync(join(output, 'build-info.json'), JSON.stringify({ revision, branch: process.env.CF_PAGES_BRANCH || 'local' }, null, 2) + '\n');
writeFileSync(join(output, 'index.html'), `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="robots" content="noindex,nofollow">
  <meta name="build-revision" content="${revision}">
  <title>AgriConnect | Private Review Index</title>
  <style>
    :root{color-scheme:light;--green:#174b35;--cream:#f7f5eb;--ink:#202820}
    *{box-sizing:border-box}body{margin:0;background:var(--cream);color:var(--ink);font:16px/1.55 system-ui,sans-serif}
    main{width:min(100% - 32px,720px);margin:10vh auto;padding:clamp(24px,6vw,48px);background:white;border-radius:24px;box-shadow:0 16px 48px #20302016}
    h1{margin:0 0 10px;color:var(--green);font-size:clamp(28px,7vw,42px);line-height:1.12}p{margin:0 0 24px}
    a{display:inline-flex;min-height:48px;align-items:center;padding:12px 20px;border-radius:12px;background:var(--green);color:white;text-decoration:none;font-weight:700}
    a:focus-visible{outline:3px solid #b48120;outline-offset:3px}.meta{margin-top:26px;color:#566257;font-size:13px;overflow-wrap:anywhere}
    code{font-size:12px}
  </style>
</head>
<body><main>
  <h1>AgriConnect prototype</h1>
  <p>Private review build. This interactive prototype uses synthetic demo data.</p>
  <a href="./prototype.html">Open the interactive prototype</a>
  <p class="meta">Build revision: <code>${revision}</code></p>
</main></body></html>\n`);

function gitRevision() {
  const result = spawnSync('git', ['rev-parse', 'HEAD'], { cwd: root, encoding: 'utf8' });
  if (result.status !== 0) throw new Error('Set CF_PAGES_COMMIT_SHA or build inside a Git checkout.');
  return result.stdout.trim();
}
