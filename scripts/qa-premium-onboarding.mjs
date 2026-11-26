import assert from 'node:assert/strict';
import {mkdirSync,writeFileSync} from 'node:fs';
import {pathToFileURL} from 'node:url';

const {chromium}=await import(process.env.AGRI_PLAYWRIGHT||'playwright');
const url=process.env.AGRI_PROTOTYPE_URL||pathToFileURL(new URL('../candidates/release-review/Prototype.html',import.meta.url).pathname).href;
const shots=process.env.AGRI_SCREENSHOTS||new URL('../candidates/release-review/screenshots/onboarding/',import.meta.url).pathname;
mkdirSync(shots,{recursive:true});
const browser=await chromium.launch({headless:true,executablePath:process.env.AGRI_CHROMIUM||undefined,chromiumSandbox:true});
const results=[];
try{
  const page=await browser.newPage({viewport:{width:390,height:844},reducedMotion:'reduce'});
  page.setDefaultTimeout(4000);
  const errors=[];page.on('pageerror',e=>errors.push(e.message));
  await page.goto(url+'?review=welcome');
  const capture=async(key,name)=>{await page.evaluate(k=>window.agriOnboarding(k),key);await page.waitForTimeout(60);await page.screenshot({path:`${shots}/${name}.png`});};
  const imgFor=key=>page.locator(`[data-view="${key}"] .tavi-illustration`);
  await capture('welcome','welcome-390');
  assert.equal(await imgFor('welcome').getAttribute('aria-hidden'),'true');
  assert.match(await imgFor('welcome').getAttribute('src'),/^data:image\/webp;base64,/,'welcome must use the approved transparent Tavi raster derivative');
  await capture('language','language-390');
  assert.equal(await page.locator('[data-view="language"] [role="progressbar"]').count(),0,'Language selection happens before the numbered onboarding flow');
  assert.deepEqual(await page.locator('[data-view="language"] [role="radio"][aria-checked="false"] .language-selection-indicator svg').evaluateAll(svgs=>svgs.map(svg=>getComputedStyle(svg).display)),['none','none']);
  assert.equal(await page.locator('[data-view="language"]').evaluate(el=>getComputedStyle(el).animationName),'none');
  await page.getByRole('radio',{name:'தமிழ்',exact:true}).click();
  assert.equal(await page.evaluate(()=>JSON.parse(localStorage.getItem('agriconnect-onboarding-demo')).language),'ta');
  await capture('preference','preference-buyer-390');
  assert.equal(await page.locator('[data-view="preference"] [role="progressbar"]').getAttribute('aria-valuetext'),'Step 1 of 10: Trading preference');
  const option=role=>page.getByRole('radio',{name:role,exact:true});
  const buyerImage=await imgFor('preference').getAttribute('src');
  await option('Sell produce').click();
  assert.equal(await page.locator('[data-view="preference-1"]').isVisible(),true);
  assert.notEqual(await imgFor('preference-1').getAttribute('src'),buyerImage);
  assert.equal(await imgFor('preference-1').getAttribute('src'),await page.evaluate(()=>window.agriTaviAssets.grower));
  assert.match(await page.locator('[data-view="preference-1"]').innerText(),/List your harvest, respond to offers and connect with buyers/);
  assert.equal(await page.locator('[data-view="preference-1"] [role=radio][aria-checked=true]').getAttribute('aria-label'),'Sell produce');
  await page.screenshot({path:`${shots}/preference-grower-390.png`});
  const growerImage=await imgFor('preference-1').getAttribute('src');
  await option('Buy and sell').click();
  assert.notEqual(await imgFor('preference-2').getAttribute('src'),growerImage);
  assert.equal(await imgFor('preference-2').getAttribute('src'),await page.evaluate(()=>window.agriTaviAssets.both));
  assert.match(await page.locator('[data-view="preference-2"]').innerText(),/Buy and sell from one account/);
  await page.screenshot({path:`${shots}/preference-buyer-grower-390.png`});
  assert.equal(await page.evaluate(()=>JSON.parse(localStorage.getItem('agriconnect-onboarding-demo')).preference),2);
  await page.reload();await page.evaluate(()=>window.agriOnboarding('preference-2'));
  assert.equal(await page.locator('[data-view="preference-2"] [role=radio][aria-checked=true]').getAttribute('aria-label'),'Buy and sell');
  for(const [key,name] of [['pending','verification-pending'],['approved','verification-approved'],['correction','recovery']]){
    await capture(key,name+'-390');assert.equal(await imgFor(key).count(),1);
  }
  await page.evaluate(()=>window.agriOnboarding('language'));
  const radios=page.locator('[data-view="language"] [role=radio]');await radios.first().focus();await page.keyboard.press('ArrowDown');
  assert.equal(await radios.nth(1).getAttribute('aria-checked'),'true');
  results.push({test:'Tavi assets load in six onboarding contexts; role choice updates illustration, guidance, selection and persists',pass:true});
  results.push({test:'Language selection persists and keyboard arrow navigation updates radio state',pass:true});

  for(const [width,height] of [[360,800],[390,844],[430,932]]){
    await page.setViewportSize({width,height});
    await page.waitForTimeout(50);
    for(const key of ['welcome','language','preference','mobile','otp','business','pan','bank','review','pending','approved','correction']){
      await page.evaluate(k=>window.agriOnboarding(k),key);
      const state=await page.evaluate(()=>{const s=document.querySelector('.screen:not([hidden])');const controls=[...s.querySelectorAll('[role=button],[role=radio],button,input,select')].filter(n=>n.getClientRects().length);return {route:s?.dataset.view,hOverflow:document.documentElement.scrollWidth>innerWidth,small:controls.filter(n=>{const r=n.getBoundingClientRect();return r.width<48||r.height<48}).length,unnamed:controls.filter(n=>!(n.getAttribute('aria-label')||n.textContent.trim()||n.labels?.length)).length};});
      const expected=key==='preference'?'preference-2':key;
      assert.equal(state.route,expected,`${width}x${height} ${key} route`);assert.equal(state.hOverflow,false,`${width}x${height} ${key} horizontal overflow`);assert.equal(state.small,0,`${width}x${height} ${key} touch target below 48px`);assert.equal(state.unnamed,0,`${width}x${height} ${key} unnamed control`);
    }
  }
  results.push({test:'12 onboarding screens at 360×800, 390×844 and 430×932; no horizontal overflow, unnamed controls or targets under 48px',pass:true});

  await page.setViewportSize({width:360,height:844});await page.evaluate(()=>window.agriOnboarding('mobile'));
  const mobile=page.getByRole('textbox',{name:'Mobile number'});await mobile.focus();await page.setViewportSize({width:360,height:380});await page.waitForTimeout(100);
  const keyboardState=await mobile.evaluate(el=>({top:el.getBoundingClientRect().top,bottom:el.getBoundingClientRect().bottom,height:visualViewport?.height??innerHeight}));
  assert.ok(keyboardState.top>=0&&keyboardState.bottom<=keyboardState.height,`Focused phone input not visible in short viewport: ${JSON.stringify(keyboardState)}`);
  await page.evaluate(()=>window.agriOnboarding('otp'));
  const otp=page.locator('[data-view="otp"] input');await otp.focus();await page.setViewportSize({width:360,height:380});await page.waitForTimeout(100);
  const otpState=await otp.evaluate(el=>({top:el.getBoundingClientRect().top,bottom:el.getBoundingClientRect().bottom,height:visualViewport?.height??innerHeight}));
  assert.ok(otpState.top>=0&&otpState.bottom<=otpState.height,`Focused OTP input not visible in short viewport: ${JSON.stringify(otpState)}`);
  results.push({test:'Phone and OTP fields remain in view with a 380px simulated keyboard viewport',pass:true,phone:keyboardState,otp:otpState});
  await page.setViewportSize({width:390,height:844});await page.goto(url+'?review=notifications');
  const emptyArt=page.locator('.trade-empty-illustration');assert.equal(await emptyArt.count(),1);assert.ok(await emptyArt.evaluate(img=>img.complete&&img.naturalWidth>0));
  assert.equal(await page.locator('.trade-nav-icon svg use').count(),4);
  await page.screenshot({path:`${shots}/notifications-empty-390.png`});
  results.push({test:'Notifications empty state renders Tavi artwork and all four bottom-navigation icons use the shared SVG sprite',pass:true});
  assert.deepEqual(errors,[],'Browser emitted page errors');
  writeFileSync(new URL('../candidates/release-review/premium-onboarding-results.json',import.meta.url),JSON.stringify(results,null,2)+'\n');
  console.log(JSON.stringify(results,null,2));
}finally{await browser.close();}
