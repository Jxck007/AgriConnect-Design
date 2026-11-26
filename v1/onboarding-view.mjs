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
  return (step?.fields??[]).map(([id,label,value,mode])=>`<div class="onboarding-field"><label for="agri-field-${escapeHtml(key)}-${escapeHtml(id)}">${escapeHtml(label)}</label>${slot(step.slots?.[id],'field-slot')}<p class="field-hint" id="hint-${escapeHtml(key)}-${escapeHtml(id)}"></p></div>`).join('');
}

function renderOne(section,map){
  const key=section.dataset.view;
  if(!map.steps?.[key]&&!['welcome','language','preference','preference-1','preference-2'].includes(key))return;
  const step=map.steps?.[key]??{};
  const controls=map.controls?.[key]??[];
  const back=actionControl(map,key,'Action / Back');
  const primaryName=step.primary?.[0]??(['language','preference','preference-1','preference-2'].includes(key)?'Continue':undefined);
  const primary=primaryName&&actionControl(map,key,primaryName);
  const stage=({preference:1,'preference-1':1,'preference-2':1,location:2,mobile:3,otp:4,business:5,pan:6,aadhaar:7,bank:8,review:9,pending:10,correction:7})[key];
  const stepNames={1:'Trading preference',2:'Your trading area',3:'Mobile verification',4:'Verify your mobile',5:'Business details',6:'PAN verification',7:'Aadhaar verification',8:'Bank details',9:'Review and submit',10:'Verification status'};
  const progress=stage?`<div class="onboarding-progress" role="progressbar" aria-label="Onboarding progress" aria-valuemin="1" aria-valuemax="10" aria-valuenow="${stage}" aria-valuetext="Step ${stage} of 10: ${stepNames[stage]}"><span style="--progress:${stage*10}%"></span></div><p class="step-label">STEP ${stage} OF 10 <span>${stepNames[stage]}</span></p>`:'';
  let media='';
  if(key==='welcome')media=`<div class="onboarding-art" data-open-pencil-node-id="1675660942:182"></div>`;
  if(['preference','preference-1','preference-2'].includes(key))media=`<div class="onboarding-art role-art" data-open-pencil-node-id="1675660942:${[294,361,427][Number(key.slice(-1))||0]}"></div>`;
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
    const cards=[['Buy produce','Buyer','Browse fresh lots and connect with growers.','icon-box'],['Sell produce','Grower','List your harvest and hear from buyers.','icon-sprout'],['Buy and sell','Both','Use one account for both sides of the market.','icon-handshake']];
    content=`${progress}<h1>How will you use AgriConnect?</h1><p class="onboarding-copy">Choose a starting role. You can switch whenever you need.</p><div class="role-options" role="radiogroup" aria-label="Trading preference">${controls.filter(c=>c.option!=='').map((c,i)=>tracked(c,`<span class="role-icon"><svg aria-hidden="true"><use href="#${cards[i]?.[3]??'icon-sprout'}"/></svg></span><span class="role-text"><strong>${cards[i]?.[1]}</strong><small>${cards[i]?.[2]}</small></span><i aria-hidden="true">✓</i>`,'role-card')).join('')}</div><div class="role-guidance" aria-live="polite">${slot(step.slots?.guidance??({'preference':'1675660942:293','preference-1':'1675660942:360','preference-2':'1675660942:426'}[key]),'guidance-copy')}</div>${media}${tracked(primary,'Continue','primary')}`;
  } else if(key==='location'){
    content=`${progress}<span class="feature-icon"><svg aria-hidden="true"><use href="#icon-globe"/></svg></span><h1>Where do you trade?</h1><p class="onboarding-copy">Your area helps surface nearby produce and trading partners. Location is optional, and you can add it later.</p><div class="onboarding-field"><label for="location-query">Village, town or district <span class="optional-label">Optional</span></label><div class="input-shell"><input id="location-query" name="location" autocomplete="address-level2" placeholder="e.g. Ratnagiri, Maharashtra"></div><p class="field-hint">Your browser will ask before using your current location. You can enter your area instead.</p></div><button class="onboarding-control location-device" type="button" data-use-location><svg aria-hidden="true"><use href="#icon-search"/></svg><span>Use my current location</span></button>${tracked(primary,'Continue','primary')}`;
  } else if(key==='introduction'){
    content=`${progress}<h1>A better way to trade</h1><p class="onboarding-copy">Find a lot, agree on a rate and connect directly with the other business.</p><div class="onboarding-feature-list"><p><b>01</b><span>Explore produce and available stock.</span></p><p><b>02</b><span>Agree on price and quantity directly.</span></p><p><b>03</b><span>Keep your business details in one place.</span></p></div>${tracked(primary,'Continue to verification','primary')}`;
  } else if(['mobile','otp','business','pan','bank'].includes(key)){
    const hints={mobile:'We’ll send a one-time code. Your number stays private on your profile.',otp:'Enter the code sent to your mobile. It expires after a short time.',business:'Use the business name and address you trade under.',pan:'Your PAN is used only for account verification.',bank:'Use an account registered to your business. Account details are masked in review.'};
    content=`${progress}<h1>${escapeHtml(step.title)}</h1><p class="onboarding-copy">${escapeHtml(step.copy)}</p>${fieldsFor(map,key)}${key==='otp'?`<div data-onboarding-slot="otp"></div>${tracked(actionControl(map,key,'Resend code'),'Resend code','text-button resend-control')}`:''}${key==='bank'?'<p class="privacy-note"><svg aria-hidden="true"><use href="#icon-lock-keyhole"/></svg> In this demo, the account number stays on this device and is masked in review.</p>':''}${slot(step.slots?.feedback,'form-feedback')}${tracked(primary,primaryName,'primary')}`;
  } else if(key==='aadhaar'){
    const choose=actionControl(map,key,'Choose document');
    content=`${progress}<h1>Upload your Aadhaar</h1><p class="onboarding-copy">Choose a clear image or PDF. Make sure every detail can be read.</p><div class="upload-panel"><span class="upload-icon"><svg aria-hidden="true"><use href="#icon-file-text"/></svg></span><strong>Identity document</strong><p>PDF or image · up to 10 MB</p>${tracked(choose,'Choose document','secondary upload-choose')}${slot(step.slots?.['upload-status'],'upload-status sr-only')}<div data-onboarding-slot="identity"></div><div data-onboarding-slot="document"></div></div>${slot(step.slots?.feedback,'form-feedback')}${tracked(primary,'Continue','primary')}`;
  } else if(key==='review'){
    const summaries=[
      ['Mobile number',['mobile'],'Edit Mobile'],
      ['Business details',['business'],'Edit Business'],
      ['Identity documents',['pan','aadhaar'],'Edit PAN'],
      ['Bank details',['bank'],'Edit Bank']
    ];
    content=`${progress}<h1>Review your details</h1><p class="onboarding-copy">Check each section before sending your account for review.</p><div class="review-list">${summaries.map(([label,ids,editLabel])=>{const edit=actionControl(map,key,editLabel);const values=ids.map(id=>slot(step.slots?.['summary:'+id],'review-value')).join('');return `<section class="review-row"><div><span>${label}</span><div class="review-values">${values}</div></div>${edit?tracked(edit,'Edit','review-edit'):''}</section>`}).join('')}</div>${slot(step.slots?.feedback,'form-feedback')}${tracked(primary,'Submit for verification','primary')}`;
  } else if(key==='pending'||key==='approved'||key==='correction'){
    const title=key==='pending'?'Your details are being reviewed':key==='approved'?'You’re ready to trade':'We need a clearer document';
    const copy=key==='pending'?'We’ll check your business details and document. You can come back to see the status.':key==='approved'?'Your account has been verified. Start exploring produce and trading opportunities.':'The document image was too faint to verify. Replace it with a clear copy to continue.';
    const status=key==='pending'?'<div class="status-badge"><span></span> Verification in progress</div>':'';
    const primaryLabel=key==='pending'?'Check status':key==='approved'?'Open marketplace':'Replace document';
    content=`${progress}${media}<div class="completion-copy"><h1>${title}</h1><p class="onboarding-copy">${copy}</p>${status}${key==='approved'?slot(step.slots?.['preference-summary'],'approved-summary'):''}</div>${slot(step.slots?.feedback,'form-feedback')}${tracked(primary,primaryLabel,'primary')}${key==='correction'&&actionControl(map,key,'Back to status')?tracked(actionControl(map,key,'Back to status'),'Back to status','secondary'):''}`;
  }
  const backButton=back?`<span class="control-binding" ${String(back.id).startsWith('agri-')?'data-agri-control-id':'data-open-pencil-node-id'}="${escapeHtml(back.id)}"></span>`:'';
  const brand=key==='welcome'?'<header class="onboarding-header"><span class="brand-small">AgriConnect</span></header>':`<header class="onboarding-header">${backButton}<span class="brand-small">Agri<span>Connect</span></span><span class="header-spacer"></span></header>`;
  const frame=`<div class="onboarding-shell" data-onboarding-view="${escapeHtml(key)}">${brand}<div class="onboarding-body">${content}</div><div data-onboarding-slot="document"></div><div data-onboarding-slot="identity"></div><div data-onboarding-slot="otp"></div></div>`;
  section.innerHTML=frame;
}

