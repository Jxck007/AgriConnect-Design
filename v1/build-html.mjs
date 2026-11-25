import {readFileSync,writeFileSync} from 'node:fs';
import {Script} from 'node:vm';
import {applicationHtml} from './app-shell.mjs';
import {catalog,parent} from './catalog.mjs';

const read=file=>readFileSync(new URL('../'+file,import.meta.url),'utf8');
const map=JSON.parse(read('prototype-map.json'));
const base=read('Prototype.html');
const fragments=Object.fromEntries([...base.matchAll(/<section class="screen" data-view="([^"]+)"[^>]*>([\s\S]*?)<\/section>/g)].map(m=>[m[1],m[2]]));
const mascotFiles={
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
  name,'data:image/png;base64,'+readFileSync(new URL('../'+path,import.meta.url)).toString('base64')
]));
const views=Object.fromEntries(Object.keys(fragments).map(key=>[key,map.steps?.[key]?.nodeId??key]));
const html=applicationHtml(views,fragments,runtimeMap);
for(const match of html.matchAll(/<script>([\s\S]*?)<\/script>/g))new Script(match[1]);
writeFileSync(new URL('../Prototype.html',import.meta.url),html);
writeFileSync(new URL('../prototype-map.json',import.meta.url),JSON.stringify(map,null,2)+'\n');
console.log(`Updated HTML prototype with ${Object.keys(catalog).length} application routes.`);
