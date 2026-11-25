import {readFileSync,writeFileSync,mkdirSync,openSync,closeSync,copyFileSync,mkdtempSync,rmSync} from 'node:fs';
import {spawnSync,execFile} from 'node:child_process';
import {promisify} from 'node:util';
import {join} from 'node:path';
import {tmpdir} from 'node:os';
import {fileURLToPath} from 'node:url';
import {Script} from 'node:vm';
import {groups,catalog,parent,samples} from './catalog.mjs';
import {changes,service} from './production-data.mjs';
import {applicationHtml} from './app-shell.mjs';
import {exportModules} from './export-modules.mjs';
const cwd=fileURLToPath(new URL('..',import.meta.url)), exec=promisify(execFile);
const temp=mkdtempSync(join(tmpdir(),'agri-v1-'));
const read=file=>readFileSync(join(cwd,file),'utf8');
const cli=(...args)=>exec('openpencil',args,{cwd,maxBuffer:5*1024*1024});
const output='AgriConnect-Prototype-v1.fig';
const target=join(temp,output);
const from=read('design.js');
const segment=(a,b)=>from.slice(from.indexOf(a),from.indexOf(b));
const base=segment('const color =','const unit =')+segment('function txt(','const decode=')+segment('const glyphs=','const padded =')+
  segment('function illustrated(','function wordmark(')+segment('function content(','function chip(');