export function renderOnboarding(map){
  if(!map?.steps||!map?.controls)return;
  map.steps.location??={title:'Trading area',copy:'Choose an area to see relevant produce and trading partners.',slots:{},fields:[],primary:['Continue','mobile'],back:'preference'};
  map.controls.location??=[{id:'agri-location-back',label:'Action / Back',aim:'preference',option:'',language:''},{id:'agri-location-continue',label:'Continue',aim:'mobile',option:'',language:''}];
  if(!document.querySelector('.screen[data-view="location"]')){const section=document.createElement('section');section.className='screen';section.dataset.view='location';section.dataset.routeId='onboarding.location';section.setAttribute('aria-label','Trading area');section.hidden=true;document.querySelector('main')?.append(section);}
  document.querySelectorAll('.screen[data-view]').forEach(section=>renderOne(section,map));
  const location=document.querySelector('.screen[data-view="location"]');
  if(location){
    const field=location.querySelector('#location-query');
    try{field.value=JSON.parse(localStorage.getItem('agriconnect-onboarding-demo')??'{}').location??'';}catch{}
    field?.addEventListener('input',()=>{try{const draft=JSON.parse(localStorage.getItem('agriconnect-onboarding-demo')??'{}');draft.location=field.value;localStorage.setItem('agriconnect-onboarding-demo',JSON.stringify(draft));}catch{}});
    location.querySelector('[data-use-location]')?.addEventListener('click',()=>{
      const button=location.querySelector('[data-use-location]');
      if(!navigator.geolocation){button.querySelector('span').textContent='Enter your area above';return;}
      button.disabled=true;button.querySelector('span').textContent='Finding your location…';
      navigator.geolocation.getCurrentPosition(position=>{field.value=`${position.coords.latitude.toFixed(4)}, ${position.coords.longitude.toFixed(4)}`;field.dispatchEvent(new Event('input',{bubbles:true}));button.querySelector('span').textContent='Location added';button.disabled=false;},()=>{button.querySelector('span').textContent='Could not access location · enter it above';button.disabled=false;},{timeout:8000,maximumAge:300000});
    });
  }
}

export const onboardingRendererSource=[
  ['escapeHtml',escapeHtml],['tracked',tracked],['slot',slot],['actionControl',actionControl],
  ['fieldsFor',fieldsFor],['renderOne',renderOne],['renderOnboarding',renderOnboarding]
].map(([name,fn])=>`const ${name} = ${fn.toString()};`).join('\n');
