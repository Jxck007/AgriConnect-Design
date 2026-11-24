import {onboardingClient} from './onboarding-client.mjs';

export function assemblePrototype(views, controls, fragments, map=null) {
  const labels = {
    welcome:'Welcome', language:'Language selection', preference:'Trading preference',
    'preference-1':'Trading preference', 'preference-2':'Trading preference',
    marketplace:'Buyer marketplace', bidding:'Bidding and counter-offer',
    ...Object.fromEntries(Object.entries(map?.steps??{}).map(([key,value])=>[key,value.title]))
  };
  const pages = Object.keys(views).map(key =>
    '<section class="screen" data-view="'+key+'" aria-label="'+labels[key]+'" '+(key==='welcome'?'':'hidden')+'>'+fragments[key]+'</section>').join('\n');
  return `<!doctype html>
<html lang="en">
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>AgriConnect onboarding prototype</title>
<style>
:root {color:#17251e;background:#e5f0e8;font-family:"Noto Sans",sans-serif}
body {margin:0;display:grid;place-items:start center}
main {width:min(390px,100vw);overflow:auto}
[role=button],[role=radio] {cursor:pointer}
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
dialog::backdrop {background:#17251eb3}
dialog h2 {font-size:22px;margin:0 0 10px}
dialog button {background:#18543c;color:white;border:0;border-radius:12px;min-height:48px;width:100%;font:inherit}
</style>
<main>${pages}</main>
<dialog aria-labelledby="dialog-title"><h2 id="dialog-title"></h2><p id="dialog-copy"></p><form method="dialog"><button>Back to negotiation</button></form></dialog>
<script>
(() => {
  const map = ${JSON.stringify(map).replaceAll('<','\\u003c')};
  const controls = map?.controls??${JSON.stringify(controls).replaceAll('<','\\u003c')};
  let goal = 0;
  let language = 'en';
  const dialog = document.querySelector('dialog');
  const screens = [...document.querySelectorAll('.screen')];
  const activePreference = () => map?.selectionTargets[goal]??(goal ? 'preference-'+goal : 'preference');
  let active='welcome';
  const onboarding = map ? (${onboardingClient.toString()})(map,show,()=>active,()=>({goal,language})) : null;
  history.replaceState({view:'welcome'},'');
  window.addEventListener('popstate',event=>show(event.state?.view??'welcome',false,false));

  function show(next,focusOption,record=true) {
    const view = next === 'preference' ? activePreference() : next;
    const section = screens.find(node => node.dataset.view === view);
    if (!section) return;
    if(record&&active!==view)history.pushState({view},'');
    active=view;
    screens.forEach(node => { node.hidden = node !== section; });
    onboarding?.showStep(view);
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
      const review = control.aim==='review';
      document.getElementById('dialog-title').textContent=review?'Review the grower’s counter':'Prepare a counter quote';
      document.getElementById('dialog-copy').textContent=review
        ? '100 kg at ₹50/kg totals ₹5,000. Acceptance would leave 400 kg available. This preview does not submit a deal.'
        : 'The grower’s latest quote is ₹50/kg for 100 kg. Counter submission is outside this five-screen preview.';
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
        if (event.key!==' '&&event.key!=='Enter') return;
        event.preventDefault();
        activate(control,node);
      });
    }
  }
  chooseLanguage(language);
})();
</script>
</html>`;
}
