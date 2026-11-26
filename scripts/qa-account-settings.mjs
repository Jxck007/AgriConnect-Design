import {createServer} from 'node:http';
import {readFileSync, existsSync, mkdirSync} from 'node:fs';
import {join, extname, resolve} from 'node:path';

const root=resolve(process.env.AGRI_REVIEW_DIR??'/tmp/agriconnect-account-build');
const screenshotDir=resolve(process.env.AGRI_SCREENSHOT_DIR??join(root,'screenshots/account'));
const playwrightPath=process.env.AGRI_PLAYWRIGHT??'/home/jack/.hermes/hermes-agent/node_modules/.pnpm/playwright@1.64.0/node_modules/playwright/index.mjs';
const chromiumPath=process.env.AGRI_CHROMIUM??'/home/jack/.hermes/tools/chromium-1248/chrome-linux64/chrome';
const {chromium}=await import(playwrightPath);
const mime={'.html':'text/html; charset=utf-8','.css':'text/css','.js':'text/javascript','.mjs':'text/javascript','.svg':'image/svg+xml','.png':'image/png','.webp':'image/webp'};
const server=createServer((req,res)=>{const path=join(root,decodeURIComponent(new URL(req.url,'http://127.0.0.1').pathname).replace(/^\/+/,''));if(!path.startsWith(root)||!existsSync(path)){res.writeHead(404);res.end('Not found');return;}res.setHeader('Content-Type',mime[extname(path)]??'application/octet-stream');res.end(readFileSync(path));});
await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
mkdirSync(screenshotDir,{recursive:true});
const base=`http://127.0.0.1:${server.address().port}`;
const browser=await chromium.launch({headless:true,executablePath:chromiumPath,args:['--no-sandbox']});
const failures=[],screenshots=[];
function check(ok,message){if(!ok)throw Error(message);}
try{
  const context=await browser.newContext({viewport:{width:390,height:844},reducedMotion:'reduce'});
  const page=await context.newPage();
  page.on('pageerror',e=>failures.push('pageerror: '+e.message));
  const accountRoutes=['account','profile','verification-details','role-switch','subscription','history','language-settings','notification-preferences','privacy-security','legal-information','contact-support','about','help'];
  for(const {width,height} of [{width:360,height:800},{width:390,height:844},{width:430,height:932},{width:360,height:560}]){
    await page.setViewportSize({width,height});
    for(const route of accountRoutes){await page.goto(`${base}/Prototype.html?review=${route}`);await page.locator('#trade-app:not([hidden])').waitFor();const dims=await page.evaluate(()=>({scroll:document.documentElement.scrollWidth,client:document.documentElement.clientWidth,body:document.querySelector('.trade-body').getBoundingClientRect(),title:document.querySelector('.trade-body h1')?.textContent}));check(dims.scroll<=dims.client+1,`${route} horizontal overflow at ${width}px (${dims.scroll}/${dims.client})`);check(Boolean(dims.title),`${route} heading missing`);}
  }
  await page.setViewportSize({width:390,height:844});
  await page.goto(`${base}/Prototype.html?review=account`);await page.getByRole('button',{name:'Switch role'}).click();await page.getByRole('button',{name:'Grower mode'}).click();await page.getByRole('button',{name:'Switch to Grower'}).click();await page.getByRole('button',{name:'Account',exact:true}).click();check(await page.locator('.account-role-copy strong').textContent()==='Grower','role switch did not update account role');
  await page.getByRole('button',{name:/personal information/i}).last().click();
  const fields={name:page.locator('[name="name"]:visible'),address:page.locator('[name="address"]:visible'),pin:page.locator('[name="pin"]:visible'),mobile:page.locator('[name="mobile"]:visible')};
  await fields.name.fill('');await page.getByRole('button',{name:'Save changes'}).click();await page.locator('.trade-error[role="alert"]:not([hidden])').waitFor();check(await fields.name.getAttribute('aria-invalid')==='true','invalid profile name was not identified');
  await fields.name.fill('Konkan Trading Co');await fields.address.fill('Ratnagiri Market Road');await fields.pin.fill('415612');await fields.name.focus();await page.keyboard.press('Tab');check(await page.evaluate(()=>document.activeElement?.tagName==='INPUT'),'keyboard focus did not advance in profile form');await page.getByRole('button',{name:'Back'}).click();await page.getByRole('button',{name:/personal information/i}).last().click();check(await page.locator('[name="name"]:visible').inputValue()==='Konkan Trading Co','profile draft was not preserved when navigating back');
  await page.getByRole('button',{name:'Save changes'}).click();await page.getByRole('status').filter({hasText:'Changes saved'}).waitFor();
  await fields.mobile.fill('9000000123');await page.getByRole('button',{name:'Save changes'}).click();await page.getByRole('button',{name:'Send code'}).waitFor();await page.getByRole('button',{name:'Send code'}).click();await page.locator('#sms-notification:not([hidden])').waitFor({timeout:5000});await page.locator('#sms-notification .sms-use').click();await page.getByRole('button',{name:/verify code/i}).click();await page.getByRole('status').filter({hasText:'New mobile number verified'}).waitFor({timeout:5000});
  await page.getByRole('button',{name:/personal information/i}).last().click();await page.setViewportSize({width:360,height:560});await page.locator('[name="mobile"]:visible').focus();check(await page.locator('[name="mobile"]:visible').evaluate(e=>{const r=e.getBoundingClientRect();return r.top>=0&&r.bottom<=innerHeight;}),'focused mobile input is outside the short keyboard-constrained viewport');await page.setViewportSize({width:390,height:844});await page.getByRole('button',{name:'Back'}).click();
  await page.getByRole('button',{name:/language/i}).last().click();await page.getByRole('radio',{name:'தமிழ்'}).focus();await page.keyboard.press('ArrowRight');check(await page.getByRole('radio',{name:'हिन्दी'}).getAttribute('aria-checked')==='true','language arrow navigation failed');await page.getByRole('button',{name:'Back'}).click();await page.getByRole('button',{name:'Switch role'}).click();await page.getByRole('button',{name:'Buyer mode'}).click();await page.getByRole('button',{name:/switch to buyer|continue as buyer/i}).click();await page.getByRole('button',{name:'Account',exact:true}).click();await page.getByRole('button',{name:/language/i}).last().click();check(await page.getByRole('radio',{name:'हिन्दी'}).getAttribute('aria-checked')==='true','language did not persist across role switching');await page.getByRole('button',{name:'Back'}).click();
  await page.getByRole('button',{name:/notifications/i}).click();const bidPreference=page.getByRole('checkbox',{name:'Bid updates'});await bidPreference.uncheck();await page.getByRole('button',{name:'Account',exact:true}).click();await page.getByRole('button',{name:/notifications/i}).click();check(await page.getByRole('checkbox',{name:'Bid updates'}).isChecked()===false,'notification preference did not persist across navigation');
  await page.goto(`${base}/Prototype.html?review=subscription`);await page.getByRole('button',{name:/continue to simulated payment/i}).click();await page.getByText(/payment could not be completed/i).waitFor({timeout:5000});await page.getByRole('button',{name:/retry payment/i}).click();await page.getByText(/membership is active/i).waitFor({timeout:5000});
  const stored=()=>page.evaluate(()=>JSON.parse(localStorage.getItem('agriconnect-v1')));
  for(const sample of [
    {state:'free',plan:null,planEnds:0,payment:'idle',label:'Free account',action:'View plans'},
    {state:'active monthly',plan:'Monthly',planEnds:Date.now()+86400000,payment:'idle',label:'Active monthly membership',action:'Manage membership'},
    {state:'active annual',plan:'Annual',planEnds:Date.now()+86400000,payment:'idle',label:'Active annual membership',action:'Manage membership'},
    {state:'expired',plan:'Monthly',planEnds:Date.now()-86400000,payment:'idle',label:'Membership expired',action:'Renew membership'},
    {state:'payment pending',plan:null,planEnds:0,payment:'pending',label:'Payment pending',action:'Check status'}
  ]){const state=await stored();Object.assign(state,{route:'account',plan:sample.plan,planEnds:sample.planEnds,subscriptionPayment:{status:sample.payment,attempts:0}});await page.evaluate(s=>localStorage.setItem('agriconnect-v1',JSON.stringify(s)),state);await page.goto(`${base}/Prototype.html`);check(await page.locator('.account-membership-card').getAttribute('aria-label')===`Membership status: ${sample.label}`,`${sample.state} membership label did not render`);await page.getByRole('button',{name:sample.action,exact:true}).waitFor();}
  await page.goto(`${base}/Prototype.html?review=account`);await page.getByRole('button',{name:/sign out/i}).click();await page.getByRole('dialog').getByRole('button',{name:'Sign out'}).click();await page.locator('[data-view="welcome"]:not([hidden])').waitFor();
  await page.goto(`${base}/Prototype.html?review=account`);await page.screenshot({path:join(screenshotDir,'account-390.png'),fullPage:true});screenshots.push('account-390.png');
  await page.goto(`${base}/Prototype.html?review=verification-details`);await page.screenshot({path:join(screenshotDir,'verification-390.png'),fullPage:true});screenshots.push('verification-390.png');
  await page.goto(`${base}/Prototype.html?review=language-settings`);await page.screenshot({path:join(screenshotDir,'language-390.png'),fullPage:true});screenshots.push('language-390.png');
  await page.goto(`${base}/Review-index.html?screen=account`);await page.frameLocator('#screen').locator('#trade-app:not([hidden])').waitFor();await page.screenshot({path:join(screenshotDir,'review-index-390.png'),fullPage:true});screenshots.push('review-index-390.png');
  check(failures.length===0,failures.join('\n'));
  console.log(JSON.stringify({result:'passed',viewports:['360×800','390×844','430×932','360×560'],routes:accountRoutes.length,journeys:['role switch','profile validation and back-draft preservation','mobile OTP update','language keyboard navigation and cross-role persistence','notification preference persistence','free, active monthly, active annual, expired and pending membership states','payment failure and retry','sign-out confirmation','review-index direct route'],screenshots,consoleErrors:failures},null,2));
  await context.close();
}finally{await browser.close();server.close();}
