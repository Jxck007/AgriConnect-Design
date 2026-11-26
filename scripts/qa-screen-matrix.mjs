import {pathToFileURL} from 'node:url';
import {mkdirSync,writeFileSync} from 'node:fs';
import {groups} from '../v1/catalog.mjs';
import {tradeModel} from '../v1/trade-model.mjs';
const {chromium}=await import(process.env.AGRI_PLAYWRIGHT||'playwright');
const url=process.env.AGRI_PROTOTYPE_URL||pathToFileURL(new URL('../candidates/product-refinement/Prototype.html',import.meta.url).pathname).href;
const folder=process.env.AGRI_SCREENSHOTS||'/tmp/agri-screen-matrix';mkdirSync(folder,{recursive:true});
const browser=await chromium.launch({headless:true,executablePath:process.env.AGRI_CHROMIUM||undefined,chromiumSandbox:true});
const results=[];const model=tradeModel();
try{for(const [w,h] of [[360,800],[390,844],[430,932]]){const page=await browser.newPage({viewport:{width:w,height:h},reducedMotion:'reduce'});await page.goto(url);
for(const [group,routes] of Object.entries(groups))for(const key of Object.keys(routes)){
 const state=model.fresh();state.verified=true;state.returning=true;state.role=group==='Grower'?'Grower':'Buyer';state.route=key;
 const bid=model.bid(state,'M01',100,48);state.selected=bid.id;state.selectedLot='M01';state.counterRate=50;state.draft={name:'Alphonso mangoes',region:'Ratnagiri',stock:500,ask:55,notes:'Whole fruit',quantity:100,rate:48,paymentAmount:600};
 state.deals.push({id:bid.id,lot:'M01',quantity:100,rate:48,at:Date.now(),confirmedAt:Date.now()-1,remaining:400,unlocked:true});
 await page.evaluate(s=>localStorage.setItem('agriconnect-v1',JSON.stringify(s)),state);const errors=[];const onerror=e=>errors.push(e.message);page.on('pageerror',onerror);await page.reload();
 const data=await page.evaluate(()=>{const shell=document.querySelector('#trade-app');const visible=[...shell.querySelectorAll('button,input,select')].filter(n=>n.getClientRects().length);return {heading:shell.querySelector('h1')?.textContent,overflow:document.documentElement.scrollWidth>innerWidth,small:visible.filter(n=>{let r=n.getBoundingClientRect();return r.width<48||r.height<48}).map(n=>n.textContent||n.name),unnamed:visible.filter(n=>!(n.getAttribute('aria-label')||n.textContent.trim()||n.labels?.length)).map(n=>n.outerHTML.slice(0,100))};});page.removeListener('pageerror',onerror);
 await page.screenshot({path:`${folder}/${w}-${key}.png`});results.push({width:w,key,...data,errors});}
 await page.close();}}finally{await browser.close()}
writeFileSync(`${folder}/results.json`,JSON.stringify(results,null,2));const failed=results.filter(x=>x.overflow||x.small.length||x.unnamed.length||x.errors.length||!x.heading);console.log(JSON.stringify({screens:results.length,failed:failed.length,examples:failed.slice(0,12)},null,2));if(failed.length)process.exitCode=1;
