import {onboardingClient} from './onboarding-client.mjs';
import {marketClient} from './market-client.mjs';
import {semanticRouteId} from './route-identities.mjs';
import {existsSync,readFileSync} from 'node:fs';

const fontPath=new URL('../assets/Manrope.ttf',import.meta.url);
const headingFont=existsSync(fontPath)?readFileSync(fontPath).toString('base64'):'';
const taviRasterArt=Object.fromEntries(['welcome','buyer','grower','verification-success','onboarding-guide','membership','contact-unlocked'].map(name=>{const file=new URL('../assets/mascot/tavi/tavi-'+name+'.webp',import.meta.url);return [name,existsSync(file)?'data:image/webp;base64,'+readFileSync(file).toString('base64'):''];}));
const guide=taviRasterArt['onboarding-guide'];
const taviArt={welcome:taviRasterArt.welcome,language:guide,buyer:taviRasterArt.buyer,grower:taviRasterArt.grower,both:guide,'verification-pending':guide,'verification-approved':taviRasterArt['verification-success'],recovery:guide,empty:guide};
const iconSprite=readFileSync(new URL('../assets/icons/lucide-sprite.svg',import.meta.url),'utf8');

export function assemblePrototype(views, controls, fragments, map=null) {
  const labels = {
    welcome:'Welcome', language:'Language selection', preference:'Trading preference',
    'preference-1':'Trading preference', 'preference-2':'Trading preference',
    marketplace:'Buyer marketplace', bidding:'Bidding and counter-offer',
    ...Object.fromEntries(Object.entries(map?.steps??{}).map(([key,value])=>[key,value.title]))
  };
  // Sign in is a dedicated responsive HTML form below. Omit any legacy canvas
  // placeholder with the same route key to avoid two competing sign-in screens.
  const pages = Object.keys(views).filter(key=>key!=='signin').map(key =>
    '<section class="screen" data-view="'+key+'" data-route-id="'+semanticRouteId(key)+'" aria-label="'+labels[key]+'" '+(key==='welcome'?'':'hidden')+'>'+fragments[key]+'</section>').join('\n');
  return `<!doctype html>
<html lang="en">
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>AgriConnect</title>
<style>
${headingFont?'@font-face {font-family:Manrope;font-style:normal;font-weight:200 800;font-display:swap;src:url(data:font/ttf;base64,'+headingFont+') format("truetype")}':''}
:root {color:#17251e;background:#e5f0e8;font-family:"Noto Sans",sans-serif;
  --color-border:#dce3db;--color-canvas:#f8f8f3;--color-control:#77867b;
  --color-error:#a52a31;--color-error-soft:#fce9e9;--color-on-primary:#fff;
  --color-primary:#18543c;--color-secondary:#526158;--color-selected:#e5f0e8;
  --color-success:#17633d;--color-surface:#fff;--color-text:#17251e;
  --color-warning:#805000;--color-warning-soft:#fff1d1;
  --size-action:56px;--size-base:16px;--size-card:16px;--size-md:12px;
  --size-round:12px;--size-sm:8px;--size-xl:24px;--size-xs:4px}
body {margin:0;display:grid;place-items:start center;min-height:100dvh;overflow-x:hidden;overflow-y:auto;padding-top:env(safe-area-inset-top);padding-bottom:env(safe-area-inset-bottom)}
main {width:390px;min-height:100dvh;padding-bottom:env(safe-area-inset-bottom);box-sizing:border-box}
[hidden] {display:none!important}
.screen:not([hidden]) {animation:arrive .16s ease-out}
@keyframes arrive {from {opacity:.4;transform:translateY(5px)} to {opacity:1;transform:translateY(0)}}
@keyframes tavi-role-update {0%{opacity:.76;transform:scale(.985)}100%{opacity:1;transform:scale(1)}}
.tavi-illustration.tavi-role-update {animation:tavi-role-update .18s ease-out}
@media(prefers-reduced-motion:reduce){.screen:not([hidden]),.tavi-illustration.tavi-role-update{animation:none}}
[role=button],[role=radio] {cursor:pointer}
.screen [role=button],.screen [role=radio] {min-width:52px;min-height:52px}
.screen [role=button][aria-label="Back"] {background:transparent!important;border-color:transparent!important;box-shadow:none!important}
[role=button]:focus-visible,[role=radio]:focus-visible {outline:3px solid #24558a;outline-offset:-3px}
[aria-checked=true].language-option {box-shadow:inset 0 0 0 2px #18543c;background:#e5f0e8!important;border-radius:12px}
[role=radio][data-goal],.language-option {transition:background-color .18s ease,border-color .18s ease,box-shadow .18s ease}
[aria-checked=false].language-option {background:#fff!important;border-color:#77867b!important}
.language-option .indicator {display:none}
.language-option {position:relative}
.language-option .language-selection-indicator {position:absolute;right:16px;top:27px;width:20px;height:20px;box-sizing:border-box;border:1px solid #77867b;border-radius:50%;display:grid;place-items:center}
.language-option[aria-checked=true] .language-selection-indicator {border-color:#18543c;background:#18543c;color:#fff}
.language-option[aria-checked=false] .language-selection-indicator svg {display:none}
.language-option .language-selection-indicator svg {width:14px;height:14px}
dialog {border:1px solid #77867b;border-radius:12px;padding:20px;max-width:320px;color:#17251e}
input {box-sizing:border-box;width:100%;height:100%;min-width:0;border:0;border-radius:inherit;background:transparent;padding:0 15px;color:#17251e;font:16px "Noto Sans",sans-serif}
input:focus-visible {outline:2px solid #24558a;outline-offset:-2px}
input[aria-invalid=true] {outline:2px solid #a52a31;outline-offset:-2px}
[data-tone]:not(:empty) {color:#a52a31;background:#fce9e9;border-radius:8px;padding:8px 12px;box-sizing:border-box;font-size:14px;line-height:18px;display:flex;align-items:center}
[data-tone=info]:not(:empty) {color:#24558a;background:#e9f1fa}
[aria-busy=true] {opacity:.65;cursor:wait}
[aria-disabled=true] {opacity:.62;cursor:default}
.identity-tools{position:absolute;top:330px;left:20px;width:350px;box-sizing:border-box}.identity-tools h2{font:700 18px Manrope,sans-serif;margin:0 0 8px}.identity-tools p{font:14px/1.5 "Noto Sans",sans-serif;color:#526158;margin:0 0 10px}.identity-pick{min-height:52px;background:#fff;border:1px solid #77867b;border-radius:12px;padding:0 14px;color:#18543c;font:600 15px "Noto Sans",sans-serif}.otp-tools,.document-tools {position:absolute;left:20px;width:350px;box-sizing:border-box}
.otp-tools {top:334px}.document-tools {top:420px}
.otp-tools p,.document-tools p {font-size:14px;color:#526158;margin:0 0 8px}
.text-button {min-height:48px;border:0;background:transparent;color:#18543c;padding:0;font:700 15px "Noto Sans",sans-serif;cursor:pointer}
.document-tools progress {width:100%;accent-color:#18543c}
#sms-notification {position:fixed;z-index:4;top:12px;left:50%;transform:translateX(-50%);width:min(350px,calc(100vw - 24px));box-sizing:border-box;background:#18251f;color:#fff;padding:14px 16px;border-radius:16px;box-shadow:0 4px 12px #17251e44}
#sms-notification p {margin:6px 0;line-height:1.45}
#sms-notification button {font:600 14px "Noto Sans",sans-serif;background:none;color:#e5f0e8;border:0;min-height:48px;padding:0 12px 0 0;cursor:pointer}
#action-sheet {width:min(390px,100vw);max-width:none;box-sizing:border-box;margin:0 auto;inset:auto 0 0;border-radius:24px 24px 0 0}
.sheet-body {line-height:1.5}
.sheet-body button,.sheet-actions button {margin:4px 0}
.sheet-body .file-choice,.sheet-actions .secondary {background:#fff;border:1px solid #77867b;color:#18543c}
.document-paper {padding:16px;background:#e5f0e8;border-radius:12px}
.faint-document {color:#77867b}
.sheet-input {height:56px;border:1px solid #77867b;border-radius:12px;margin-bottom:10px}
.market-empty {margin:16px 0;color:#526158}
.auth-entry{min-height:100dvh;box-sizing:border-box;padding:28px 20px;display:flex;flex-direction:column;gap:16px;background:#f8f8f3;color:#17251e}.auth-entry h1{font:750 30px/1.2 Manrope,"Noto Sans",sans-serif;margin:28px 0 0}.auth-entry p{margin:0;color:#526158;line-height:1.5}.auth-entry label{font-weight:650;font-size:14px}.auth-phone{height:56px;border:1px solid #77867b;border-radius:12px;background:white}.auth-entry button{min-height:52px;border:1px solid #77867b;border-radius:12px;padding:0 16px;background:white;color:#18543c;font:650 16px "Noto Sans",sans-serif}.auth-entry #signin-send{background:#18543c;color:#fff;border-color:#18543c}.auth-entry .auth-back{align-self:flex-start;border:0;background:transparent;padding-inline:0}.auth-entry [role=alert]{color:#a52a31}
.screen>div {margin-inline:auto;overflow:visible!important}
.native-onboarding-back {position:absolute;z-index:20;left:20px;top:40px;width:52px;height:52px;min-width:52px;min-height:52px;padding:0;border:0;border-radius:0;background:transparent;color:#18543c;display:grid;place-items:center;cursor:pointer}
.native-onboarding-back svg {width:24px;height:24px}
.native-onboarding-back:focus-visible {outline:3px solid #24558a;outline-offset:-2px}
.tavi-illustration {display:block;width:100%;height:100%;object-fit:contain;object-position:center;transition:opacity .18s ease,transform .18s ease}
.illustration-slot img {transition:opacity .18s ease,transform .18s ease}
@media(prefers-reduced-motion:reduce){.tavi-illustration,.illustration-slot img{transition:none}}
@media(max-height:620px){body{place-items:start center}.screen:not([hidden]){min-height:844px}.screen [role=button],.screen [role=radio]{scroll-margin-block:16px}}
dialog::backdrop {background:#17251eb3}
dialog h2 {font-size:22px;margin:0 0 10px}
dialog button {background:#18543c;color:white;border:0;border-radius:12px;min-height:48px;width:100%;font:inherit}
</style>
${iconSprite}
<main>${pages}
<section class="screen" data-view="signin" data-route-id="onboarding.signin" aria-label="Sign in" hidden>
  <div class="auth-entry">
    <button class="auth-back" id="signin-back" type="button">‹ Back</button>
    <h1>Sign in</h1>
    <p>Use the mobile number linked to your AgriConnect account. Your existing profile and trading activity will be restored.</p>
    <label for="signin-mobile">Mobile number</label>
    <div class="auth-phone"><input id="signin-mobile" type="tel" inputmode="tel" autocomplete="tel" value="90000 00105" aria-describedby="signin-help"></div>
    <p id="signin-help">Demo account only · use 90000 00105 and code 000000.</p>
    <p id="signin-error" role="alert" hidden></p>
    <button id="signin-send" type="button">Continue with mobile</button>
    <button id="signin-create" type="button">Create account</button>
  </div>
</section>
</main>
<aside id="sms-notification" hidden aria-label="Messages notification">
  <strong>Messages · now</strong><p class="sms-copy" role="status"></p>
  <button class="sms-use">Copy and fill code</button><button class="sms-close">Dismiss</button>
</aside>
<dialog id="action-sheet" aria-labelledby="sheet-title"><h2 id="sheet-title"></h2><div class="sheet-body"></div><div class="sheet-actions"></div></dialog>
<dialog aria-labelledby="dialog-title"><h2 id="dialog-title"></h2><p id="dialog-copy"></p><form method="dialog"><button>Back to negotiation</button></form></dialog>
<script>
(() => {
  const map = ${JSON.stringify(map).replaceAll('<','\\u003c')};
  const controls = map?.controls??${JSON.stringify(controls).replaceAll('<','\\u003c')};
  let savedOnboarding={};try{savedOnboarding=JSON.parse(localStorage.getItem('agriconnect-onboarding-demo'))??{};}catch{}
  let goal = Number(savedOnboarding.preference??0);
  let language = savedOnboarding.language??'en';
  const dialog = document.querySelector('[aria-labelledby="dialog-title"]');
  const screens = [...document.querySelectorAll('.screen')];
  const activePreference = () => map?.selectionTargets[goal]??(goal ? 'preference-'+goal : 'preference');
  const nodeForId=id=>[...document.querySelectorAll('[data-open-pencil-node-id]')].find(node=>node.dataset.openPencilNodeId===id);
  let active='welcome';
  const onboarding = map?.service ? (${onboardingClient.toString()})(map,show,()=>active,()=>({goal,language})) : null;
  const signinControl=map?.controls?.welcome?.find(control=>control.label==='Browse produce');
  if(signinControl){signinControl.label='Sign in';signinControl.aim='signin';const node=document.querySelector('[data-open-pencil-node-id="'+signinControl.id+'"]');node?.setAttribute('aria-label','Sign in');const text=[...(node?.querySelectorAll('span')??[])].find(span=>span.textContent.trim()==='Browse produce');if(text)text.textContent='Sign in';}
  const market = map?.marketControls ? (${marketClient.toString()})(map,show) : null;
  window.agriOnboarding=next=>show(next);
  const fit=()=>{document.querySelector('main').style.zoom=Math.min(1,window.innerWidth/390);};
  window.addEventListener('resize',fit);fit();
  const keepFocusedControlVisible=target=>{const vv=window.visualViewport;const rect=target.getBoundingClientRect();const bottom=(vv?.offsetTop??0)+(vv?.height??innerHeight)-20;if(rect.bottom>bottom)window.scrollBy({top:rect.bottom-bottom,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});if(rect.top<(vv?.offsetTop??0)+12)window.scrollBy({top:rect.top-(vv?.offsetTop??0)-12,behavior:'auto'});};
  document.querySelector('main').addEventListener('focusin',e=>{if(e.target.matches('input,select,textarea'))requestAnimationFrame(()=>keepFocusedControlVisible(e.target));});
  window.visualViewport?.addEventListener('resize',()=>{const focused=document.activeElement;if(focused?.matches?.('input,select,textarea'))requestAnimationFrame(()=>keepFocusedControlVisible(focused));});
  history.replaceState({view:'welcome'},'');
  window.addEventListener('popstate',event=>show(event.state?.view??'welcome',false,false));

  function show(next,focusOption,record=true) {
    const view = next === 'preference' ? activePreference() : next;
    const section = screens.find(node => node.dataset.view === view);
    if (window.agriOpen?.(next,active,{goal,language})) return;
    if (!section) return;
    document.getElementById('trade-app')?.setAttribute('hidden','');
    document.querySelector('main').hidden=false;
    if(record&&active!==view)history.pushState({view},'');
    active=view;
    screens.forEach(node => { node.hidden = node !== section; });
    onboarding?.showStep(view);
    updateProgress(view);
    updatePreferenceGuidance(view);
    ensureBackControl(view);
    if(view==='approved')market?.markApproved();
    window.scrollTo(0,0);
    if (focusOption) {
      const selected = section.querySelector('[aria-checked=true]');
      selected?.focus();
      return;
    }
    section.tabIndex = -1;
    section.focus({preventScroll:true});
  }

  function chooseLanguage(next) {
    language = next;
    savedOnboarding.language=language;saveOnboardingPreference();
    document.querySelectorAll('.language-option').forEach(e =>
      e.setAttribute('aria-checked', String(e.dataset.language===language)));
  }

  const preferenceCopy={0:'Find fresh lots, compare offers and connect with growers.',1:'List your harvest, respond to offers and connect with buyers.',2:'Buy and sell from one account. Switch roles whenever you need.'};
  const progressStage={language:1,mobile:1,otp:1,preference:2,'preference-1':2,'preference-2':2,introduction:2,business:3,pan:3,aadhaar:3,bank:3,review:4,pending:4,approved:4,correction:3};
  const progressName={1:'Account setup',2:'Trading preference',3:'Business verification',4:'Review and submit'};
  function updateProgress(view){
    const stage=progressStage[view];if(!stage)return;
    const section=screens.find(item=>item.dataset.view===view);if(!section)return;
    for(const node of section.querySelectorAll('[data-open-pencil-node-id]')){
      if(node.children.length)continue;
      const value=(node.textContent??'').trim().replaceAll('  ',' ');
      const parts=value.replace('Step ','').split(' of ');
      if(parts.length!==2||!Number.isFinite(Number(parts[0]))||!Number.isFinite(Number(parts[1])))continue;
      node.textContent=stage+' of 4';node.setAttribute('role','progressbar');node.setAttribute('aria-label','Onboarding progress');node.setAttribute('aria-valuemin','1');node.setAttribute('aria-valuemax','4');node.setAttribute('aria-valuenow',String(stage));node.setAttribute('aria-valuetext','Step '+stage+' of 4: '+progressName[stage]);
    }
  }
  function saveOnboardingPreference(){try{const draft=JSON.parse(localStorage.getItem('agriconnect-onboarding-demo'))??{};draft.preference=goal;draft.language=language;localStorage.setItem('agriconnect-onboarding-demo',JSON.stringify(draft));}catch{}}
  function ensureBackControl(view){
    const control=controls[view]?.find(item=>item.label==='Action / Back');if(!control)return;
    const section=screens.find(item=>item.dataset.view===view);if(!section)return;
    const node=[...section.querySelectorAll('[data-open-pencil-node-id]')].find(item=>item.dataset.openPencilNodeId===control.id);if(!node)return;
    node.removeAttribute('role');node.removeAttribute('aria-label');node.setAttribute('aria-hidden','true');node.tabIndex=-1;node.style.visibility='hidden';
    const frame=section.firstElementChild;if(!frame)return;
    let button=frame.querySelector('.native-onboarding-back');
    if(!button){button=document.createElement('button');button.type='button';button.className='native-onboarding-back';button.setAttribute('aria-label','Back');button.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><use href="#icon-arrow-left"/></svg>';button.addEventListener('click',()=>activate(control,button));frame.append(button);}
  }
  function updatePreferenceGuidance(view){
    const copyNodes={'preference':'1675660942:293','preference-1':'1675660942:360','preference-2':'1675660942:426'};
    document.querySelectorAll('[data-view^="preference"]').forEach(section=>{
      const copy=section.querySelector('[data-open-pencil-node-id="'+copyNodes[section.dataset.view]+'"]');
      if(copy)copy.textContent=preferenceCopy[goal];
      const image=section.querySelector('.tavi-preference');
      if(image){image.src=taviArt[['buyer','grower','both'][goal]];image.alt='';image.classList.remove('tavi-role-update');void image.offsetWidth;image.classList.add('tavi-role-update');}
      if(copy)copy.setAttribute('aria-label',preferenceCopy[goal]);
      section.querySelectorAll('[role="radio"]').forEach(option=>option.setAttribute('aria-checked',String(Number(option.dataset.goal)===goal)));
    });
  }

  function activate(control,node) {
    if(onboarding?.route(active,control,node))return;
    if (control.language) return chooseLanguage(control.language);
    if (control.option !== '') {
      goal = Number(control.option);
      saveOnboardingPreference();
      return show('preference',true);
    }
    if (control.aim==='review'||control.aim==='counter') {
      if(market)return market.trade(control.aim);
      const review = control.aim==='review';
      document.getElementById('dialog-title').textContent=review?'Review the grower’s counter':'Prepare a counter quote';
      document.getElementById('dialog-copy').textContent=review
        ? '100 kg at ₹50/kg totals ₹5,000. Acceptance would leave 400 kg available.'
        : 'The grower’s latest quote is ₹50/kg for 100 kg.';
      return dialog.showModal();
    }
    show(control.aim);
  }

  for (const [view, items] of Object.entries(controls)) {
    for (const control of items) {
      const node = nodeForId(control.id);
      if (!node) continue;
      const radio = control.option!=='' || Boolean(control.language);
      if (radio) {
        node.parentElement.setAttribute('role','radiogroup');
        node.parentElement.setAttribute('aria-label',control.language?'App language':'Trading preference');
      }
      node.setAttribute('role',radio?'radio':'button');
      node.setAttribute('aria-label',control.label.replace('Action / ',''));
      node.tabIndex=0;
      if (control.language) {
        node.classList.add('language-option');
        node.dataset.language=control.language;
        node.lastElementChild?.classList.add('indicator');
        const visual=document.createElement('span');visual.className='language-selection-indicator';visual.setAttribute('aria-hidden','true');visual.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="m5 12 4 4L19 6"/></svg>';node.append(visual);
      }
      if (control.option!=='') {node.dataset.goal=control.option;node.setAttribute('aria-checked',String(Number(control.option)===goal));}
      node.addEventListener('click',()=>activate(control,node));
      node.addEventListener('keydown',event=>{
        if (radio && ['ArrowDown','ArrowRight','ArrowUp','ArrowLeft'].includes(event.key)) {
          event.preventDefault();
          const options=[...node.parentElement.querySelectorAll('[role=radio]')];
          const direction=['ArrowDown','ArrowRight'].includes(event.key)?1:-1;
          const next=options[(options.indexOf(node)+direction+options.length)%options.length];
          next?.focus();next?.click();return;
        }
        if (event.key!==' '&&event.key!=='Enter') return;
        event.preventDefault();
        activate(control,node);
      });
      node.dataset.agriBound='true';
    }
  }
  const taviArt=${JSON.stringify(taviArt)};
  window.agriTaviAssets=taviArt;
  const illustrations={'1675660942:182':['welcome','tavi-welcome'],'1675660942:231':['language','tavi-language'],'1675660942:294':['buyer','tavi-preference'],'1675660942:361':['grower','tavi-preference'],'1675660942:427':['both','tavi-preference'],'989915087:388':['verification-pending','tavi-status'],'989915087:478':['verification-approved','tavi-status'],'989915087:433':['recovery','tavi-status']};
  for (const [id,[asset,kind]] of Object.entries(illustrations)) {
    const node=document.querySelector('[data-open-pencil-node-id="'+id+'"]');
    if(node&&taviArt[asset]){const img=document.createElement('img');img.className='tavi-illustration '+kind;img.alt='';img.setAttribute('aria-hidden','true');img.src=taviArt[asset];node.replaceChildren(img);node.classList.add('illustration-slot');}
  }
  chooseLanguage(language);
  saveOnboardingPreference();
  const reviewScreen=new URLSearchParams(location.search).get('review');
  const reviewScreens=['welcome','signin','language','preference','preference-1','preference-2','introduction','mobile','otp','business','pan','aadhaar','bank','review','pending','approved','correction'];
  const resume=onboarding?.resume?.();
  if(reviewScreens.includes(reviewScreen))show(reviewScreen,false,false);
  else if(resume)show(resume,false,false);
})();
</script>
</html>`;
}
