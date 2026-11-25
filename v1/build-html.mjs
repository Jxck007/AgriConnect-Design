import {readFileSync,writeFileSync} from 'node:fs';
import {Script} from 'node:vm';
import {applicationHtml} from './app-shell.mjs';
import {catalog,parent} from './catalog.mjs';

const read=file=>readFileSync(new URL('../'+file,import.meta.url),'utf8');
const map=JSON.parse(read('prototype-map.json'));
const base=read('Prototype.html');
const fragments=Object.fromEntries([...base.matchAll(/<section class="screen" data-view="([^"]+)"[^>]*>([\s\S]*?)<\/section>/g)].map(m=>[m[1],m[2]]));
const mascotAssets=['tavi-payment-processing.png','tavi-payment-success.png','tavi-payment-failure.png','tavi-payment-pending.png'];
map.app={catalog,parent,photos:map.app?.photos??[],mascotAssets};
map.prototypeRoutes=Object.fromEntries(Object.entries(catalog).map(([key,spec])=>[key,{title:spec.title,source:'interactive HTML prototype'}]));
for(const stale of ['subscription','plans','wallet','recharge','payu','payment-status'])delete map.screens?.[stale];
const runtimeMap={...map};delete runtimeMap.sourceOnboarding;
runtimeMap.app.mascots=Object.fromEntries(mascotAssets.map(name=>[
  name,'data:image/png;base64,'+readFileSync(new URL('../assets/'+name,import.meta.url)).toString('base64')
]));
const views=Object.fromEntries(Object.keys(fragments).map(key=>[key,map.steps?.[key]?.nodeId??key]));
const html=applicationHtml(views,fragments,runtimeMap);
for(const match of html.matchAll(/<script>([\s\S]*?)<\/script>/g))new Script(match[1]);
writeFileSync(new URL('../Prototype.html',import.meta.url),html);
writeFileSync(new URL('../prototype-map.json',import.meta.url),JSON.stringify(map,null,2)+'\n');
console.log(`Updated HTML prototype with ${Object.keys(catalog).length} application routes.`);
