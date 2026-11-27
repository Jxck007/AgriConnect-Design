import {pathToFileURL} from 'node:url';
import assert from 'node:assert/strict';

const {chromium}=await import(process.env.AGRI_PLAYWRIGHT||'playwright');
const url=process.env.AGRI_PROTOTYPE_URL||pathToFileURL(new URL('../candidates/release-review/Prototype.html',import.meta.url).pathname).href;
const browser=await chromium.launch({headless:true,executablePath:process.env.AGRI_CHROMIUM||undefined,chromiumSandbox:true});
const page=await browser.newPage({viewport:{width:390,height:844}});
const view=key=>page.locator(`[data-view="${key}"]`);
const click=(key,name)=>view(key).getByRole('button',{name,exact:true}).click();

try{
  await page.goto(url);await page.evaluate(()=>window.agriOnboarding('aadhaar'));
  await click('identity','Choose document');
  await page.getByRole('button',{name:'aadhaar-photo.jpg · 1.2 MB'}).click();
  await page.getByRole('button',{name:'Attach file'}).click();await page.waitForTimeout(2000);
  await click('identity','Continue');await click('bank','Continue');
  await click('review','Submit for verification');await page.getByRole('button',{name:'Submit',exact:true}).click();
  await page.waitForTimeout(5000);assert.equal(await view('correction').isVisible(),true);
  await click('correction','Replace document');assert.equal(await view('identity').isVisible(),true);
  await click('identity','Replace document');
  await page.getByRole('button',{name:'aadhaar-front.pdf · 248 KB'}).click();
  await page.getByRole('button',{name:'Attach file'}).click();await page.waitForTimeout(2000);
  await click('identity','Continue');assert.equal(await view('review').isVisible(),true);
  assert.match(await view('review').innerText(),/aadhaar-front.pdf/);
  console.log('PASS unreadable-document correction and replacement recovery');
}finally{await browser.close();}
