import {pathToFileURL} from 'node:url';
import {mkdirSync,writeFileSync,readFileSync} from 'node:fs';

const {chromium}=await import(process.env.AGRI_PLAYWRIGHT||'playwright');
const url=process.env.AGRI_PROTOTYPE_URL||pathToFileURL(new URL('../candidates/product-refinement/Prototype.html',import.meta.url).pathname).href;
const map=JSON.parse(readFileSync(new URL('../prototype-map.json',import.meta.url)));
const keys=[...new Set(['welcome','language','preference','introduction','location',...Object.keys(map.steps)])];
const folder=process.env.AGRI_SCREENSHOTS||'/tmp/agri-screen-matrix';mkdirSync(folder,{recursive:true});
const browser=await chromium.launch({headless:true,executablePath:process.env.AGRI_CHROMIUM||undefined,chromiumSandbox:true});
const results=[];

try{
  for(const [width,height] of [[360,800],[390,844],[430,932],[360,560]]){
    const page=await browser.newPage({viewport:{width,height},reducedMotion:'reduce'});await page.goto(url);
    for(const key of keys){
      const errors=[];const onerror=error=>errors.push(error.message);page.on('pageerror',onerror);
      await page.evaluate(view=>window.agriOnboarding(view),key);
      if(width===360&&height===560&&key==='business'){
        await page.getByRole('textbox',{name:'Trading name'}).focus();await page.waitForTimeout(100);
      }
      const data=await page.evaluate(()=>{
        const screen=document.querySelector('.screen:not([hidden])');
        const controls=[...screen.querySelectorAll('[role=button],[role=radio],button,input,select')].filter(node=>node.getClientRects().length);
        const viewport=window.visualViewport;
        const active=screen.contains(document.activeElement)&&document.activeElement.matches('input,select,textarea')?document.activeElement:null;
        const rect=active?.getBoundingClientRect();
        return {view:screen?.dataset.view,overflow:document.documentElement.scrollWidth>innerWidth,
          focusedControlObscured:Boolean(rect&&rect.bottom>(viewport?.offsetTop??0)+(viewport?.height??innerHeight)-16),
          small:controls.filter(node=>{const box=node.getBoundingClientRect();return box.width<48||box.height<48}).map(node=>node.getAttribute('aria-label')||node.textContent.trim().slice(0,40)),
          unnamed:controls.filter(node=>!(node.getAttribute('aria-label')||node.textContent.trim()||node.labels?.length)).map(node=>node.outerHTML.slice(0,80))};
      });
      page.removeListener('pageerror',onerror);
      await page.screenshot({path:`${folder}/${width}x${height}-onboarding-${key}.png`,fullPage:true});
      results.push({width,height,key,...data,errors});
    }
    await page.close();
  }
}finally{await browser.close();}

writeFileSync(`${folder}/onboarding-results.json`,JSON.stringify(results,null,2));
const failed=results.filter(item=>item.key!==item.view||item.overflow||item.focusedControlObscured||item.small.length||item.unnamed.length||item.errors.length);
console.log(JSON.stringify({screens:results.length,failed:failed.length,examples:failed.slice(0,12)},null,2));
if(failed.length)process.exitCode=1;
