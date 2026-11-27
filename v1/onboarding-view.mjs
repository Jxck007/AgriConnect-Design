const escapeHtml=value=>String(value??'').replace(/[&<>"']/g,char=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));

const tracked=(control,content,cls='')=>{
  if(!control)return '';
  const body=content??escapeHtml(control.label);
  const layoutCard=cls.includes('role-card')||cls.includes('choice-card');
  return `<button type="button" class="onboarding-control ${cls}" ${String(control.id).startsWith('agri-')?'data-agri-control-id':'data-open-pencil-node-id'}="${escapeHtml(control.id)}">${layoutCard?body:`<span>${body}</span>`}</button>`;
};
const slot=(id,cls='')=>`<div class="onboarding-slot ${cls}" data-open-pencil-node-id="${escapeHtml(id)}"></div>`;

function actionControl(map,key,label){return (map.controls?.[key]??[]).find(item=>item.label===label);}

function fieldsFor(map,key){
  const step=map.steps?.[key];
  return (step?.fields??[]).map(([id,label,value,mode,max,optional])=>`<div class="onboarding-field"><label for="agri-field-${escapeHtml(key)}-${escapeHtml(id)}">${escapeHtml(label)}${optional?'<span class="optional-label">Optional</span>':''}</label>${slot(step.slots?.[id],'field-slot')}<p class="field-hint" id="hint-${escapeHtml(key)}-${escapeHtml(id)}"></p></div>`).join('');
}

function renderOne(section,map){
  const key=section.dataset.view;
  if(!map.steps?.[key]&&!['welcome','language','preference','preference-1','preference-2'].includes(key))return;
  const step=map.steps?.[key]??{};
  const controls=map.controls?.[key]??[];
  const back=actionControl(map,key,'Action / Back');
  const primaryName=step.primary?.[0]??(['language','preference','preference-1','preference-2'].includes(key)?'Continue':undefined);
  const primary=primaryName&&actionControl(map,key,primaryName);
  const stage=({preference:1,mobile:2,'mobile-unavailable':2,otp:3,'otp-invalid':3,business:4,identity:5,bank:6,review:7,pending:8,correction:5,'verification-rejected':8})[key];
  const stepNames={1:'Trading preference',2:'Mobile verification',3:'Verify your mobile',4:'Business and location',5:'Identity verification',6:'Bank details',7:'Review and submit',8:'Verification status'};
  const progress=stage?`<div class="onboarding-progress" role="progressbar" aria-label="Onboarding progress" aria-valuemin="1" aria-valuemax="8" aria-valuenow="${stage}" aria-valuetext="Step ${stage} of 8: ${stepNames[stage]}"><span style="--progress:${stage*12.5}%"></span></div><p class="step-label">STEP ${stage} OF 8 <span>${stepNames[stage]}</span></p>`:'';
  let media='';
  if(key==='welcome')media=`<div class="onboarding-art" data-open-pencil-node-id="1675660942:182"></div>`;
  if(key==='pending')media=`<div class="onboarding-art" data-open-pencil-node-id="989915087:388"></div>`;
  if(key==='approved')media=`<div class="onboarding-art" data-open-pencil-node-id="989915087:478"></div>`;
  if(key==='correction')media=`<div class="onboarding-art" data-open-pencil-node-id="989915087:433"></div>`;

  let content='';
  if(key==='welcome'){
    const start=actionControl(map,key,'Get started'),signIn=actionControl(map,key,'Browse produce');
    content=`${media}<h1>Trade your harvest with confidence.</h1><p class="onboarding-copy">A clearer way for growers and buyers to find each other, agree on a price and do business directly.</p><div class="onboarding-actions">${start?tracked(start,'Get started','primary'):''}${signIn?tracked(signIn,'Sign in','secondary'):''}</div>`;
  } else if(key==='language'){
    content=`${progress}<h1>Choose your language</h1><p class="onboarding-copy">You can change this later in your account.</p><div class="choice-list" role="radiogroup" aria-label="App language">${controls.filter(c=>c.language).map(c=>tracked(c,`<span class="choice-copy"><strong>${escapeHtml(c.label)}</strong><small class="choice-subtitle">${c.label==='English'?'Continue in English':c.label==='தமிழ்'?'தமிழில் தொடரவும்':'हिन्दी में जारी रखें'}</small></span><i aria-hidden="true">✓</i>`,'choice-card')).join('')}</div>${tracked(primary,'Continue','primary')}`;
  } else if(['preference','preference-1','preference-2'].includes(key)){
    const cards=[['Buyer','Browse fresh lots and connect with growers.'],['Grower','List your harvest and hear from buyers.'],['Both','Use one account for both sides of the market.']];
    content=`${progress}<h1>How will you use AgriConnect?</h1><p class="onboarding-copy">Choose a starting role. You can switch whenever you need.</p><div class="role-options" role="radiogroup" aria-label="Trading preference">${controls.filter(c=>c.option!=='').map((c,i)=>tracked(c,`<img class="role-card-image" data-role-art="${['buyer','grower','both'][i]}" alt=""><span class="role-text"><strong>${cards[i]?.[0]}</strong><small>${cards[i]?.[1]}</small></span><i aria-hidden="true">✓</i>`,'role-card')).join('')}</div>${tracked(primary,'Continue','primary')}`;
  } else if(key==='introduction'){
    content=`${progress}<h1>A better way to trade</h1><p class="onboarding-copy">Find a lot, agree on a rate and connect directly with the other business.</p><div class="onboarding-feature-list"><p><b>01</b><span>Explore produce and available stock.</span></p><p><b>02</b><span>Agree on price and quantity directly.</span></p><p><b>03</b><span>Keep your business details in one place.</span></p></div>${tracked(primary,'Continue to verification','primary')}`;
  } else if(['mobile','otp','business','bank','location-settings'].includes(key)){
    const locationSettings=key==='location-settings';
    if(locationSettings){step.fields[0][2]='';}
    content=`${progress}<h1>${escapeHtml(step.title)}</h1><p class="onboarding-copy">${escapeHtml(step.copy)}</p>${fieldsFor(map,key)}${key==='business'?'<p class="field-hint">Trading area helps us show nearby produce and buyers. You can leave it blank.</p><button class="onboarding-control location-device" type="button" data-use-location><svg aria-hidden="true"><use href="#icon-search"/></svg><span>Use my current location</span></button>':''}${locationSettings?'<button class="onboarding-control location-device" type="button" data-use-location><svg aria-hidden="true"><use href="#icon-search"/></svg><span>Use my current location</span></button>':''}${key==='otp'?`<div data-onboarding-slot="otp"></div>${tracked(actionControl(map,key,'Resend code'),'Resend code','text-button resend-control')}`:''}${key==='mobile'?`<div class="mobile-help-link">${tracked(actionControl(map,key,'Having trouble receiving a code?'),'Having trouble receiving a code?','text-button')}</div>`:''}${key==='bank'?'<p class="privacy-note"><svg aria-hidden="true"><use href="#icon-lock-keyhole"/></svg> In this demo, the account number stays on this device and is masked in review.</p>':''}${slot(step.slots?.feedback,'form-feedback')}${tracked(primary,primaryName,'primary')}`;
  } else if(key==='identity'){
    const choose=actionControl(map,key,'Choose document');
    content=`${progress}<h1>${escapeHtml(step.title)}</h1><p class="onboarding-copy">${escapeHtml(step.copy)}</p>${fieldsFor(map,key)}<div class="upload-panel"><span class="upload-icon"><svg aria-hidden="true"><use href="#icon-file-text"/></svg></span><strong>Aadhaar document</strong><p>PDF or image · up to 10 MB</p>${tracked(choose,'Choose document','secondary upload-choose')}${slot(step.slots?.['upload-status'],'upload-status sr-only')}<div data-onboarding-slot="identity"></div><div data-onboarding-slot="document"></div></div>${slot(step.slots?.feedback,'form-feedback')}${tracked(primary,'Continue','primary')}`;
  } else if(key==='review'){
    const summaries=[
      ['Mobile number',['mobile'],'Edit Mobile'],
      ['Business details',['business'],'Edit Business'],
      ['Identity documents',['identity'],'Edit Identity'],
      ['Bank details',['bank'],'Edit Bank']
    ];
    content=`${progress}<h1>Review your details</h1><p class="onboarding-copy">Check each section before sending your account for review.</p><div class="review-list">${summaries.map(([label,ids,editLabel])=>{const edit=actionControl(map,key,editLabel);const values=ids.map(id=>slot(step.slots?.['summary:'+id],'review-value')).join('');return `<section class="review-row"><div><span>${label}</span><div class="review-values">${values}</div></div>${edit?tracked(edit,'Edit','review-edit'):''}</section>`}).join('')}</div>${slot(step.slots?.feedback,'form-feedback')}${tracked(primary,'Submit for verification','primary')}`;
  } else if(['otp-invalid','mobile-unavailable','verification-rejected'].includes(key)){
    const states={
      'otp-invalid':{label:'Code issue',title:'That code didn’t match',copy:'Check the latest text message and try the six-digit code again.',detail:'Your mobile number is unchanged.',kind:'code',primary:'Try again',secondary:'Change mobile number'},
      'mobile-unavailable':{label:'Mobile verification',title:'We can’t verify this number right now',copy:'We couldn’t send a verification code. Check your connection and try again, or update your mobile number.',detail:'Your details are saved on this device.',kind:'mobile',primary:'Try again',secondary:'Change mobile number'},
      'verification-rejected':{label:'Verification update',title:'We couldn’t verify your details',copy:'Some information needs another look. Review your details or contact support for help.',detail:'Your application is saved so you can review the details.',kind:'rejected',primary:'Contact support',secondary:'Review details'}
    };
    const state=states[key];
    const illustration=state.kind==='mobile'?'<svg viewBox="0 0 64 64" aria-hidden="true"><rect x="21" y="8" width="22" height="46" rx="5"/><path d="M28 15h8M29 47h6M13 23l-5 9 5 9M51 23l5 9-5 9"/><path d="M28 29h8M32 25v8"/></svg>':state.kind==='code'?'<svg viewBox="0 0 64 64" aria-hidden="true"><rect x="9" y="15" width="46" height="34" rx="9"/><path d="M18 27h5M28 27h5M38 27h5M18 37h5M28 37h5M43 36v5M43 47v.1"/></svg>':'<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M32 9 52 17v13c0 12-8 20-20 26C20 50 12 42 12 30V17l20-8Z"/><path d="m24 25 16 16M40 25 24 41"/></svg>';
    const primaryAction=actionControl(map,key,state.primary),secondaryAction=actionControl(map,key,state.secondary);
    content=`${progress}<div class="onboarding-state-art" data-state="${state.kind}">${illustration}</div><p class="onboarding-state-label">${state.label}</p><h1>${state.title}</h1><p class="onboarding-copy">${state.copy}</p><div class="onboarding-state-detail"><strong>${state.kind==='rejected'?'What you can do':'Next step'}</strong><span>${state.detail}</span></div><div class="onboarding-state-actions">${tracked(primaryAction,state.primary,'primary')}${tracked(secondaryAction,state.secondary,'secondary')}</div>`;
  } else if(key==='pending'||key==='approved'||key==='correction'){
    const title=key==='pending'?'Your details are being reviewed':key==='approved'?'You’re ready to trade':'We need a clearer document';
    const copy=key==='pending'?'We’ll check your business details and document. You can come back to see the status.':key==='approved'?'Your account has been verified. Start exploring produce and trading opportunities.':'The document image was too faint to verify. Replace it with a clear copy to continue.';
    const status=key==='pending'?'<div class="status-badge"><span></span> Verification in progress</div>':'';
    const primaryLabel=key==='pending'?'Check status':key==='approved'?'Open marketplace':'Replace document';
    content=`${progress}${media}<div class="completion-copy"><h1>${title}</h1><p class="onboarding-copy">${copy}</p>${status}${key==='approved'?slot(step.slots?.['preference-summary'],'approved-summary'):''}</div>${slot(step.slots?.feedback,'form-feedback')}${tracked(primary,primaryLabel,'primary')}${key==='correction'&&actionControl(map,key,'Back to status')?tracked(actionControl(map,key,'Back to status'),'Back to status','secondary'):''}${key==='correction'?tracked(actionControl(map,key,'Contact support'),'Contact support','text-button'):''}`;
  }
  const backButton=back?`<span class="control-binding" ${String(back.id).startsWith('agri-')?'data-agri-control-id':'data-open-pencil-node-id'}="${escapeHtml(back.id)}"></span>`:'';
  const brand=key==='welcome'?'<header class="onboarding-header"><span class="brand-small">AgriConnect</span></header>':`<header class="onboarding-header">${backButton}<span class="brand-small">Agri<span>Connect</span></span><span class="header-spacer"></span></header>`;
  const frame=`<div class="onboarding-shell" data-onboarding-view="${escapeHtml(key)}">${brand}<div class="onboarding-body">${content}</div><div data-onboarding-slot="document"></div><div data-onboarding-slot="identity"></div><div data-onboarding-slot="otp"></div></div>`;
  section.innerHTML=frame;
}

export function renderOnboarding(map){
  if(!map?.steps||!map?.controls)return;
  document.querySelectorAll('.screen[data-view]').forEach(section=>renderOne(section,map));
}

export const onboardingRendererSource=[
  ['escapeHtml',escapeHtml],['tracked',tracked],['slot',slot],['actionControl',actionControl],
  ['fieldsFor',fieldsFor],['renderOne',renderOne],['renderOnboarding',renderOnboarding]
].map(([name,fn])=>`const ${name} = ${fn.toString()};`).join('\n');
