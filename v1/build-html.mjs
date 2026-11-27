import {readFileSync,writeFileSync} from 'node:fs';
import {Script} from 'node:vm';
import {applicationHtml} from './app-shell.mjs';
import {catalog,parent} from './catalog.mjs';

const read=file=>readFileSync(new URL('../'+file,import.meta.url),'utf8');
const map=JSON.parse(read('prototype-map.json'));
map.steps??={};map.controls??={};map.screens??={};
// Consolidate registration while retaining stable IDs for existing business and identity inputs.
map.steps.business.title='Business and location';
map.steps.business.copy='Add your business address and, if useful, the area where you trade.';
if(!map.steps.business.fields.some(field=>field[0]==='location'))map.steps.business.fields.push(['location','Trading area','Ratnagiri, Maharashtra','text',60,true]);
map.steps.business.slots.location='agri-business-location';
map.steps.business.primary=['Continue','identity'];
map.controls.business.find(c=>c.label==='Continue').aim='identity';
if(!map.steps.identity){
  map.steps.identity={title:'Identity verification',phase:3,copy:'Enter your PAN and attach a clear Aadhaar image or PDF.',fields:[...map.steps.pan.fields],primary:['Continue','bank'],back:'business',slots:{pan:map.steps.pan.slots.pan,'upload-status':map.steps.aadhaar.slots['upload-status'],feedback:map.steps.pan.slots.feedback}};
  map.controls.identity=[
    {...map.controls.pan.find(c=>c.label==='Action / Back'),aim:'business'},
    {...map.controls.pan.find(c=>c.label==='Continue'),aim:'bank'},
    {...map.controls.aadhaar.find(c=>c.label==='Choose document')}
  ];
}
map.steps.mobile.back='preference';
map.controls.mobile.find(c=>c.label==='Action / Back').aim='preference';
map.controls.preference.find(c=>c.label==='Continue').aim='mobile';
map.controls.preference.find(c=>c.label==='Action / Back').aim='language';
map.steps.bank.back='identity';
map.controls.bank.find(c=>c.label==='Action / Back').aim='identity';
const editIdentity=map.controls.review.find(c=>c.label==='Edit PAN'||c.label==='Edit Identity');
if(editIdentity){editIdentity.aim='identity';editIdentity.label='Edit Identity';}
const editAadhaar=map.controls.review.find(c=>c.label==='Edit Aadhaar');if(editAadhaar)editAadhaar.aim='identity';
map.steps.review.slots['summary:identity']??=map.steps.review.slots['summary:pan'];
map.steps.correction.title='Replace identity document';
map.steps.correction.primary[1]='identity';
map.controls.correction.find(c=>c.label==='Replace document').aim='identity';
for(const key of ['location','pan','aadhaar']){delete map.steps[key];delete map.controls[key];delete map.screens[key];}
for(const key of ['preference-1','preference-2']){delete map.controls[key];delete map.screens[key];}
map.steps['location-settings']??={title:'Trading area',phase:1,copy:'Set an optional area to help find nearby produce and trading partners.',fields:[['location','Trading area','', 'text',60,true]],primary:['Continue','@done'],back:'trading-preferences',slots:{location:'agri-settings-location'}};
map.controls['location-settings']??=[{id:'agri-location-settings-back',label:'Action / Back',aim:'@cancel',option:'',language:''},{id:'agri-location-settings-continue',label:'Continue',aim:'@done',option:'',language:''}];
map.screens['location-settings']={routeId:'agri.location-settings',slug:'trading-area-settings'};
map.selectionTargets=['preference','preference','preference'];
map.screens.business.slug='07-business-and-location';
map.screens.identity={routeId:'onboarding.identity',slug:'08-identity-verification'};
map.screens.mobile.slug='04-mobile-verification';map.screens.otp.slug='05-verify-mobile';
map.screens.bank.slug='09-bank-details';map.screens.review.slug='10-review-and-submit';
map.app??={};
map.app.mascotAssets=[...new Set([...(map.app.mascotAssets??[]),'tavi-buyer.webp','tavi-grower.webp','tavi-onboarding-guide.webp'])];
delete map.sourceOnboarding;
const base=read('Prototype.html');
const fragments=Object.fromEntries([...base.matchAll(/<section class="screen" data-view="([^"]+)"[^>]*>([\s\S]*?)<\/section>/g)].map(m=>[m[1],m[2]]));
delete fragments.location;delete fragments.pan;delete fragments.aadhaar;delete fragments['preference-1'];delete fragments['preference-2'];fragments.identity='';fragments['location-settings']='';
const mascotFiles={
  'tavi-buyer.webp':'assets/mascot/tavi/tavi-buyer.webp',
  'tavi-grower.webp':'assets/mascot/tavi/tavi-grower.webp',
  'tavi-onboarding-guide.webp':'assets/mascot/tavi/tavi-onboarding-guide.webp',
  'tavi-membership.png':'assets/tavi/tavi_premium_membership_presentation.png',
  'tavi-payment-processing.png':'assets/tavi-payment-processing.png',
  'tavi-payment-success.png':'assets/tavi-payment-success.png',
  'tavi-payment-failure.png':'assets/tavi-payment-failure.png',
  'tavi-payment-pending.png':'assets/tavi-payment-pending.png'
};
const mascotAssets=Object.keys(mascotFiles);
map.app={catalog,parent,photos:map.app?.photos??[],mascotAssets};
map.prototypeRoutes=Object.fromEntries(Object.entries(catalog).map(([key,spec])=>[key,{title:spec.title,source:'interactive HTML prototype'}]));
for(const stale of ['subscription','plans','wallet','recharge','payu','payment-status'])delete map.screens?.[stale];
const runtimeMap={...map};delete runtimeMap.sourceOnboarding;
runtimeMap.app.mascots=Object.fromEntries(Object.entries(mascotFiles).map(([name,path])=>[
  name,'data:'+(name.endsWith('.webp')?'image/webp':'image/png')+';base64,'+readFileSync(new URL('../'+path,import.meta.url)).toString('base64')
]));
const views=Object.fromEntries(Object.keys(fragments).map(key=>[key,map.steps?.[key]?.nodeId??key]));
const html=applicationHtml(views,fragments,runtimeMap);
for(const match of html.matchAll(/<script>([\s\S]*?)<\/script>/g))new Script(match[1]);
writeFileSync(new URL('../Prototype.html',import.meta.url),html);
writeFileSync(new URL('../prototype-map.json',import.meta.url),JSON.stringify(map,null,2)+'\n');
console.log(`Updated HTML prototype with ${Object.keys(catalog).length} application routes.`);
