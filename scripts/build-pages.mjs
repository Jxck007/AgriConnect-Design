import { cpSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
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
cpSync(join(root, 'assets'), join(output, 'assets'), { recursive: true });
const manifest = JSON.parse(readFileSync(join(root, 'prototype', 'manifest.json'), 'utf8'));
const gallerySource = readFileSync(join(root, 'public', 'index.html'), 'utf8');
const galleryStart = gallerySource.indexOf('const screens=');
const galleryEnd = gallerySource.indexOf(',search=', galleryStart);
if (galleryStart < 0 || galleryEnd < 0) throw new Error('Could not find the screen list in the generated gallery.');
const galleryScreens = JSON.parse(gallerySource.slice(galleryStart + 'const screens='.length, galleryEnd));
const includedScreenIds = new Set(manifest.screens.map((screen) => screen.id));
const visibleGalleryScreens = galleryScreens.filter((screen) => includedScreenIds.has(screen.id));
const gallery = gallerySource.slice(0, galleryStart)
  + 'const screens=' + JSON.stringify(visibleGalleryScreens)
  + gallerySource.slice(galleryEnd);
writeFileSync(join(output, 'gallery.html'), gallery);
// Bundle icon glyphs so exported Stitch screens do not depend on Google Fonts.
const iconStyle = `<style>@font-face{font-family:'Material Symbols Outlined';font-style:normal;font-weight:100 700;font-display:block;src:url('../assets/MaterialSymbolsOutlined.woff2') format('woff2')}.material-symbols-outlined{font-family:'Material Symbols Outlined';font-weight:normal;font-style:normal;font-size:24px;line-height:1;letter-spacing:normal;text-transform:none;display:inline-block;white-space:nowrap;direction:ltr;font-feature-settings:'liga';-webkit-font-smoothing:antialiased}</style>`;
const screens = manifest.screens.map((screen) => {
  const source = readFileSync(join(root, 'prototype', 'screens', screen.filename), 'utf8');
  const html = source.replace(/<link\b(?=[^>]*Material\+Symbols\+Outlined)[^>]*>/gi, '').replace(/<\/head>/i, iconStyle + '</head>');
  return { ...screen, html };
});
const html = readFileSync(join(root, 'prototype', 'index.template.html'), 'utf8')
  .replace('__CSS__', () => readFileSync(join(root, 'prototype', 'prototype.css'), 'utf8'))
  .replace('__SCREENS__', () => JSON.stringify({ screens }).replaceAll('<', '\\u003c'))
  .replace('__INTERACTIVE__', () => readFileSync(join(root, 'prototype', 'interactive.js'), 'utf8').replace('__INTERACTIVE_CSS__', () => readFileSync(join(root, 'prototype', 'interactive.css'), 'utf8')))
  .replace('__JS__', () => readFileSync(join(root, 'prototype', 'prototype.js'), 'utf8'));
writeFileSync(join(root, 'prototype', 'index.html'), html);
writeFileSync(join(output, 'index.html'), html);
writeFileSync(join(output, '_headers'), `/*\n  X-Content-Type-Options: nosniff\n  Referrer-Policy: no-referrer\n  X-Frame-Options: SAMEORIGIN\n  Permissions-Policy: camera=(), microphone=(), geolocation=()\n\n/images/*\n  Cache-Control: public, max-age=31536000, immutable\n\n/assets/*\n  Cache-Control: public, max-age=31536000, immutable\n`);
