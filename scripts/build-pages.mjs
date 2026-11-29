import { cpSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { join, resolve } from 'node:path';
import { groups } from '../v1/catalog.mjs';

const root = resolve(fileURLToPath(new URL('..', import.meta.url)));
const output = join(root, 'dist');
const assetCopies = [
  ['assets/tavi-payment-failure.png', 'assets/tavi-payment-failure.png'],
  ['assets/tavi-payment-pending.png', 'assets/tavi-payment-pending.png'],
  ['assets/tavi-payment-processing.png', 'assets/tavi-payment-processing.png'],
  ['assets/tavi-payment-success.png', 'assets/tavi-payment-success.png'],
  ['assets/tavi/tavi_premium_membership_presentation.png', 'assets/tavi-membership.png'],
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
cpSync(join(root, 'public', 'stitch'), join(output, 'stitch'), { recursive: true });
for (const [source, target] of assetCopies) cpSync(join(root, source), join(output, target));
cpSync(join(root, 'public', '_headers'), join(output, '_headers'));

writeFileSync(join(output, 'build-info.json'), JSON.stringify({ revision, branch: process.env.CF_PAGES_BRANCH || 'local' }, null, 2) + '\n');
const map = JSON.parse(readFileSync(join(root, 'prototype-map.json'), 'utf8'));
const onboardingLabels = {
  welcome: 'Welcome', language: 'Choose a language', preference: 'Trading preference',
  introduction: 'How trading works', marketplace: 'Sample marketplace', bidding: 'Sample bid',
  mobile: 'Verify your mobile', otp: 'Enter verification code', business: 'Business details',
  pan: 'Identity verification · PAN', aadhaar: 'Identity verification · Aadhaar', bank: 'Bank details',
  review: 'Review and submit', pending: 'Verification pending', approved: 'Account ready', correction: 'Aadhaar correction'
};
const onboarding = Object.entries(onboardingLabels)
  .filter(([key]) => map.screens?.[key])
  .map(([key, label]) => ({ key, label }));
const pageGroups = {
  'Onboarding & authentication': onboarding,
  ...Object.fromEntries(Object.entries(groups).map(([group, routes]) => [
    group,
    Object.entries(routes).map(([key, spec]) => ({ key, label: spec.title }))
  ])),
  'Review states': [
    { key: 'free-contact-unlocked', label: 'First free contact · Unlocked' },
    { key: 'contact-awaiting-confirmation', label: 'Contact · Confirmation pending' },
    { key: 'contact-unlock-paywall', label: 'Additional contact · Membership required' }
  ]
};
const pageData = JSON.stringify(pageGroups).replaceAll('<', '\\u003c');
writeFileSync(join(output, 'index.html'), `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="robots" content="noindex,nofollow">
  <meta name="build-revision" content="${revision}">
  <title>AgriConnect · Review index</title>
  <style>
    :root{color-scheme:light;--green:#18543c;--canvas:#f8f8f3;--border:#dce3db;--selected:#e5f0e8;--text:#17251e;--muted:#526158;--focus:#24558a}
    *{box-sizing:border-box}body{margin:0;background:var(--canvas);color:var(--text);font:16px/1.5 system-ui,sans-serif}
    header{min-height:56px;padding:8px 16px;background:var(--green);color:white;display:flex;align-items:center;justify-content:space-between;gap:12px}
    header a{min-height:44px;display:inline-flex;align-items:center;color:white;font-weight:600}
    main{display:grid;grid-template-columns:minmax(250px,310px) minmax(0,1fr);height:calc(100dvh - 56px)}
    nav{overflow:auto;padding:10px 14px;background:white;border-right:1px solid var(--border)}
    .note{margin:8px 6px 14px;color:var(--muted);font-size:13px}.group{margin:0 0 6px;border-bottom:1px solid var(--border)}
    summary{min-height:48px;display:flex;align-items:center;padding:8px 8px;color:var(--green);font-weight:700;cursor:pointer;list-style:none}
    summary::-webkit-details-marker{display:none}summary:after{content:'⌄';margin-left:auto}
    details[open] summary:after{content:'⌃'} .items{padding:0 0 8px}
    .items a{display:block;min-height:44px;padding:10px 10px;border-radius:8px;color:var(--green);text-decoration:none;font-size:14px}
    .items a[aria-current=page]{background:var(--selected);font-weight:700}
    a:focus-visible,summary:focus-visible{outline:3px solid var(--focus);outline-offset:2px}
    .preview{min-width:0;display:flex;justify-content:center;overflow:auto;padding:12px}
    iframe{border:1px solid var(--border);width:min(390px,100%);height:min(844px,100%);background:white;border-radius:12px}
    .meta{margin:0 0 0 12px;color:#e6efe8;font-size:12px;overflow-wrap:anywhere}
    @media(max-width:700px){header{padding:6px 12px}header strong{font-size:14px}header .meta{display:none}main{display:flex;flex-direction:column;height:calc(100dvh - 56px)}nav{max-height:34dvh;border-right:0;border-bottom:1px solid var(--border);padding:6px 10px}.note{margin:4px 6px 8px}.group{margin-bottom:2px}.items a{display:inline-flex;align-items:center;margin:2px 3px;white-space:nowrap}.preview{flex:1;min-height:0;padding:8px}iframe{width:min(430px,100%);height:100%;border-radius:8px}}
  </style>
</head>
<body>
  <header><strong>AgriConnect · Review index</strong><a href="./prototype.html">Open full prototype</a><a href="./stitch/index.html">Open Stitch screen exports</a><span class="meta">Build <code>${revision}</code></span></header>
  <main><nav aria-label="Current screens and review states"><p class="note">Fictional review data. Choosing a route starts a clean, non-persistent preview.</p><div id="links"></div></nav>
    <section class="preview" aria-label="Screen preview"><iframe id="screen" title="Selected AgriConnect screen"></iframe></section>
  </main>
  <script>
    const groups=${pageData}, links=document.getElementById('links'), frame=document.getElementById('screen');
    const onboarding=new Set(groups['Onboarding & authentication'].map(item=>item.key));
    function addGroup(title,items,index){const details=document.createElement('details');details.className='group';details.open=index===0;const summary=document.createElement('summary');summary.textContent=title;details.append(summary);const list=document.createElement('div');list.className='items';for(const item of items){const a=document.createElement('a');a.href='?screen='+encodeURIComponent(item.key);a.textContent=item.label;a.dataset.screen=item.key;list.append(a);}details.append(list);links.append(details);}
    Object.entries(groups).forEach(([title,items],index)=>addGroup(title,items,index));
    function open(screen,updateHistory=false){const link=links.querySelector('[data-screen="'+CSS.escape(screen)+'"]');links.querySelector('[aria-current]')?.removeAttribute('aria-current');link?.setAttribute('aria-current','page');link?.closest('details')?.setAttribute('open','');if(updateHistory)history.replaceState({screen},'', '?screen='+encodeURIComponent(screen));frame.onload=()=>{frame.contentWindow.agriReviewScreen?.(screen);};frame.src='./prototype.html?review='+encodeURIComponent(screen);}
    const initial=new URLSearchParams(location.search).get('screen')||'welcome';
    open(Object.values(groups).flat().some(item=>item.key===initial)?initial:'welcome');
    links.addEventListener('click',event=>{const a=event.target.closest('[data-screen]');if(!a)return;event.preventDefault();open(a.dataset.screen,true);});
    addEventListener('popstate',()=>open(new URLSearchParams(location.search).get('screen')||'welcome'));
  </script>
</body></html>\n`);

function gitRevision() {
  const result = spawnSync('git', ['rev-parse', 'HEAD'], { cwd: root, encoding: 'utf8' });
  if (result.status !== 0) throw new Error('Set CF_PAGES_COMMIT_SHA or build inside a Git checkout.');
  return result.stdout.trim();
}