const old=read('Prototype.html');
const map=JSON.parse(read('prototype-map.json'));
if(map.sourceOnboarding){
 map.steps=map.sourceOnboarding.steps;map.controls=map.sourceOnboarding.controls;
}
delete map.sourceOnboarding;
const sourceOnboarding=structuredClone({steps:map.steps,controls:map.controls});
for(const [key,change] of Object.entries(changes))Object.assign(map.steps[key],change);
map.service=service;map.serviceRoutes={verified:'approved',unreadable:'correction'};
delete map.browserActions.sample;
Object.assign(map.browserActions,{checkStatus:'@status',chooseDocument:'@upload'});
const photos=['mango-market.jpg','nashik-tomatoes.jpg'].map(f=>readFileSync(join(cwd,'assets',f)).toString('base64'));
const script=`const map=${JSON.stringify(map)};
try {
 const auth=await (async()=>{${read('v1/production-edit.js')}})();
 const views=await (async()=>{
 const groups=${JSON.stringify(groups)},parents=${JSON.stringify(parent)},samples=${JSON.stringify(samples)},photos=${JSON.stringify(photos)};
 ${base}
 ${read('v1/native.js')}
 })();
 return {auth,views};
} catch(e) {return {error:e.stack??String(e)};}`;
function edit(input,path,code){
 const file=join(temp,'eval-'+Math.random()+'.js');
 writeFileSync(file,code);
 const fd=openSync(file,'r');
 const r=spawnSync('openpencil',['eval',input,'--stdin','-o',path],{cwd,encoding:'utf8',stdio:[fd,'pipe','pipe'],maxBuffer:5*1024*1024});
 closeSync(fd);
 if(r.status!==0)throw Error(r.stderr||r.error);
 const json=JSON.parse(r.stdout);if(json.error)throw Error(json.error);return json;
}
try{
 const {auth,views}=edit('AgriConnect-Onboarding.fig',target,script);
 copyFileSync(target,join(cwd,output));
 console.log('Master built: '+Object.keys(views).length+' new views');
 const fragments=Object.fromEntries([...old.matchAll(/<section class="screen" data-view="([^"]+)"[^>]*>([\s\S]*?)<\/section>/g)].map(m=>[m[1],m[2]]));
 const benchmarkIds={welcome:'1675660942:168',language:'1675660942:210',preference:'1675660942:273',marketplace:'1675660942:472',bidding:'1675660942:540'};
 const benchmarkNames={welcome:'01-welcome',language:'02-language',preference:'03-trading-preference',marketplace:'04-buyer-marketplace',bidding:'05-bidding-counter-offer'};
 const originals=Object.fromEntries(Object.entries(benchmarkIds).map(([key,id])=>[key,{id,slug:benchmarkNames[key]}]));
 const previews={...originals,...Object.fromEntries(Object.entries(auth.records).map(([key,r])=>[key,{...r,slug:r.preview.split('/').at(-1).replace('.png','')} ])),...views};
 for(const item of Object.values(previews))item.preview='previews/v1/'+item.slug+'.png';
 map.screens=previews;map.interactionStates=auth.stateFrames;
 const previewPath=join(cwd,'previews','v1');mkdirSync(previewPath,{recursive:true});
 const tasks=Object.entries(previews);
 for(let i=0;i<tasks.length;i+=5){
   await Promise.all(tasks.slice(i,i+5).map(async ([key,r])=>{
     await cli('export',target,'--node',r.id,'-s','2','-o',join(previewPath,r.slug+'.png'));
     if(auth.records[key]||auth.benchmarks[key]){
       const f=join(temp,key+'.html');await cli('export',target,'--node',r.id,'-f','html','-o',f);fragments[key]=readFileSync(f,'utf8');
     }
   }));
 }
 for(const [key,r] of Object.entries(auth.records)){map.steps[key].slots=r.slots;
        map.steps[key].preview=previews[key].preview;map.controls[key]=r.controls;}
 for(const c of map.controls.welcome)if(c.aim==='marketplace')c.label='Browse produce';
 for(const [key,controls] of Object.entries(map.controls))for(const c of controls)if(!fragments[key]?.includes('data-open-pencil-node-id="'+c.id+'"'))throw Error('Missing hotspot '+key+'/'+c.label);
 const previewStates=Object.entries(auth.stateFrames);
 for(const [key,r] of previewStates){r.preview='previews/v1/state-'+key+'.png';await cli('export',target,'--node',r.id,'-s','2','-o',join(cwd,r.preview));}
 const mascotFiles={
  'tavi-membership.png':'assets/tavi/tavi_premium_membership_presentation.png',
  'tavi-payment-processing.png':'assets/tavi-payment-processing.png',
  'tavi-payment-success.png':'assets/tavi-payment-success.png',
  'tavi-payment-failure.png':'assets/tavi-payment-failure.png',
  'tavi-payment-pending.png':'assets/tavi-payment-pending.png'
 };
 map.app={catalog,parent,photos:photos.map(p=>'data:image/jpeg;base64,'+p),mascotAssets:Object.keys(mascotFiles)};
 map.prototypeRoutes=Object.fromEntries(Object.entries(catalog).map(([key,spec])=>[key,{title:spec.title,source:'interactive HTML prototype'}]));
 map.sourceOnboarding=sourceOnboarding;
 const runtimeMap={...map};delete runtimeMap.sourceOnboarding;
 runtimeMap.app.mascots=Object.fromEntries(Object.entries(mascotFiles).map(([name,path])=>[name,'data:image/png;base64,'+readFileSync(join(cwd,path)).toString('base64')]));
 const html=applicationHtml(Object.fromEntries(Object.entries(fragments).map(([key])=>[key,map.steps[key]?.nodeId??key])),fragments,runtimeMap);
 for(const m of html.matchAll(/<script>([\s\S]*?)<\/script>/g))new Script(m[1]);
 copyFileSync(target,join(cwd,output));
 writeFileSync(join(cwd,'Prototype.html'),html);
 writeFileSync(join(cwd,'prototype-map.json'),JSON.stringify(map,null,2)+'\n');
 await exportModules(target);
 await exec('magick',['montage',...tasks.map(([,rec])=>join(cwd,rec.preview)),'-tile','9x6','-geometry','142x308+5+5','-background','#e5e8e1',join(cwd,'previews','AgriConnect-v1-contact-sheet.png')],{cwd});
 console.log(tasks.length+' screens, '+previewStates.length+' states, six editable module files');
}finally{rmSync(temp,{recursive:true,force:true});}
