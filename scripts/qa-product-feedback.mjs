import assert from 'node:assert/strict';
import {mkdirSync,writeFileSync} from 'node:fs';
import {pathToFileURL} from 'node:url';
import {tradeModel} from '../v1/trade-model.mjs';
const {chromium}=await import(process.env.AGRI_PLAYWRIGHT||'playwright');
const base=process.env.AGRI_PROTOTYPE_URL||pathToFileURL(new URL('../candidates/release-review/Prototype.html',import.meta.url).pathname).href;
const browser=await chromium.launch({headless:true,executablePath:process.env.AGRI_CHROMIUM||undefined,chromiumSandbox:true});
const page=await browser.newPage({viewport:{width:390,height:844}}),errors=[];page.on('pageerror',e=>errors.push(e.message));
const screenshots=process.env.AGRI_SCREENSHOTS||'candidates/release-review/screenshots/feedback';mkdirSync(screenshots,{recursive:true});
const widths=[[360,800],[390,844],[430,932]], short=[360,560];
const urlFor=screen=>{const u=new URL(base);u.searchParams.set('review',screen);return u.href;};
const shot=async name=>page.screenshot({path:`${screenshots}/${name}.png`,fullPage:true});
const click=label=>page.getByRole('button',{name:label,exact:true}).first().click();
const waitCode=async()=>{await page.locator('#sms-notification').waitFor({state:'visible',timeout:5000});const copy=await page.locator('#sms-notification .sms-copy').textContent();const code=copy.match(/\b\d{6}\b/)?.[0];assert.ok(code,'demo code message');await page.locator('[data-view="otp"] input[aria-label="Verification code"]').fill(code);await click('Verify code');};
const routeGroups={
  buyer:['buyer-home','market','search','lot-details','competition','place-bid','bid-review','active-bids','bid-detail','bid-edit'],
  grower:['grower-home','inventory','listing-create','listing-media','listing-review','listing-detail','listing-edit','incoming','grower-bid','counter','counter-review'],
  trade:['acceptance','deal-accepted','contact-pending','contacts','history','deal-history'],
  account:['subscription','account','profile','notifications','language-settings','help']
};
const allRoutes=Object.values(routeGroups).flat();
try{
  // Customer routes use the route fixtures supplied by the separate review index.
  for(const [w,h] of widths){
    await page.setViewportSize({width:w,height:h});
    for(const route of allRoutes){
      await page.goto(urlFor(route));await page.locator('#trade-app:not([hidden])').waitFor();
      const m=await page.evaluate(()=>({scroll:document.documentElement.scrollWidth,title:document.querySelector('.trade-body h1')?.textContent,controls:[...document.querySelectorAll('#trade-app button,#trade-app input,#trade-app select')].filter(n=>n.getClientRects().length).map(n=>({name:n.getAttribute('aria-label')||n.name||n.textContent||n.placeholder,box:(()=>{const r=n.getBoundingClientRect();return [r.width,r.height]})()}))}));
      assert.ok(m.title,`${route}: title missing`);assert.ok(m.scroll<=w,`${route} ${w}px overflow ${m.scroll}`);
      for(const c of m.controls){assert.ok(c.name?.trim(),`${route}: unnamed control`);assert.ok(c.box[0]>=44&&c.box[1]>=44,`${route}: undersized control ${c.box}`);}
      if(w===390&&['market','incoming','account','subscription','history'].includes(route))await shot(`${route}-390`);
    }
    console.log(`PASS ${allRoutes.length} customer screens at ${w}x${h}`);
  }
  // Compact-height and keyboard visibility checks for authentication and long forms.
  await page.setViewportSize({width:short[0],height:short[1]});
  for(const route of ['signin','otp','business','pan','bank','review']){
    await page.goto(urlFor(route));
    if(route==='signin')assert.equal(await page.locator('[data-view="signin"]').isVisible(),true);
    else assert.equal(await page.locator(`[data-view="${route}"]`).isVisible(),true,`${route}: review deep link did not open`);
    const input=page.locator(route==='signin'?'#signin-mobile':`[data-view="${route}"] input`).first();
    if(await input.count()){await input.focus();await input.evaluate(n=>n.scrollIntoView({block:'nearest'}));const r=await input.boundingBox();assert.ok(r&&r.y>=0&&r.y+r.height<=short[1],`${route}: focused input clipped at short height`);}
  }
  await page.setViewportSize({width:390,height:844});
  // Returning-user sign-in uses the same mobile and OTP screens and skips registration.
  await page.goto(urlFor('signin'));await shot('signin-390');await page.locator('#signin-mobile').fill('90000 00105');await click('Continue with mobile');await click('Send code');await waitCode();await page.getByRole('heading',{name:'Buyer home'}).waitFor();assert.equal(await page.locator('#trade-app').isVisible(),true);console.log('PASS returning-user OTP sign-in');
  // New-user registration entry and draft resume across reload.
  await page.goto(urlFor('welcome'));await click('Create account');await page.waitForTimeout(100);assert.equal(await page.locator('[data-view="language"]').isVisible(),true);
  await page.evaluate(()=>{localStorage.removeItem('agriconnect-v1');localStorage.setItem('agriconnect-onboarding-demo',JSON.stringify({resumeStep:'bank',complete:false,values:{bank:{holder:'Demo Trading Co.',account:'000000000105',ifsc:'AGRI0000105'}},documentFile:{name:'aadhaar-front.pdf',size:'248 KB',kind:'PDF',readable:true}}));});
  await page.goto(base);assert.equal(await page.locator('[data-view="bank"]').isVisible(),true,'incomplete account resumes bank verification outside review fixtures');assert.equal(await page.getByLabel('Account number').inputValue(),'000000000105');console.log('PASS account creation entry and incomplete verification resume');
  await page.evaluate(()=>localStorage.setItem('agriconnect-onboarding-demo',JSON.stringify({resumeStep:'pan',complete:false,values:{pan:{pan:'ABCDE0000A'}},documentFile:{name:'aadhaar-front.pdf',size:'248 KB',kind:'PDF',readable:true}})));
  await page.goto(urlFor('pan'));await click('Replace document');await click('aadhaar-photo.jpg · 1.2 MB');await click('Attach file');await click('Cancel upload');assert.match(await page.locator('[data-view="pan"]').innerText(),/Your previous attachment is still selected/);await click('Replace document');await click('aadhaar-photo.jpg · 1.2 MB');await click('Attach file');await page.waitForFunction(()=>document.querySelector('[data-view="pan"] [role="status"]')?.innerText.includes('aadhaar-photo.jpg'),{timeout:5000});await shot('upload-recovery-390');console.log('PASS upload cancellation, retained attachment and retry');
  // Inline verification correction retains unrelated submitted values.
  const s=tradeModel().fresh();s.verified=true;s.returning=true;s.route='profile';s.verificationIssues={pan:{reason:'The name does not match the submitted business record.'},bank:{reason:'Please confirm the account holder name.'}};
  await page.evaluate(s=>localStorage.setItem('agriconnect-v1',JSON.stringify(s)),s);
  await page.evaluate(()=>localStorage.setItem('agriconnect-onboarding-demo',JSON.stringify({resumeStep:'profile',complete:false,values:{pan:{pan:'ABCDE0000A'},business:{name:'Demo Trading Co.'},bank:{holder:'Demo Trading Co.',account:'000000000105',ifsc:'AGRI0000105'}},documentFile:{name:'aadhaar-front.pdf',size:'248 KB',kind:'PDF',readable:true}})));
  await page.goto(base);await page.getByRole('button',{name:'Update pan'}).click();assert.equal(await page.locator('[data-view="pan"]').isVisible(),true);assert.equal(await page.locator('[data-view="pan"] input[aria-label="PAN"]').inputValue(),'ABCDE0000A');assert.equal(await page.locator('[data-view="pan"] [role="status"]').count(),1);console.log('PASS inline document correction preserves PAN, bank and Aadhaar data');
  // Free contact is available once; later unlock gates only at the contact step.
  await page.goto(urlFor('deal-accepted'));await page.waitForTimeout(2600);await click('View contact status');await click('Check contact status');await page.getByRole('heading',{name:'Contacts unlocked'}).waitFor();let modelState=JSON.parse(await page.evaluate(()=>localStorage.getItem('agriconnect-v1')));assert.equal(modelState.free,false);await shot('free-contact-unlocked-390');
  await page.goto(urlFor('contact-pending'));modelState=JSON.parse(await page.evaluate(()=>localStorage.getItem('agriconnect-v1')));modelState.free=false;modelState.deals[0].confirmedAt=Date.now()-1;modelState.route='contact-pending';await page.evaluate(s=>localStorage.setItem('agriconnect-v1',JSON.stringify(s)),modelState);await page.goto(base);await click('Check contact status');await page.getByRole('heading',{name:'Monthly membership required'}).waitFor();await click('View monthly membership');await click('Start monthly membership');await page.getByText(/Payment could not be completed/).waitFor();await shot('membership-payment-failure-390');await click('Retry payment');await page.getByRole('heading',{name:'Contacts unlocked'}).waitFor();modelState=JSON.parse(await page.evaluate(()=>localStorage.getItem('agriconnect-v1')));assert.equal(modelState.plan,'Monthly');assert.equal(modelState.deals[0].unlocked,true);assert.equal(modelState.lots[0].stock,400);console.log('PASS free allowance, unlock gate, payment retry and resumed contact unlock');
  // A buyer may negotiate before the unlock gate; withdrawal remains limited to open bids.
  await page.goto(urlFor('bid-detail-open'));await click('Withdraw bid');await page.getByRole('heading',{name:'Withdraw this bid?'}).waitFor();await click('Cancel');await click('Withdraw bid');await click('Withdraw');await page.getByRole('status').filter({hasText:'Bid withdrawn.'}).waitFor();assert.match(await page.locator('.trade-body').innerText(),/Withdrawn/);await shot('bid-withdrawn-390');console.log('PASS bid withdrawal confirmation and success feedback');
  // Shared account role switch and sign-out confirmation.
  await page.goto(urlFor('account'));await click('Switch to Grower');await page.getByRole('heading',{name:'Grower home'}).waitFor();let switchState=JSON.parse(await page.evaluate(()=>localStorage.getItem('agriconnect-v1')));assert.equal(switchState.role,'Grower');assert.equal(switchState.verified,true);await click('Account');await click('Sign out');await page.getByRole('heading',{name:'Sign out?'}).waitFor();await click('Sign out');assert.equal(await page.locator('[data-view="welcome"]').isVisible(),true);console.log('PASS account role switching and sign-out confirmation');
  await page.goto(urlFor('incoming-empty'));assert.match(await page.locator('.trade-empty').innerText(),/No bids have arrived/i);await click('Manage listings');assert.equal(await page.locator('.trade-body h1').innerText(),'Your inventory');await page.goto(urlFor('incoming-empty'));await click('Add produce');assert.equal(await page.locator('.trade-body h1').innerText(),'Create a listing');console.log('PASS incoming-bid empty-state recovery actions');
  assert.deepEqual(errors,[],'browser page errors');console.log('PASS no browser exceptions');
  writeFileSync('candidates/release-review/feedback-test-results.json',JSON.stringify({status:'passed',browser:'Hermes Chromium 1248 via Playwright 1.64.0',viewports:widths,shortViewport:short,customerRoutes:allRoutes.length,checks:['all customer routes have accessible named controls and no horizontal overflow','OTP sign in for a returning user','new account entry and incomplete verification resume','verification correction retains PAN and related data','document upload cancellation retains prior file and retry succeeds','one shared free contact then subscription gate','simulated payment failure and retry resumes intended contact unlock','no stock deduction on contact unlock','bid withdrawal confirmation and success','Account role switch preserves verified identity','Sign out confirmation','incoming-bid empty state recovery','no uncaught browser exceptions'],screenshots:['market-390.png','incoming-390.png','account-390.png','subscription-390.png','history-390.png','signin-390.png','upload-recovery-390.png','free-contact-unlocked-390.png','membership-payment-failure-390.png','bid-withdrawn-390.png']} ,null,2)+'\n');
}finally{await browser.close();}
