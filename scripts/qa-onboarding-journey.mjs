import {pathToFileURL} from 'node:url';
import assert from 'node:assert/strict';

const {chromium}=await import(process.env.AGRI_PLAYWRIGHT||'playwright');
const url=process.env.AGRI_PROTOTYPE_URL||pathToFileURL(new URL('../candidates/release-review/Prototype.html',import.meta.url).pathname).href;
const browser=await chromium.launch({headless:true,executablePath:process.env.AGRI_CHROMIUM||undefined,chromiumSandbox:true});
const page=await browser.newPage({viewport:{width:390,height:844}});
const view=key=>page.locator(`[data-view="${key}"]`);
const click=(key,name)=>view(key).getByRole('button',{name,exact:true}).click();
const labels={1:'Trading preference',2:'Mobile verification',3:'Verify your mobile',4:'Business and location',5:'Identity verification',6:'Bank details',7:'Review and submit',8:'Verification status'};
const assertStep=async(key,step)=>assert.equal(await view(key).locator('[role="progressbar"]').getAttribute('aria-valuetext'),`Step ${step} of 8: ${labels[step]}`);

try{
  const errors=[];page.on('pageerror',error=>errors.push(error.message));
  await page.goto(url);await page.evaluate(()=>localStorage.clear());await page.reload();
  await click('welcome','Get started');await click('language','Continue');assert.equal(await view('preference').isVisible(),true);
  await assertStep('preference',1);
  await view('preference').getByRole('radio').nth(1).click();
  const roleImages=await view('preference').locator('.role-card-image').evaluateAll(images=>images.map(image=>({src:image.currentSrc,width:image.naturalWidth})));
  assert.ok(roleImages.every(image=>image.src&&image.width>0),'role choices should use the approved TAVI imagery');
  await click('preference','Continue');assert.equal(await view('mobile').isVisible(),true);await assertStep('mobile',2);
  await click('mobile','Send code');await page.waitForTimeout(1600);await page.locator('.sms-use').click();await assertStep('otp',3);
  await click('otp','Verify code');await page.waitForTimeout(800);assert.equal(await view('business').isVisible(),true);await assertStep('business',4);

  const name=view('business').getByRole('textbox',{name:'Trading name'});
  await name.fill('');await click('business','Continue');assert.match(await view('business').innerText(),/Check your trading name/);
  await name.fill('Demo Orchard');
  await view('business').getByRole('textbox',{name:'Trading area'}).fill('');
  await click('business','Continue');assert.equal(await view('identity').isVisible(),true);await assertStep('identity',5);
  await view('identity').getByRole('textbox',{name:'PAN',exact:true}).fill('ABCDE1234F');
  await click('identity','Continue');assert.match(await view('identity').innerText(),/Choose a document/);
  await click('identity','Choose document');await page.getByRole('button',{name:'aadhaar-front.pdf · 248 KB'}).click();
  await page.getByRole('button',{name:'Attach file'}).click();await page.waitForTimeout(2000);await click('identity','Continue');
  assert.equal(await view('bank').isVisible(),true);await assertStep('bank',6);await view('bank').getByLabel('Account number').fill('9876543210');
  await click('bank','Back');assert.equal(await view('identity').isVisible(),true);assert.equal(await view('identity').getByRole('textbox',{name:'PAN',exact:true}).inputValue(),'ABCDE1234F');assert.match(await view('identity').innerText(),/aadhaar-front.pdf/);
  await click('identity','Back');assert.equal(await name.inputValue(),'Demo Orchard');await click('business','Continue');
  await click('identity','Continue');assert.equal(await view('bank').getByLabel('Account number').inputValue(),'9876543210');
  await click('bank','Continue');assert.equal(await view('review').isVisible(),true);await assertStep('review',7);
  assert.match(await view('review').innerText(),/aadhaar-front.pdf/);assert.match(await view('review').innerText(),/Demo Orchard/);
  assert.match(await view('review').innerText(),/3210/);await click('review','Edit Identity');
  assert.equal(await view('identity').getByRole('textbox',{name:'PAN',exact:true}).inputValue(),'ABCDE1234F');
  await click('identity','Continue');assert.equal(await view('review').isVisible(),true);
  await click('review','Submit for verification');await page.getByRole('button',{name:'Submit',exact:true}).click();
  await page.waitForTimeout(800);assert.equal(await view('pending').isVisible(),true);await assertStep('pending',8);
  await page.waitForTimeout(4000);assert.equal(await view('approved').isVisible(),true);
  assert.match(await view('approved').innerText(),/Sell produce/);assert.deepEqual(errors,[]);
  console.log('PASS onboarding: role images → mobile OTP → business/address with optional trading area → PAN and Aadhaar → bank → review → verified.');
}finally{await browser.close();}
