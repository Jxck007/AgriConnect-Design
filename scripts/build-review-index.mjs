import {writeFileSync} from 'node:fs';
import {resolve} from 'node:path';
import {fileURLToPath} from 'node:url';
import {groups} from '../v1/catalog.mjs';
import {screenIdentity} from '../v1/route-identities.mjs';

const target=resolve(process.argv[2]??fileURLToPath(new URL('../candidates/release-review/Review-index.html',import.meta.url)));
const onboarding={
  welcome:'Welcome',signin:'Sign in',language:'Language',preference:'Trading preference',introduction:'How trading works',
  mobile:'Verify your mobile',otp:'Enter verification code',
  'mobile-unavailable':'Mobile verification unavailable','otp-invalid':'Invalid code recovery',
  business:'Business and location',identity:'PAN and Aadhaar',
  bank:'Bank details',review:'Review and submit',pending:'Verification pending',approved:'Account ready',correction:'Identity correction',
  'verification-rejected':'Verification rejected · Contact support'
};
const pages={Onboarding:onboarding};
for(const [group,routes] of Object.entries(groups))pages[group]=Object.fromEntries(Object.entries(routes).map(([key,spec])=>[key,spec.title]));
const states={
  'incoming-empty':['Incoming bids · Empty','incoming-empty'],
  'active-bids-empty':['Active bids · Empty','active-bids-empty'],
  'grower-negotiations-empty':['Grower negotiations · Empty','grower-negotiations-empty'],
  'sold-out-listing':['Grower listing · Sold out','sold-out-listing'],
  'closed-listing':['Grower listing · Closed','closed-listing'],
  'market-empty':['Marketplace · No results','market-empty'],
  'history-empty':['Trade history · Empty','history-empty'],
  'bid-detail-open':['Bid details · Withdrawal eligible','bid-detail-open']
};
const encoded=JSON.stringify({pages,states}).replaceAll('<','\\u003c');
const routeIds=Object.fromEntries([...Object.keys(onboarding),...Object.values(groups).flatMap(routes=>Object.keys(routes)),...Object.keys(states)].map(key=>[key,screenIdentity(key).routeId]));
const encodedRouteIds=JSON.stringify(routeIds).replaceAll('<','\\u003c');
const html=`<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"><title>AgriConnect · Review index</title><style>
:root{color-scheme:light;--green:#18543c;--canvas:#f8f8f3;--border:#dce3db;--selected:#e5f0e8}*{box-sizing:border-box}body{margin:0;background:var(--canvas);color:#17251e;font:16px system-ui,sans-serif}header{min-height:56px;padding:10px 16px;background:var(--green);color:white;display:flex;align-items:center;justify-content:space-between;gap:12px}header a{color:white}main{display:grid;grid-template-columns:minmax(235px,300px) 1fr;min-height:calc(100dvh - 56px)}nav{overflow:auto;max-height:calc(100dvh - 56px);padding:12px 16px;background:white;border-right:1px solid var(--border)}nav h2{font-size:15px;margin:18px 0 6px}nav a{display:block;padding:7px 9px;color:var(--green);text-decoration:none;border-radius:6px;font-size:14px}nav a[aria-current=page]{background:var(--selected);font-weight:700}.note{color:#526158;font-size:13px;line-height:1.5}.preview{display:flex;justify-content:center;overflow:auto;padding:12px}iframe{border:1px solid var(--border);width:min(390px,100%);height:min(844px,calc(100dvh - 80px));background:white;border-radius:10px}@media(max-width:700px){main{display:flex;flex-direction:column;height:calc(100dvh - 56px)}nav{max-height:32dvh;border-right:0;border-bottom:1px solid var(--border);padding:8px 12px}nav h2{margin:10px 0 4px}nav a{display:inline-block;white-space:nowrap;margin:2px 3px;padding:7px 9px}.preview{flex:1;min-height:0;padding:8px}iframe{width:min(430px,100%);height:100%;border-radius:8px}}
</style><header><strong>AgriConnect · Review index</strong><a href="Prototype.html">Open interactive prototype</a></header><main><nav aria-label="All screens and review states"><p class="note">Select a screen or state. The embedded app uses fictional review data. Your normal prototype data is unchanged.</p><div id="links"></div></nav><div class="preview"><iframe title="Selected AgriConnect screen" id="screen"></iframe></div></main><script>
const {pages,states}=${encoded},routeIds=${encodedRouteIds};const links=document.getElementById('links'),frame=document.getElementById('screen');
function addGroup(title,items){const heading=document.createElement('h2');heading.textContent=title;links.append(heading);for(const [key,label] of Object.entries(items)){const a=document.createElement('a');a.href='?screen='+encodeURIComponent(key);a.textContent=label;a.dataset.screen=key;a.dataset.routeId=routeIds[key];links.append(a)}}
for(const [group,items] of Object.entries(pages))addGroup(group,items);addGroup('Review states',Object.fromEntries(Object.entries(states).map(([key,[label]])=>[key,label])));
const onboarding=new Set(Object.keys(pages.Onboarding));
function open(screen,writeHistory=false){const a=links.querySelector('[data-screen="'+CSS.escape(screen)+'"]');links.querySelector('[aria-current]')?.removeAttribute('aria-current');a?.setAttribute('aria-current','page');if(writeHistory)history.replaceState({},'', '?screen='+encodeURIComponent(screen));frame.src='Prototype.html?review='+encodeURIComponent(screen);frame.onload=()=>{if(onboarding.has(screen))frame.contentWindow.agriOnboarding(screen)}}
const initial=new URLSearchParams(location.search).get('screen')||'welcome';open(Object.hasOwn(pages.Onboarding,initial)||Object.values(pages).some(items=>Object.hasOwn(items,initial))||Object.hasOwn(states,initial)?initial:'welcome');
links.addEventListener('click',event=>{const a=event.target.closest('[data-screen]');if(!a)return;event.preventDefault();open(a.dataset.screen,true)});
</script></html>`;
writeFileSync(target,html);
console.log(`Built ${target} with ${Object.values(pages).reduce((n,group)=>n+Object.keys(group).length,0)} screens and ${Object.keys(states).length} review states.`);
