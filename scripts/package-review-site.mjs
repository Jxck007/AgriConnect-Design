import {mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync, copyFileSync} from 'node:fs';
import {basename, join, resolve} from 'node:path';
import {fileURLToPath} from 'node:url';

const root=resolve(fileURLToPath(new URL('..',import.meta.url)));
const source=join(root,'candidates/release-review');
const output=resolve(process.argv[2]??'/tmp/agriconnect-review-site');
if(basename(output)!=='agriconnect-review-site')throw new Error('Output directory must be named agriconnect-review-site.');
rmSync(output,{recursive:true,force:true});mkdirSync(output,{recursive:true});
for(const file of ['Prototype.html','Review-index.html','feedback-test-results.json'])copyFileSync(join(source,file),join(output,file));
const screenshots=join(output,'screenshots/feedback');mkdirSync(screenshots,{recursive:true});
for(const file of readdirSync(join(source,'screenshots/feedback')).filter(name=>name.endsWith('.png')))copyFileSync(join(source,'screenshots/feedback',file),join(screenshots,file));
writeFileSync(join(output,'_headers'),`/*\n  X-Content-Type-Options: nosniff\n  Referrer-Policy: no-referrer\n  X-Robots-Tag: noindex, nofollow, noarchive\n`);
const index=readFileSync(join(output,'Review-index.html'),'utf8');
if(!index.includes('Prototype.html?review='))throw new Error('Review index route links are missing.');
console.log(`Prepared private-review deployment bundle: ${output} (${readdirSync(output).join(', ')})`);
