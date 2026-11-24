import {readFileSync, openSync, closeSync, mkdtempSync, writeFileSync, rmSync, existsSync} from 'node:fs';
import {spawnSync} from 'node:child_process';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {fileURLToPath} from 'node:url';
import {assemblePrototype} from './prototype.mjs';

const workspace = fileURLToPath(new URL('.', import.meta.url));
if(existsSync(join(workspace,'prototype-map.json'))&&JSON.parse(readFileSync(join(workspace,'prototype-map.json'),'utf8')).app){
  await import('./v1/build.mjs');
  process.exit(0);
}
if(existsSync(join(workspace,'prototype-map.json'))){
  throw new Error('The approved benchmark is the seed for Phase 2. Run build-onboarding.mjs to regenerate the onboarding exports.');
}
const temp = mkdtempSync(join(tmpdir(), 'agriconnect-build-'));
const run = (args, input) => {
  const script = input ? join(temp, 'eval.js') : null;
  if (script) writeFileSync(script,input);
  const stdin = script ? openSync(script,'r') : 'ignore';
  const result = spawnSync('openpencil', args, {cwd:workspace, stdio:[stdin,'pipe','pipe'], encoding:'utf8', maxBuffer:4*1024*1024});
  if (script) closeSync(stdin);
  if (result.status !== 0) throw new Error(result.stderr || result.stdout || result.error || ('OpenPencil stopped: '+result.signal+' '+result.status));
  return result.stdout;
};

try {
  const seed = join(temp, 'seed.html');
  writeFileSync(seed, '<!doctype html><html><body><main></main></body></html>');
  const blank = join(temp, 'blank.fig');
  run(['import', seed, '--no-icon-names', '-o', blank]);
  const photos = ['mango-market.jpg', 'nashik-tomatoes.jpg'].map(name =>
    readFileSync(join(workspace, 'assets', name)).toString('base64'));
  const plugin = readFileSync(join(workspace, 'design.js'), 'utf8');
  const result = JSON.parse(run(['eval', blank, '--stdin', '-o', 'AgriConnect.fig'],
    'const photos = '+JSON.stringify(photos)+';\n'+ 'try {\n' + plugin + '\n} catch (error) { return {error:String(error), stack:error?.stack}; }'));
  if(result.error)throw new Error(result.stack??result.error);
  for (const [slug, id] of Object.entries(result.screens)) {
    run(['export', 'AgriConnect.fig', '--node', id, '-s', '2', '-o', 'previews/'+slug+'.png']);
  }
  const fragments = {};
  for (const [view,id] of Object.entries(result.views)) {
    const path=join(temp,view+'.html');
    run(['export','AgriConnect.fig','--node',id,'-f','html','-o',path]);
    fragments[view]=readFileSync(path,'utf8');
  }
  writeFileSync(join(workspace,'Prototype.html'),assemblePrototype(result.views,result.controls,fragments));
  console.log(JSON.stringify({screens:result.screens,heading:result.heading,variables:result.variables}));
} finally {
  rmSync(temp,{recursive:true,force:true});
}
