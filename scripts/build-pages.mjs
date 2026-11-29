import { cpSync, copyFileSync, mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { join, resolve } from 'node:path';

const root = resolve(fileURLToPath(new URL('..', import.meta.url)));
if (process.env.CF_PAGES === '1') {
  if (process.env.CLOUDFLARE_PAGES_ACCESS_ENABLED !== 'true') {
    throw new Error('Enable Cloudflare Access for production and preview before deploying.');
  }
  if (process.env.CLOUDFLARE_PAGES_PROJECT !== 'agriconnect-design') {
    throw new Error('Unexpected Cloudflare Pages project.');
  }
}
const output = join(root, 'dist');
rmSync(output, { recursive: true, force: true });
mkdirSync(output, { recursive: true });
cpSync(join(root, 'public'), output, { recursive: true });
cpSync(join(root, 'prototype'), join(output, 'prototype'), { recursive: true });
copyFileSync(join(root, 'public', 'index.html'), join(output, 'gallery.html'));
copyFileSync(join(root, 'prototype', 'index.html'), join(output, 'index.html'));
writeFileSync(join(output, '_headers'), `/*\n  X-Content-Type-Options: nosniff\n  Referrer-Policy: no-referrer\n  X-Frame-Options: SAMEORIGIN\n  Permissions-Policy: camera=(), microphone=(), geolocation=()\n\n/images/*\n  Cache-Control: public, max-age=31536000, immutable\n`);
