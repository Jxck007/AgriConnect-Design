import {pathToFileURL} from 'node:url';
import assert from 'node:assert/strict';

const {chromium}=await import(process.env.AGRI_PLAYWRIGHT||'playwright');
const url=process.env.AGRI_PROTOTYPE_URL||pathToFileURL(new URL('../candidates/release-review/Prototype.html',import.meta.url).pathname).href;
const browser=await chromium.launch({headless:true,executablePath:process.env.AGRI_CHROMIUM||undefined,chromiumSandbox:true});
const page=await browser.newPage({viewport:{width:390,height:844}});
const view=key=>page.locator(`[data-view="${key}"]`);
const click=(key,name)=>view(key).getByRole('button',{name,exact:true}).click();
const assertStep=async(key,step)=>assert.equal(await view(key).locator('[role="progressbar"]').getAttribute('aria-valuetext'),`Step ${step} of 10: ${({1:'Trading preference',2:'Your trading area',3:'Mobile verification',4:'Verify your mobile',5:'Business details',6:'PAN verification',7:'Aadhaar verification',8:'Bank details',9:'Review and submit',10:'Verification status'})[step]}`);

try{
  const errors=[];page.on('pageerror',error=>errors.push(error.message));
  await page.goto(url);await page.evaluate(()=>localStorage.clear());await page.reload();
  await click('welcome','Get started');
  await click('language','Continue');assert.equal(await view('preference').isVisible(),true);
  await assertStep('preference',1);
  await view('preference').getByRole('radio').nth(1).click();assert.equal(await view('preference-1').isVisible(),true);
  await assertStep('preference-1',1);await click('preference-1','Continue');assert.equal(await view('location').isVisible(),true);await assertStep('location',2);
  await view('location').getByRole('textbox',{name:/Village, town or district/}).fill('Ratnagiri, Maharashtra');
  await click('location','Continue');assert.equal(await view('mobile').isVisible(),true);await assertStep('mobile',3);
  await click('mobile','Send code');await page.waitForTimeout(1600);await page.locator('.sms-use').click();await assertStep('otp',4);
  await click('otp','Verify code');await page.waitForTimeout(800);assert.equal(await view('business').isVisible(),true);await assertStep('business',5);

  const name=view('business').getByRole('textbox',{name:'Trading name'});
  await name.fill('');await click('business','Continue');assert.match(await view('business').innerText(),/Check your trading name/);
  await name.fill('Demo Orchard');await click('business','Continue');assert.equal(await view('pan').isVisible(),true);await assertStep('pan',6);
  await view('pan').getByRole('textbox',{name:'PAN',exact:true}).fill('ABCDE1234F');
  await click('pan','Continue');assert.equal(await view('aadhaar').isVisible(),true);await assertStep('aadhaar',7);
  await click('aadhaar','Continue');assert.match(await view('aadhaar').innerText(),/Choose a document/);
  await click('aadhaar','Choose document');await page.getByRole('button',{name:'aadhaar-front.pdf · 248 KB'}).click();
  await page.getByRole('button',{name:'Attach file'}).click();await page.waitForTimeout(2000);await click('aadhaar','Continue');
  assert.equal(await view('bank').isVisible(),true);await assertStep('bank',8);await view('bank').getByLabel('Account number').fill('9876543210');
  await click('bank','Back');assert.equal(await view('aadhaar').isVisible(),true);await click('aadhaar','Back');
  assert.equal(await view('pan').getByRole('textbox',{name:'PAN',exact:true}).inputValue(),'ABCDE1234F');
  await click('pan','Back');assert.equal(await name.inputValue(),'Demo Orchard');await click('business','Continue');
  await click('pan','Continue');await click('aadhaar','Continue');assert.equal(await view('bank').getByLabel('Account number').inputValue(),'9876543210');
  await click('bank','Continue');assert.equal(await view('review').isVisible(),true);await assertStep('review',9);
  assert.match(await view('review').innerText(),/aadhaar-front.pdf/);assert.match(await view('review').innerText(),/Demo Orchard/);
  assert.match(await view('review').innerText(),/3210/);await click('review','Edit Business');
  assert.equal(await name.inputValue(),'Demo Orchard');await name.fill('Demo Valley');await click('business','Continue');
  assert.equal(await view('review').isVisible(),true);assert.match(await view('review').innerText(),/Demo Valley/);
  await click('review','Edit Mobile');await click('mobile','Send code');await page.waitForTimeout(1600);
  await page.locator('.sms-use').click();await page.evaluate(()=>window.agriSession=()=>({returning:true}));
  await click('otp','Verify code');await page.waitForTimeout(800);assert.equal(await view('review').isVisible(),true);
  await click('review','Submit for verification');await page.getByRole('button',{name:'Submit',exact:true}).click();
  await page.waitForTimeout(800);assert.equal(await view('pending').isVisible(),true);await assertStep('pending',10);
  await page.waitForTimeout(4000);assert.equal(await view('approved').isVisible(),true);
  assert.match(await view('approved').innerText(),/Sell produce/);assert.deepEqual(errors,[]);
  console.log('PASS full onboarding: language → role → optional area → mobile OTP → business → identity → bank → review → verified; includes validation, resume and back preservation.');
}finally{await browser.close();}
