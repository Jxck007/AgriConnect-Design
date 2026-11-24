import {readFileSync, writeFileSync, mkdtempSync, rmSync, mkdirSync, copyFileSync} from 'node:fs';
import {spawnSync, execFile} from 'node:child_process';
import {promisify} from 'node:util';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {fileURLToPath} from 'node:url';
import {steps} from './onboarding-data.mjs';
import {assemblePrototype} from './prototype.mjs';

const cwd=fileURLToPath(new URL('.',import.meta.url));
const temp=mkdtempSync(join(tmpdir(),'agri-phase2-'));
const call=promisify(execFile);
const cli=(...args)=>call('openpencil',args,{cwd,maxBuffer:5*1024*1024});
const read=name=>readFileSync(join(cwd,name),'utf8');
const finalName='AgriConnect-Onboarding.fig';
const seed=read('design.js');
const segment=(a,b)=>seed.slice(seed.indexOf(a),seed.indexOf(b));
const helpers=segment('const color =','const unit =')+segment('function txt(','const decode=')+
  segment('const glyphs=','const padded =')+
  segment('function illustrated(','function wordmark(')+
  segment('function content(','function chip(');
const script='const steps='+JSON.stringify(steps)+';\ntry {\n'+helpers+read('onboarding-design.js')+'\n} catch(error){return {error:String(error),stack:error.stack};}';
try{
 const scriptFile=join(temp,'script.js');
 writeFileSync(scriptFile,script);
 const staged=join(temp,finalName);
 const result=spawnSync('openpencil',['eval','AgriConnect.fig','--stdin','-o',staged],{
  cwd,encoding:'utf8',maxBuffer:5*1024*1024, stdio:[(await import('node:fs')).openSync(scriptFile,'r'),'pipe','pipe']
 });
 if(result.status!==0)throw Error(result.stderr||result.error);
 const records=JSON.parse(result.stdout);
 if(records.error)throw Error(records.stack??records.error);
 const old=read('Prototype.html');
 const oldMap=old.match(/const controls = (\{[^\n]+\});/)?.[1]??old.match(/const map = (\{[^\n]+\});/)?.[1];
 if(!oldMap)throw Error('Could not read existing prototype controls.');
 const previous=JSON.parse(oldMap);
 const original=previous.controls??previous;
 const baseKeys=['welcome','language','preference','preference-1','preference-2','marketplace','bidding'];
 const fragments=Object.fromEntries([...old.matchAll(/<section class="screen" data-view="([^"]+)"[^>]*>([\s\S]*?)<\/section>/g)]
   .filter(m=>baseKeys.includes(m[1])).map(m=>[m[1],m[2]]));
 if(Object.keys(fragments).length!==baseKeys.length)throw Error('Benchmark fragments could not be recovered.');
 const map={entry:'welcome',steps:{},controls:{},selectionTargets:{'0':'preference','1':'preference-1','2':'preference-2'},
  browserActions:{sample:'@sample',resend:'@resend',upload:'@upload',reviewCounter:'review',composeCounter:'counter'},
  previewRoutes:{correctionDocumentReturn:'review',reviewFieldReturn:'review',marketFromIntroductionReturn:'introduction'}};
 for(const key of baseKeys){
  map.controls[key]=original[key].map(c=>key.startsWith('preference')&&c.label==='Continue'?{...c,aim:'introduction'}:c);
 }
 const recordsList=Object.entries(records);
 const previewDir=join(cwd,'previews','onboarding');
 mkdirSync(previewDir,{recursive:true});
 for(let start=0;start<recordsList.length;start+=3){
  await Promise.all(recordsList.slice(start,start+3).map(async ([key,r],offset)=>{
   const html=join(temp,key+'.html'),png=join(temp,key+'.png');
   await cli('export',staged,'--node',r.id,'-s','2','-o',png);
   await cli('export',staged,'--node',r.id,'-f','html','-o',html);
   const ordinal=String(start+offset+4).padStart(2,'0');
   map.steps[key]={...steps[key],nodeId:r.id,slots:r.slots,preview:'previews/onboarding/'+ordinal+'-'+key+'.png'};
   map.controls[key]=r.controls;
   fragments[key]=readFileSync(html,'utf8');
  }));
 }
 // Keep the review and inspection order independent of exporter timing.
 const views=Object.fromEntries([...baseKeys,...Object.keys(steps)].map(k=>[k,map.steps[k]?.nodeId??k]));
 for(const [key,list] of Object.entries(map.controls)){
  for(const c of list){
   if(!fragments[key].includes('data-open-pencil-node-id="'+c.id+'"'))throw Error('Missing control '+key+' / '+c.label);
   if(c.aim&&!views[c.aim]&&!Object.values(map.browserActions).includes(c.aim))throw Error('Missing route '+c.aim);
  }
 }
 for(const [key,s] of Object.entries(map.steps))for(const id of Object.values(s.slots))
  if(!fragments[key].includes('data-open-pencil-node-id="'+id+'"'))throw Error('Missing input slot '+key+'/'+id);
 copyFileSync(staged,join(cwd,finalName));
 for(const [key,s] of Object.entries(map.steps))copyFileSync(join(temp,key+'.png'),join(cwd,s.preview));
 writeFileSync(join(cwd,'prototype-map.json'),JSON.stringify(map,null,2)+'\n');
 writeFileSync(join(cwd,'Prototype.html'),assemblePrototype(views,map.controls,fragments,map));
 console.log(Object.keys(steps).length+' onboarding views exported');
}finally{rmSync(temp,{recursive:true,force:true});}
