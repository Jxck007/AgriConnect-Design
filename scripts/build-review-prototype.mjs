import {readFileSync,writeFileSync} from 'node:fs';
import {resolve} from 'node:path';
import {fileURLToPath} from 'node:url';
import {catalog,parent} from '../v1/catalog.mjs';
import {applicationHtml} from '../v1/app-shell.mjs';

const source=fileURLToPath(new URL('../candidates/release-review/Prototype.html',import.meta.url));
const target=resolve(process.argv[2]??source);
const html=readFileSync(source,'utf8');
const map=JSON.parse(readFileSync(fileURLToPath(new URL('../prototype-map.json',import.meta.url)),'utf8'));
const fragments=Object.fromEntries([...html.matchAll(/<section class="screen" data-view="([^"]+)"[^>]*>([\s\S]*?)<\/section>/g)].map(m=>[m[1],m[2]]));
const views=Object.fromEntries(Object.keys(fragments).map(key=>[key,map.screens?.[key]?.id??key]));
if(!map.controls||!map.app?.photos?.length)throw new Error('Prototype map is missing onboarding controls or embedded produce photos.');
const mascot=Object.fromEntries(['membership','contact-unlocked'].map(name=>{const file=fileURLToPath(new URL(`../assets/mascot/tavi/tavi-${name}.webp`,import.meta.url));return [name,'data:image/webp;base64,'+readFileSync(file).toString('base64')];}));
const paymentMascots=Object.fromEntries(Object.entries({'tavi-payment-processing.png':'assets/tavi-payment-processing.png','tavi-payment-pending.png':'assets/tavi-payment-pending.png','tavi-payment-failure.png':'assets/tavi-payment-failure.png','tavi-payment-success.png':'assets/tavi-payment-success.png'}).map(([name,path])=>[name,'data:image/png;base64,'+readFileSync(fileURLToPath(new URL('../'+path,import.meta.url))).toString('base64')]));
map.app={...map.app,catalog,parent,mascot,mascots:paymentMascots};
const output=applicationHtml(views,fragments,map);
writeFileSync(target,output);
console.log(`Built interactive prototype from v1 source at ${target}; ${Object.keys(fragments).length} editable reference screens and ${Object.keys(catalog).length} interactive routes.`);
