import {onboardingClient} from './onboarding-client.mjs';
import {marketClient} from './market-client.mjs';
import {semanticRouteId} from './route-identities.mjs';
import {onboardingRendererSource} from './onboarding-view.mjs';
import {existsSync,readFileSync} from 'node:fs';

const fontPath=new URL('../assets/Manrope.ttf',import.meta.url);
const headingFont=existsSync(fontPath)?readFileSync(fontPath).toString('base64'):'';
const taviRasterArt=Object.fromEntries(['welcome','buyer','grower','verification-success','onboarding-guide','membership','contact-unlocked'].map(name=>{const file=new URL('../assets/mascot/tavi/tavi-'+name+'.webp',import.meta.url);return [name,existsSync(file)?'data:image/webp;base64,'+readFileSync(file).toString('base64'):''];}));
const guide=taviRasterArt['onboarding-guide'];
  const taviArt={welcome:taviRasterArt.welcome,language:guide,buyer:taviRasterArt.buyer,grower:taviRasterArt.grower,both:guide,'verification-pending':guide,'verification-approved':taviRasterArt['verification-success'],recovery:guide,empty:guide,membership:taviRasterArt.membership,'contact-unlocked':taviRasterArt['contact-unlocked']};
const iconSprite=readFileSync(new URL('../assets/icons/lucide-sprite.svg',import.meta.url),'utf8');

