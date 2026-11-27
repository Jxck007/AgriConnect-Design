import {pathToFileURL} from 'node:url';
import assert from 'node:assert/strict';
const {chromium}=await import(process.env.AGRI_PLAYWRIGHT||'playwright');
const url=process.env.AGRI_PROTOTYPE_URL||pathToFileURL(new URL('../candidates/release-review/Prototype.html',import.meta.url).pathname).href;
const browser=await chromium.launch({headless:true,executablePath:process.env.AGRI_CHROMIUM||undefined,chromiumSandbox:true});
try{
  const page=await browser.newPage({viewport:{width:390,height:844}});await page.goto(url);
  await page.evaluate(()=>window.agriOnboarding('pan'));
  const identity=page.locator('[data-view="identity"]');
  await identity.getByRole('textbox',{name:'PAN',exact:true}).fill('ABCDE1234F');
  await identity.getByRole('button',{name:'Continue'}).click();
  assert.match(await identity.innerText(),/Choose a document/);
  await identity.getByRole('button',{name:'Choose document'}).click();
  await page.getByRole('button',{name:'aadhaar-front.pdf · 248 KB'}).click();
  await page.getByRole('button',{name:'Attach file'}).click();await page.waitForTimeout(2100);
  assert.match(await identity.innerText(),/aadhaar-front.pdf/);
  await identity.getByRole('button',{name:'Continue'}).click();
  const bank=page.locator('[data-view="bank"]');assert.equal(await bank.isVisible(),true);
  await bank.locator('[aria-label="Back"]').click();assert.equal(await identity.isVisible(),true);
  assert.equal(await identity.getByRole('textbox',{name:'PAN',exact:true}).inputValue(),'ABCDE1234F');
  assert.match(await identity.innerText(),/aadhaar-front.pdf/);
  console.log('PASS combined PAN/Aadhaar upload, validation and back preservation');
}finally{await browser.close()}
