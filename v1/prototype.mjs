import {onboardingClient} from './onboarding-client.mjs';
import {marketClient} from './market-client.mjs';
import {existsSync,readFileSync} from 'node:fs';

const fontPath=new URL('../assets/Manrope.ttf',import.meta.url);
const headingFont=existsSync(fontPath)?readFileSync(fontPath).toString('base64'):'';
const stagedArt=Object.fromEntries(['orchard','conversation','exchange'].map(name=>{const file=new URL('../assets/staged/'+name+'.svg',import.meta.url);return [name,existsSync(file)?'data:image/svg+xml;base64,'+readFileSync(file).toString('base64'):''];}));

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
    '<section class="screen" data-view="'+key+'" aria-label="'+labels[key]+'" '+(key==='welcome'?'':'hidden')+'>'+fragments[key]+'</section>').join('\n');
  return `<!doctype html>
<html lang="en">
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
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
body {margin:0;display:grid;place-items:start center}
main {width:390px;min-height:100dvh}
[hidden] {display:none!important}
.screen:not([hidden]) {animation:arrive .16s ease-out}
@keyframes arrive {from {opacity:.4;transform:translateY(5px)} to {opacity:1;transform:translateY(0)}}
@media(prefers-reduced-motion:reduce){.screen:not([hidden]){animation:none}}
[role=button],[role=radio] {cursor:pointer}
.screen [role=button],.screen [role=radio] {min-width:52px;min-height:52px}
.screen [role=button][aria-label="Back"] {background:transparent!important;border-color:transparent!important;box-shadow:none!important}
[role=button]:focus-visible,[role=radio]:focus-visible {outline:3px solid #24558a;outline-offset:-3px}
[aria-checked=true].language-option {box-shadow:inset 0 0 0 2px #18543c;background:#e5f0e8!important;border-radius:12px}
[aria-checked=false].language-option {background:#fff!important;border-color:#77867b!important}
.language-option .indicator {display:none}
.language-option[aria-checked=true]:after {content:'✓';position:absolute;right:16px;top:27px;width:20px;height:20px;border-radius:50%;background:#18543c;color:#fff;text-align:center;line-height:20px}
.language-option[aria-checked=false]:after {content:'';position:absolute;right:16px;top:27px;width:18px;height:18px;border:1px solid #77867b;border-radius:50%}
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
dialog::backdrop {background:#17251eb3}
dialog h2 {font-size:22px;margin:0 0 10px}
dialog button {background:#18543c;color:white;border:0;border-radius:12px;min-height:48px;width:100%;font:inherit}
</style>
<main>${pages}
<section class="screen" data-view="signin" aria-label="Sign in" hidden>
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
  let goal = 0;
  let language = 'en';
  const dialog = document.querySelector('[aria-labelledby="dialog-title"]');
  const screens = [...document.querySelectorAll('.screen')];
  const activePreference = () => map?.selectionTargets[goal]??(goal ? 'preference-'+goal : 'preference');
  let active='welcome';
  const onboarding = map?.service ? (${onboardingClient.toString()})(map,show,()=>active,()=>({goal,language})) : null;
  const createControl=map?.controls?.welcome?.find(control=>control.label==='Get started');
  if(createControl){createControl.label='Create account';const node=document.querySelector('[data-open-pencil-node-id="'+createControl.id+'"]');node?.setAttribute('aria-label','Create account');const text=[...(node?.querySelectorAll('span')??[])].find(span=>span.textContent.trim()==='Get started');if(text)text.textContent='Create account';}
  const signinControl=map?.controls?.welcome?.find(control=>control.label==='Browse produce');
  if(signinControl){signinControl.label='Sign in';signinControl.aim='signin';const node=document.querySelector('[data-open-pencil-node-id="'+signinControl.id+'"]');node?.setAttribute('aria-label','Sign in');const text=[...(node?.querySelectorAll('span')??[])].find(span=>span.textContent.trim()==='Browse produce');if(text)text.textContent='Sign in';}
  const market = map?.marketControls ? (${marketClient.toString()})(map,show) : null;
  window.agriOnboarding=next=>show(next);
  const fit=()=>{document.querySelector('main').style.zoom=Math.min(1,window.innerWidth/390);};
  window.addEventListener('resize',fit);fit();
  document.querySelector('main').addEventListener('focusin',e=>{if(e.target.matches('input,select,textarea'))requestAnimationFrame(()=>e.target.scrollIntoView({block:'nearest'}));});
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
    document.querySelectorAll('.language-option').forEach(e =>
      e.setAttribute('aria-checked', String(e.dataset.language===language)));
  }

  function activate(control,node) {
    if(onboarding?.route(active,control,node))return;
    if (control.language) return chooseLanguage(control.language);
    if (control.option !== '') {
      goal = Number(control.option);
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
      const node = document.querySelector('[data-open-pencil-node-id="'+control.id+'"]');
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
      }
      if (control.option!=='') node.setAttribute('aria-checked',String(Number(control.option)===Number(view.split('-')[1]??0)));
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
    }
  }
  const stagedArt=${JSON.stringify(stagedArt)};
  for (const [id,asset] of Object.entries({'1675660942:182':'orchard','1675660942:231':'conversation','1675660942:294':'exchange'})) {
    const node=document.querySelector('[data-open-pencil-node-id="'+id+'"]');
    if(node&&stagedArt[asset]){const img=document.createElement('img');img.alt='';img.src=stagedArt[asset];Object.assign(img.style,{display:'block',width:'100%',height:'100%',objectFit:'contain',objectPosition:'top'});node.replaceChildren(img);}
  }
  chooseLanguage(language);
  const reviewScreen=new URLSearchParams(location.search).get('review');
  const reviewScreens=['welcome','signin','language','preference','preference-1','preference-2','introduction','mobile','otp','business','pan','aadhaar','bank','review','pending','approved','correction'];
  const resume=onboarding?.resume?.();
  if(reviewScreens.includes(reviewScreen))show(reviewScreen,false,false);
  else if(resume)show(resume,false,false);
})();
</script>
</html>`;
}