export function assemblePrototype(views, controls, fragments, map=null) {
  const runtimeTaviArt={...taviArt};
  for(const [key,file] of Object.entries({'payment-processing':'tavi-payment-processing.png','payment-pending':'tavi-payment-pending.png','payment-failure':'tavi-payment-failure.png','payment-success':'tavi-payment-success.png'})){
    if(map?.app?.mascots?.[file])runtimeTaviArt[key]=map.app.mascots[file];
  }
  if(map?.app?.mascots?.['tavi-onboarding-guide.webp'])runtimeTaviArt['onboarding-guide']=map.app.mascots['tavi-onboarding-guide.webp'];
  if(map?.app?.mascots?.['tavi-buyer.webp'])runtimeTaviArt.buyer=map.app.mascots['tavi-buyer.webp'];
  if(map?.app?.mascots?.['tavi-grower.webp'])runtimeTaviArt.grower=map.app.mascots['tavi-grower.webp'];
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
  --size-round:12px;--size-sm:8px;--size-xl:24px;--size-xs:4px;caret-color:#18543c;accent-color:#18543c;scrollbar-color:#aeb9ae #f8f8f3}
::selection{background:#e5f0e8;color:#17251e}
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
/* Harvest Ledger onboarding rebuild */
body{display:block;background:var(--color-canvas);padding:0}
main{width:100%;max-width:390px;min-height:100svh;margin-inline:auto;padding-bottom:env(safe-area-inset-bottom)}
.screen:not([hidden]){min-height:0;animation:arrive .24s cubic-bezier(.2,0,0,1)}
.onboarding-shell{position:relative;box-sizing:border-box;width:100%;max-width:390px;min-height:100svh;margin:0 auto;padding:18px 24px max(22px,env(safe-area-inset-bottom));display:flex;flex-direction:column;gap:16px;background:var(--color-canvas);color:var(--color-text)}
.onboarding-header{height:48px;display:flex;align-items:center;justify-content:center;flex:none}
.brand-small{font:700 16px/24px Manrope,"Noto Sans",sans-serif;color:var(--color-primary);letter-spacing:-.02em}
.brand-small span{font-weight:500}
.onboarding-back,.native-onboarding-back{position:absolute!important;left:18px!important;top:18px!important;width:48px!important;height:48px!important;min-width:48px!important;min-height:48px!important;border:1px solid var(--color-border)!important;border-radius:50%!important;background:var(--color-surface)!important;color:var(--color-primary)!important;display:grid!important;place-items:center!important;cursor:pointer}
.native-onboarding-back svg{width:20px!important;height:20px!important}
.onboarding-body{display:flex;flex:1;flex-direction:column;align-items:stretch;gap:14px;min-width:0;padding-bottom:10px}
.onboarding-body h1{margin:2px 0 0;font:700 clamp(28px,8vw,34px)/1.16 Manrope,"Noto Sans",sans-serif;letter-spacing:-.035em;color:var(--color-text);text-wrap:balance}
.onboarding-copy{margin:0;color:var(--color-secondary);font:400 16px/1.55 "Noto Sans",sans-serif}
.step-label{display:flex;justify-content:space-between;gap:12px;margin:0;color:var(--color-primary);font:700 12px/18px "Noto Sans",sans-serif;letter-spacing:.035em}
.step-label span{font-weight:500;color:var(--color-secondary);letter-spacing:0}
.onboarding-progress{height:5px;overflow:hidden;border-radius:999px;background:#e4e9e2;margin:0 0 2px}
.onboarding-progress span{display:block;width:var(--progress);height:100%;border-radius:inherit;background:var(--color-primary);transition:width .24s cubic-bezier(.2,0,0,1)}
.onboarding-art{height:clamp(132px,34vw,190px);display:grid;place-items:center;overflow:hidden}
.onboarding-art img{width:100%;height:100%;max-width:220px;object-fit:contain}
.onboarding-shell[data-onboarding-view="welcome"]{padding-top:28px;gap:16px}
.onboarding-shell[data-onboarding-view="welcome"] .onboarding-body{justify-content:center;gap:16px}
.onboarding-shell[data-onboarding-view="welcome"] .onboarding-art{height:clamp(220px,62vw,310px);border-radius:24px;background:var(--color-selected)}
.onboarding-shell[data-onboarding-view="welcome"] .onboarding-art img{max-width:276px}
.onboarding-shell[data-onboarding-view="welcome"] .onboarding-art img{width:204px!important;height:204px!important;max-width:100%!important}
.onboarding-shell[data-onboarding-view="welcome"] h1{font-size:clamp(34px,9vw,40px);max-width:13ch}
.onboarding-actions{display:flex;flex-direction:column;gap:10px;margin-top:8px}
.onboarding-control{box-sizing:border-box;width:100%;min-height:48px;padding:10px 14px;border:1px solid var(--color-control);border-radius:12px;background:var(--color-surface);color:var(--color-primary);font:600 15px/22px "Noto Sans",sans-serif;text-align:left;cursor:pointer;transition:background-color .18s ease,border-color .18s ease,box-shadow .18s ease,transform .12s ease,opacity .18s ease}
.onboarding-control:hover{border-color:var(--color-primary);background:#f2f7f2}
.onboarding-control:active{transform:scale(.985)}
.onboarding-control:focus-visible{outline:3px solid var(--color-focus,#24558a);outline-offset:2px}
.onboarding-control.primary{position:static;min-height:56px;margin-top:auto;padding:15px 18px;border-color:var(--color-primary);background:var(--color-primary);color:white;text-align:center;font-size:16px}
.onboarding-control.primary:hover{background:#12452f}
.onboarding-control.secondary{min-height:52px;border-color:var(--color-border);background:transparent;text-align:center}
.control-binding{display:none!important}
.choice-list,.role-options{display:grid;gap:10px;margin:8px 0}
.choice-card,.role-card{display:flex;align-items:center;gap:14px;min-height:76px;padding:14px 16px;border-color:var(--color-border);text-align:left}
.choice-card span:first-child,.role-card .role-text{display:flex;flex:1;flex-direction:column;gap:3px}
.choice-card strong,.role-card strong{font-size:16px;color:var(--color-text)}
.choice-subtitle,.role-card small{font:400 14px/20px "Noto Sans",sans-serif;color:var(--color-secondary)}
.choice-card i,.role-card i{width:22px;height:22px;flex:none;border:1.5px solid var(--color-control);border-radius:50%;display:grid;place-items:center;color:transparent;font:700 14px/1 "Noto Sans",sans-serif}
.choice-card[aria-checked=true],.role-card[aria-checked=true]{border-color:var(--color-primary);background:var(--color-selected);box-shadow:inset 0 0 0 1px var(--color-primary)}
.choice-card[aria-checked=true] i,.role-card[aria-checked=true] i{border-color:var(--color-primary);background:var(--color-primary);color:white}
.role-card{min-height:86px}
.role-card-image{width:60px;height:60px;flex:none;object-fit:contain;border-radius:12px;background:var(--color-selected)}
.role-card .role-text{min-width:0}
.role-icon,.feature-icon,.upload-icon{width:44px;height:44px;flex:none;border-radius:14px;background:var(--color-selected);color:var(--color-primary);display:grid;place-items:center}
.role-icon svg,.feature-icon svg,.upload-icon svg,.location-device svg,.privacy-note svg{width:22px;height:22px;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}
.role-guidance{padding:11px 13px;border:1px solid var(--color-border);border-radius:12px;background:#f1f3e9;color:var(--color-secondary);font:400 14px/21px "Noto Sans",sans-serif}
.guidance-copy{color:var(--color-secondary)}
.onboarding-field{display:grid;gap:7px;margin-top:5px}
.onboarding-field label{font:600 14px/20px "Noto Sans",sans-serif;color:var(--color-text)}
.optional-label{float:right;font:400 13px/20px "Noto Sans",sans-serif;color:var(--color-secondary)}
.field-slot,.input-shell{height:56px;box-sizing:border-box;border:1px solid var(--color-control);border-radius:12px;background:var(--color-surface);overflow:hidden}
.field-slot input,.input-shell input{width:100%;height:100%;box-sizing:border-box;padding:0 15px;border:0;border-radius:inherit;background:transparent;color:var(--color-text);font:400 16px/24px "Noto Sans",sans-serif;outline:none}
.screen[data-view="otp"] .field-slot input{font:700 23px/30px Manrope,"Noto Sans",sans-serif;letter-spacing:.28em;text-align:center}
.field-slot:focus-within,.input-shell:focus-within{border-color:#24558a;box-shadow:0 0 0 2px #24558a33}
.field-slot:has(input[aria-invalid=true]){border-color:var(--color-error);box-shadow:0 0 0 2px #a52a3133}
.field-hint{min-height:18px;margin:0;color:var(--color-secondary);font:400 13px/19px "Noto Sans",sans-serif}
.form-feedback:empty{display:none}
.form-feedback:not(:empty){margin-top:2px}
.privacy-note{display:flex;align-items:center;gap:9px;margin:0;padding:11px 12px;border-radius:10px;background:var(--color-selected);color:var(--color-secondary);font:400 13px/19px "Noto Sans",sans-serif}
.privacy-note svg{width:18px;height:18px;flex:none;color:var(--color-primary)}
.otp-tools{position:static!important;display:grid;gap:6px;width:auto!important;margin:0!important}
.otp-tools p,.document-tools p{font:400 14px/21px "Noto Sans",sans-serif;color:var(--color-secondary)}
.text-button{min-height:48px;padding:8px 0;border:0;background:transparent;color:var(--color-primary);font:600 14px/20px "Noto Sans",sans-serif;text-align:left;cursor:pointer}
.identity-tools,.document-tools{position:static!important;display:grid;gap:8px;width:auto!important;margin:0!important;padding:14px;border-radius:14px;background:var(--color-selected)}
.upload-panel .identity-tools,.upload-panel .document-tools{padding:0;border:0;border-radius:0;background:transparent}
.identity-tools h2{margin:0;color:var(--color-text);font:700 16px/24px Manrope,"Noto Sans",sans-serif}
.identity-tools p{margin:0;color:var(--color-secondary);font:400 14px/21px "Noto Sans",sans-serif}
.identity-pick{min-height:48px;border:1px solid var(--color-control);border-radius:12px;background:white;color:var(--color-primary);font:600 14px "Noto Sans",sans-serif}
.upload-panel{display:grid;justify-items:center;gap:8px;padding:20px 16px;border:1px dashed var(--color-control);border-radius:16px;background:#fff;text-align:center}
.upload-panel>strong{font:600 16px/24px "Noto Sans",sans-serif}
.upload-panel>p{margin:0;color:var(--color-secondary);font:400 14px/21px "Noto Sans",sans-serif}
.upload-icon{width:48px;height:48px}
.upload-choose{width:auto;min-width:180px;text-align:center}
.upload-status{width:100%;color:var(--color-secondary);font:400 13px/20px "Noto Sans",sans-serif}
.upload-status:empty{display:none}
.sr-only{position:absolute!important;width:1px!important;height:1px!important;padding:0!important;margin:-1px!important;overflow:hidden!important;clip:rect(0,0,0,0)!important;white-space:nowrap!important;border:0!important}
.document-tools progress{width:100%;accent-color:var(--color-primary)}
.location-device{display:flex;align-items:center;justify-content:center;gap:10px;min-height:52px;border-color:var(--color-border);background:transparent}
.location-device svg{color:var(--color-primary)}
.onboarding-feature-list{display:grid;gap:10px;margin:10px 0}
.onboarding-feature-list p{display:flex;align-items:center;gap:12px;margin:0;padding:12px;border-radius:12px;background:#fff;font:400 14px/21px "Noto Sans",sans-serif}
.onboarding-feature-list b{color:var(--color-primary);font:700 15px/20px Manrope,sans-serif}
.review-list{display:grid;gap:9px;margin:8px 0}
.review-row{display:flex;align-items:center;justify-content:space-between;gap:12px;min-height:64px;padding:10px 12px;border:1px solid var(--color-border);border-radius:13px;background:#fff}
.review-row>div{display:grid;gap:3px;min-width:0}
.review-values{display:grid;gap:2px;min-width:0}
.review-row>div>span{font:600 13px/19px "Noto Sans",sans-serif;color:var(--color-secondary)}
.review-value{overflow-wrap:anywhere;font:600 15px/22px "Noto Sans",sans-serif;color:var(--color-text)}
.review-edit{width:auto;min-width:60px;min-height:44px;padding:8px;border:0;background:transparent;text-align:center;font-size:14px}
.completion-copy{display:grid;gap:12px}
.status-badge{display:flex;align-items:center;gap:9px;width:max-content;padding:8px 11px;border-radius:999px;background:var(--color-warning-soft);color:var(--color-warning);font:600 13px/18px "Noto Sans",sans-serif}
.status-badge span{width:8px;height:8px;border-radius:50%;background:#b47711}
.onboarding-state-art{width:136px;height:136px;align-self:center;display:grid;place-items:center;position:relative;margin:4px auto 2px;border-radius:36px;background:var(--color-error-soft);color:var(--color-error)}
.onboarding-state-art::before,.onboarding-state-art::after{content:"";position:absolute;border:1px solid currentColor;border-radius:50%;opacity:.18}
.onboarding-state-art::before{inset:14px}.onboarding-state-art::after{inset:25px}
.onboarding-state-art svg{width:52px;height:52px;z-index:1;stroke:currentColor;stroke-width:1.7;fill:none;stroke-linecap:round;stroke-linejoin:round}
.onboarding-state-art[data-state="mobile"]{background:var(--color-warning-soft);color:var(--color-warning)}
.onboarding-state-label{align-self:center;margin:0;color:var(--color-secondary);font:600 12px/18px "Noto Sans",sans-serif}
.onboarding-state-detail{display:grid;gap:6px;padding:14px;border:1px solid var(--color-border);border-radius:14px;background:var(--color-surface)}
.onboarding-state-detail strong{font:650 14px/20px "Noto Sans",sans-serif;color:var(--color-text)}
.onboarding-state-detail span{font:400 13px/19px "Noto Sans",sans-serif;color:var(--color-secondary)}
.onboarding-state-actions{display:grid;gap:8px;margin-top:auto;padding-top:6px}
.onboarding-state-actions .primary{margin-top:0}
.onboarding-state-actions .secondary{background:var(--color-surface)}
.mobile-help-link{display:flex;justify-content:center;margin-top:0}
.approved-summary{padding:13px;border-radius:12px;background:var(--color-selected);color:var(--color-primary);font:600 14px/21px "Noto Sans",sans-serif}
.screen [aria-busy=true]{opacity:.7}
@media(max-width:360px){.onboarding-shell{padding-inline:20px}.role-card{padding-inline:12px;gap:10px}}
@media(max-height:650px){.onboarding-shell{min-height:100svh}.onboarding-shell[data-onboarding-view="welcome"] .onboarding-art{height:clamp(148px,30svh,210px)}.onboarding-shell[data-onboarding-view="welcome"] .onboarding-body{justify-content:flex-start}}
@media(prefers-reduced-motion:reduce){.screen:not([hidden]),.onboarding-control,.onboarding-progress span,.choice-card,.role-card,.tavi-illustration{animation:none!important;transition:none!important;scroll-behavior:auto!important}}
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
  ${onboardingRendererSource}
  renderOnboarding(map);
  const controls = map?.controls??${JSON.stringify(controls).replaceAll('<','\\u003c')};
  let savedOnboarding={};try{savedOnboarding=JSON.parse(localStorage.getItem('agriconnect-onboarding-demo'))??{};}catch{}
  let goal = Number(savedOnboarding.preference??0);
  let language = savedOnboarding.language??'en';
  const dialog = document.querySelector('[aria-labelledby="dialog-title"]');
  const screens = [...document.querySelectorAll('.screen')];
  const activePreference = () => map?.selectionTargets[goal]??(goal ? 'preference-'+goal : 'preference');
  const nodeForId=id=>[...document.querySelectorAll('[data-open-pencil-node-id],[data-agri-control-id]')].find(node=>node.dataset.openPencilNodeId===id||node.dataset.agriControlId===id);
  let active='welcome';
  const onboarding = map?.service ? (${onboardingClient.toString()})(map,show,()=>active,()=>({goal,language})) : null;
  const signinControl=map?.controls?.welcome?.find(control=>control.label==='Browse produce');
  if(signinControl){signinControl.label='Sign in';signinControl.aim='signin';const node=document.querySelector('[data-open-pencil-node-id="'+signinControl.id+'"]');node?.setAttribute('aria-label','Sign in');const text=[...(node?.querySelectorAll('span')??[])].find(span=>span.textContent.trim()==='Browse produce');if(text)text.textContent='Sign in';}
  const market = map?.marketControls ? (${marketClient.toString()})(map,show) : null;
  window.agriOnboarding=next=>show(next);
  const keepFocusedControlVisible=target=>{const vv=window.visualViewport;const rect=target.getBoundingClientRect();const bottom=(vv?.offsetTop??0)+(vv?.height??innerHeight)-20;if(rect.bottom>bottom)window.scrollBy({top:rect.bottom-bottom,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});if(rect.top<(vv?.offsetTop??0)+12)window.scrollBy({top:rect.top-(vv?.offsetTop??0)-12,behavior:'auto'});};
  document.querySelector('main').addEventListener('focusin',e=>{if(e.target.matches('input,select,textarea'))requestAnimationFrame(()=>keepFocusedControlVisible(e.target));});
  window.visualViewport?.addEventListener('resize',()=>{const focused=document.activeElement;if(focused?.matches?.('input,select,textarea'))requestAnimationFrame(()=>keepFocusedControlVisible(focused));});
  history.replaceState({view:'welcome'},'');
  window.addEventListener('popstate',event=>show(event.state?.view??'welcome',false,false));

  function show(next,focusOption,record=true) {
    const canonical={location:window.agriSettingsLocationReturn?'location-settings':'business',pan:'identity',aadhaar:'identity','preference-1':'preference','preference-2':'preference'};
    next=canonical[next]??next;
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
  const progressStage={preference:1,mobile:2,otp:3,business:4,identity:5,bank:6,review:7,pending:8,correction:5};
  const progressName={1:'Trading preference',2:'Mobile verification',3:'Verify your mobile',4:'Business and location',5:'Identity verification',6:'Bank details',7:'Review and submit',8:'Verification status'};
  function updateProgress(view){
    const stage=progressStage[view];if(!stage)return;
    const section=screens.find(item=>item.dataset.view===view);if(!section)return;
    for(const node of section.querySelectorAll('[data-open-pencil-node-id]')){
      if(node.children.length)continue;
      const value=(node.textContent??'').trim().replaceAll('  ',' ');
      const parts=value.replace('Step ','').split(' of ');
      if(parts.length!==2||!Number.isFinite(Number(parts[0]))||!Number.isFinite(Number(parts[1])))continue;
      node.textContent=stage+' of 8';node.setAttribute('role','progressbar');node.setAttribute('aria-label','Onboarding progress');node.setAttribute('aria-valuemin','1');node.setAttribute('aria-valuemax','8');node.setAttribute('aria-valuenow',String(stage));node.setAttribute('aria-valuetext','Step '+stage+' of 8: '+progressName[stage]);
    }
  }
  function saveOnboardingPreference(){try{const draft=JSON.parse(localStorage.getItem('agriconnect-onboarding-demo'))??{};draft.preference=goal;draft.language=language;localStorage.setItem('agriconnect-onboarding-demo',JSON.stringify(draft));}catch{}}
  function ensureBackControl(view){
    const control=controls[view]?.find(item=>item.label==='Action / Back');if(!control)return;
    const section=screens.find(item=>item.dataset.view===view);if(!section)return;
    const node=[...section.querySelectorAll('[data-open-pencil-node-id],[data-agri-control-id]')].find(item=>item.dataset.openPencilNodeId===control.id||item.dataset.agriControlId===control.id);if(!node)return;
    node.removeAttribute('role');node.removeAttribute('aria-label');node.setAttribute('aria-hidden','true');node.tabIndex=-1;node.style.visibility='hidden';
    const frame=section.firstElementChild;if(!frame)return;
    let button=frame.querySelector('.native-onboarding-back');
    if(!button){button=document.createElement('button');button.type='button';button.className='native-onboarding-back';button.setAttribute('aria-label','Back');button.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><use href="#icon-arrow-left"/></svg>';button.addEventListener('click',()=>activate(control,button));frame.append(button);}
  }
  function updatePreferenceGuidance(view){
    document.querySelectorAll('[data-view^="preference"]').forEach(section=>{
      section.querySelectorAll('[data-role-art]').forEach(image=>{const role=image.dataset.roleArt;image.src=taviArt[role==='both'?'onboarding-guide':role]??'';});
      section.querySelectorAll('[role="radio"]').forEach(option=>option.setAttribute('aria-checked',String(Number(option.dataset.goal)===goal)));
    });
  }

  function activate(control,node) {
    if(active==='location-settings'&&window.agriSettingsLocationReturn&&(control.label==='Continue'||control.label==='Action / Back')){window.agriOpen?.(control.label==='Continue'?'account-location-done':'account-location-cancel',active);return;}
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
  const taviArt=${JSON.stringify(runtimeTaviArt)};
  window.agriTaviAssets=taviArt;
  const illustrations={'1675660942:182':['welcome','tavi-welcome'],'1675660942:231':['language','tavi-language'],'989915087:388':['verification-pending','tavi-status'],'989915087:478':['verification-approved','tavi-status'],'989915087:433':['recovery','tavi-status']};
  for (const [id,[asset,kind]] of Object.entries(illustrations)) {
    const node=document.querySelector('[data-open-pencil-node-id="'+id+'"]');
    if(node&&taviArt[asset]){const img=document.createElement('img');img.className='tavi-illustration '+kind;img.alt='';img.setAttribute('aria-hidden','true');img.src=taviArt[asset];node.replaceChildren(img);node.classList.add('illustration-slot');}
  }
  document.querySelectorAll('[data-role-art]').forEach(image=>{const role=image.dataset.roleArt;image.src=taviArt[role==='both'?'onboarding-guide':role]??'';});
  chooseLanguage(language);
  saveOnboardingPreference();
  const reviewScreen=new URLSearchParams(location.search).get('review');
  const reviewScreens=['welcome','signin','language','preference','preference-1','preference-2','introduction','location','mobile','mobile-unavailable','otp','otp-invalid','business','identity','pan','aadhaar','bank','review','pending','approved','correction','verification-rejected'];
  const canonicalScreen={location:'business',pan:'identity',aadhaar:'identity'};
  const resume=onboarding?.resume?.();
  if(reviewScreens.includes(reviewScreen))show(canonicalScreen[reviewScreen]??reviewScreen,false,false);
  else if(resume)show(resume,false,false);
})();
</script>
</html>`;
}
