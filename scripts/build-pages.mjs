import { cpSync, mkdirSync, rmSync } from 'node:fs';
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
