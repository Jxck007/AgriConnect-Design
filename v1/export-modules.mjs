import {execFile} from 'node:child_process';
import {promisify} from 'node:util';
import {mkdirSync} from 'node:fs';
import {fileURLToPath} from 'node:url';
import {join} from 'node:path';
import {groups} from './catalog.mjs';
const cwd=fileURLToPath(new URL('..',import.meta.url));
const exec=promisify(execFile);
export async function exportModules(source=join(cwd,'AgriConnect-Prototype-v1.fig')){
 const folder=join(cwd,'modules');
 mkdirSync(folder,{recursive:true});
 const names=['Onboarding',...Object.keys(groups)];
 for(let i=0;i<names.length;i+=3)await Promise.all(names.slice(i,i+3).map(async name=>{
  const code=`
    const name=${JSON.stringify(name)};
    await figma.loadAllPagesAsync?.();
    const all=[...figma.root.children];
    const keep=p=>p.name==='Components & states'||(name==='Onboarding'?(p.name==='Benchmark screens'||p.name.startsWith('Phase 2')):p.name.endsWith(' · '+name));
    if(name!=='Onboarding'){
      const auth=all.find(p=>p.name.startsWith('Phase 2 ·'));
      const lib=all.find(p=>p.name==='Components & states');
      const field=auth.findOne(n=>n.type==='COMPONENT_SET'&&n.name==='Input / Onboarding');
      if(field){lib.appendChild(field);field.x=20;field.y=760;}
      figma.currentPage=all.find(p=>p.name.endsWith(' · '+name));
    }else figma.currentPage=all.find(p=>p.name.startsWith('Phase 2 ·'));
    for(const p of all)if(!keep(p))p.remove();
    return {pages:figma.root.children.map(p=>p.name)};`;
  const r=await exec('openpencil',['eval',source,'-c',code,'-o',join(folder,'AgriConnect-'+name+'.fig')],{cwd,maxBuffer:5*1024*1024});
  const pages=JSON.parse(r.stdout).pages;
  if(!pages.some(p=>p.endsWith(' · '+name)||name==='Onboarding'&&p.startsWith('Phase 2 ·')))throw Error('Module page missing: '+name);
 }));
}
if(process.argv[1]===fileURLToPath(import.meta.url))await exportModules();
