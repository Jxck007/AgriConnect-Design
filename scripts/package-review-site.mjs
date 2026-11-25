import {existsSync, mkdirSync, readFileSync, writeFileSync} from 'node:fs';
import {basename, join, resolve} from 'node:path';
import {fileURLToPath} from 'node:url';

const root=resolve(fileURLToPath(new URL('..',import.meta.url)));
const source=join(root,'candidates/release-review');
const output=resolve(process.argv[2]??'/tmp/agriconnect-review-site');
if(basename(output)!=='agriconnect-review-site')throw new Error('Output directory must be named agriconnect-review-site.');
function currentRevision(){
  if(process.env.GITHUB_SHA)return process.env.GITHUB_SHA;
  let gitDir=join(root,'.git');
  try{
    const pointer=readFileSync(gitDir,'utf8').trim().match(/^gitdir:\s*(.+)$/);
    if(pointer)gitDir=resolve(root,pointer[1]);
    const head=readFileSync(join(gitDir,'HEAD'),'utf8').trim();
    if(/^[a-f0-9]{40}$/.test(head))return head;
    const ref=head.match(/^ref:\s*(.+)$/)?.[1];
    if(ref)return readFileSync(join(gitDir,ref),'utf8').trim();
  }catch{}
  throw new Error('Provide GITHUB_SHA or run packaging from a readable Git checkout.');
}
const revision=currentRevision();
if(!/^[a-f0-9]{40}$/.test(revision))throw new Error('Build revision must be a full 40-character Git SHA.');

// Never replace a previous review package (including a running local review
// server's files). CI passes a fresh runner-temp directory for each run.
if(existsSync(output))throw new Error(`Refusing to overwrite existing package directory: ${output}`);
// Keep it lean: the prototype embeds its CSS, JavaScript, fonts and artwork.
mkdirSync(output,{recursive:true});
for(const [input,name] of [['Prototype.html','Prototype.html'],['Review-index.html','Review-index.html'],['Review-index.html','index.html']]){
  const html=readFileSync(join(source,input),'utf8');
  if(!html.includes('<head'))throw new Error(`${input} has no head element.`);
  const stamped=html.replace(/<head([^>]*)>/i,`<head$1>\n<meta name="agriconnect-build-revision" content="${revision}">`);
  writeFileSync(join(output,name),stamped);
}
writeFileSync(join(output,'_headers'),`/*\n  X-Content-Type-Options: nosniff\n  Referrer-Policy: no-referrer\n  X-Robots-Tag: noindex, nofollow, noarchive\n  Permissions-Policy: camera=(), microphone=(), geolocation=()\n`);

const index=readFileSync(join(output,'index.html'),'utf8');
const prototype=readFileSync(join(output,'Prototype.html'),'utf8');
if(!index.includes('Prototype.html?review='))throw new Error('Review index route links are missing.');
for(const html of [index,prototype]){
  const attrs=[...html.matchAll(/(?:src|href)=["']([^"']+)["']/gi)].map(m=>m[1]);
  const missing=attrs.filter(value=>/^(?:\.\/|\.\.\/|\/)?[\w.-]+\.(?:css|js|png|jpe?g|webp|svg|woff2?)(?:[?#].*)?$/i.test(value));
  if(missing.length)throw new Error(`Unbundled relative assets found: ${missing.join(', ')}`);
  if(!html.includes(`name="agriconnect-build-revision" content="${revision}"`))throw new Error('Build revision stamp is missing.');
}
console.log(`Prepared private review bundle: ${output}; revision=${revision}; files=index.html, Review-index.html, Prototype.html, _headers`);
