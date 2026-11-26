import assert from 'node:assert/strict';
import {mkdirSync} from 'node:fs';
import {pathToFileURL} from 'node:url';
import {tradeModel} from '../v1/trade-model.mjs';
const {chromium}=await import(process.env.AGRI_PLAYWRIGHT || 'playwright');

const prototype=process.env.AGRI_PROTOTYPE_URL || pathToFileURL(new URL('../candidates/release-review/Prototype.html',import.meta.url).pathname).href;
const browser=await chromium.launch({headless:true,executablePath:process.env.AGRI_CHROMIUM || undefined,chromiumSandbox:true});
const page=await browser.newPage({viewport:{width:390,height:844}}),errors=[];
page.on('pageerror',e=>errors.push(e.message));
const shots='candidates/release-review/screenshots/buyer';mkdirSync(shots,{recursive:true});
const sizes=[[360,800],[390,844],[430,932]];
const state=(route='buyer-home')=>{const s=tradeModel().fresh();s.verified=true;s.returning=true;s.route=route;return s;};
const load=async s=>{await page.evaluate(s=>localStorage.setItem('agriconnect-v1',JSON.stringify(s)),s);await page.goto(prototype);await page.locator('#trade-app:not([hidden])').waitFor();};
  const button=name=>page.getByRole('button',{name,exact:typeof name==='string'}).first();
const screenshot=async name=>page.screenshot({path:`${shots}/${name}.png`,fullPage:true});
try {
  // Check all customer-facing buyer routes at the three required widths.
  const routes=['buyer-home','market','search','lot-details','competition','place-bid','bid-review','active-bids','bid-detail','bid-edit','history','deal-history'];
  const routeStates={
    'bid-review':Object.assign(state('bid-review'),{draft:{quantity:'100',rate:'48'}}),
    'bid-detail':(()=>{const s=state('bid-detail'),b=tradeModel().bid(s,'M01',100,48);tradeModel().counter(b,'Grower',50);s.selected=b.id;return s;})(),
    'bid-edit':(()=>{const s=state('bid-edit'),b=tradeModel().bid(s,'M01',100,48);s.selected=b.id;s.draft={quantity:'100',rate:'48'};return s;})(),
    'deal-history':(()=>{const s=state('deal-history'),b=tradeModel().bid(s,'M01',100,50),d=tradeModel().accept(s,b,'Buyer');s.selected=d.id;return s;})()
  };
  let checks=0;
  for(const [w,h] of sizes){
    await page.setViewportSize({width:w,height:h});
    for(const route of routes){
      await load(routeStates[route]??state(route));
      const metrics=await page.evaluate(()=>({scroll:document.documentElement.scrollWidth,visible:[...document.querySelectorAll('#trade-app button,#trade-app input,#trade-app select')].filter(x=>x.getClientRects().length),heading:document.querySelector('.trade-body h1')?.textContent}));
      assert.ok(metrics.heading,`${route}: missing screen heading`);
      assert.ok(metrics.scroll<=w,`${route} at ${w}: horizontal overflow ${metrics.scroll}`);
      for(const el of metrics.visible){const r=await el.boundingBox();assert.ok(r&&r.width>=44&&r.height>=44,`${route} at ${w}: undersized control ${el.tagName} ${r?.width}x${r?.height}`);const name=await el.getAttribute('aria-label')||await el.getAttribute('name')||await el.textContent()||await el.getAttribute('placeholder');assert.ok(name?.trim(),`${route} at ${w}: unnamed ${el.tagName}`);}
      checks++;
      if(w===390&&route==='market')await screenshot('marketplace-390');
      if(w===390&&route==='bid-detail')await screenshot('counter-offer-390');
    }
    console.log(`PASS buyer routes ${routes.length} at ${w}x${h}`);
  }

  // Search filters, nonnegative validation, no-results recovery and retained inputs.
  await load(state('search'));
  await page.getByLabel('Produce or region').fill('tomato');await page.getByLabel('Minimum available kg').fill('300');await button('Show results').click();
  assert.match(await page.locator('.trade-body').innerText(),/Nashik tomatoes/i);assert.doesNotMatch(await page.locator('.trade-body').innerText(),/Alphonso mangoes/i);
  await page.getByRole('button',{name:/Search and filters/}).click();
  await page.getByLabel('Produce or region').fill('dragonfruit');await page.getByLabel('Minimum available kg').fill('0');await button('Show results').click();
  assert.match(await page.locator('.trade-empty').innerText(),/No lots match these filters/i);await screenshot('search-empty-390');
  await button('Edit search and filters').click();assert.equal(await page.getByLabel('Produce or region').inputValue(),'dragonfruit');
  await page.getByLabel('Minimum available kg').fill('-1');await button('Show results').click();assert.match(await page.getByRole('alert').innerText(),/0 kg or more/i);assert.equal(await page.locator('.trade-body h1').innerText(),'Search and filters');
  await button('Clear filters').click();assert.equal(await page.getByLabel('Produce or region').inputValue(),'');assert.equal(await page.getByLabel('Minimum available kg').inputValue(),'0');
  await page.getByLabel('Category').selectOption('Vegetables');await page.getByLabel('Minimum available kg').fill('300');await button('Show results').click();assert.match(await page.locator('.trade-body').innerText(),/Nashik tomatoes/i);console.log('PASS search, validation and result recovery');

  // Empty active bids and purchase history offer useful recovery routes.
  await load(state('active-bids'));assert.match(await page.locator('.trade-empty').innerText(),/bids and counter-offers will appear/i);await screenshot('active-bids-empty-390');await button('Browse produce').click();assert.equal(await page.locator('.trade-body h1').innerText(),'Find produce');
  await load(state('history'));assert.match(await page.locator('.trade-empty').innerText(),/Completed trades will appear/i);await screenshot('purchase-history-empty-390');await button('Browse produce').click();assert.equal(await page.locator('.trade-body h1').innerText(),'Find produce');

  // Counter response, acceptance and completed trade remain navigable.
  const counter=routeStates['bid-detail'];await load(counter);assert.match(await page.locator('.trade-body').innerText(),/₹50\/kg/);assert.match(await page.locator('.trade-body').innerText(),/₹48\/kg/);await button('Review acceptance').click();assert.equal(await page.locator('.trade-body h1').innerText(),'Review acceptance');
  const accepted=state('history'),bm=tradeModel(),bid=bm.bid(accepted,'M01',100,50),deal=bm.accept(accepted,bid,'Buyer');accepted.selected=deal.id;await load(accepted);assert.match(await page.locator('.trade-body').innerText(),/Alphonso mangoes/);await page.getByRole('button',{name:/Alphonso/}).first().click();assert.equal(await page.locator('.trade-body h1').innerText(),'Deal record');
  await screenshot('purchase-history-populated-390');console.log('PASS counter-offer, acceptance and purchase history');
  assert.deepEqual(errors,[],'browser errors');
  console.log(`PASS ${checks} route/viewport combinations; no browser exceptions`);
} finally {await browser.close();}
