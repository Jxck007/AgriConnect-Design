import { existsSync, readFileSync } from 'node:fs';
import { join, resolve } from 'node:path';

const root = resolve(import.meta.dirname, '..');
const output = join(root, 'dist');
const page = readFileSync(join(output, 'index.html'), 'utf8');
const embedded = page.match(/<script id="screen-data" type="application\/json">([\s\S]*?)<\/script>/);
if (!embedded) throw new Error('Built screen manifest is missing. Run node scripts/build-pages.mjs first.');
const { screens } = JSON.parse(embedded[1]);
const missing = [];
let imageCount = 0;
let iconCount = 0;
for (const screen of screens) {
  for (const match of screen.html.matchAll(/<img\b[^>]*\bsrc=["']([^"']*)["'][^>]*>/gi)) {
    imageCount++;
    const source = match[1];
    if (source.startsWith('../assets/')) {
      if (!existsSync(join(output, 'assets', source.slice('../assets/'.length)))) missing.push(`${screen.title}: ${source}`);
    } else if (!source.startsWith('data:')) missing.push(`${screen.title}: unexpected image source ${source || '(empty)'}`);
  }
  const icons = [...screen.html.matchAll(/class=["'][^"']*\bmaterial-symbols-outlined\b[^"']*["']/g)].length;
  iconCount += icons;
  if (icons && (!screen.html.includes('../assets/MaterialSymbolsOutlined.woff2') || screen.html.includes('Material+Symbols+Outlined'))) missing.push(`${screen.title}: icon font is not local`);
}
for (const name of ['MaterialSymbolsOutlined.woff2', 'tomatoes.jpg', 'mangoes.jpg', 'apples.jpg', 'vegetables-market.jpg', 'mixed-nuts.jpg', 'seeds-grains.jpg', 'grower-profile.jpg', 'tavi/tavi_the_welcoming_sprout_mascot.png', 'tavi/tavi_s_onboarding_guide.png', 'tavi/tavi_celebrates_verification_success.png', 'tavi/tavi_s_fresh_produce_showcase.png', 'tavi/tavi_the_happy_harvest_grower.png', 'tavi/tavi_contact_unlock_mascot.png', 'tavi/tavi_premium_membership_presentation.png', 'tavi/tavi-payment-success.png', 'tavi/tavi-payment-failure.png', 'tavi/tavi-payment-pending.png', 'tavi/tavi-payment-processing.png']) {
  if (!existsSync(join(output, 'assets', name))) missing.push(`Missing shared asset: ${name}`);
}
if (missing.length) throw new Error(`Asset audit failed:\n${missing.join('\n')}`);
console.log(`Asset audit passed: ${screens.length} screens, ${imageCount} image references, ${iconCount} icon instances.`);
