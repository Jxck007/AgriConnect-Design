export function onboardingClient(map, show, current, preferences) {
  map.controls.language.find(c=>c.label==='Continue').aim='preference';
  map.steps.mobile.primary[1]='otp';
  map.controls.mobile.find(c=>c.label==='Action / Back').aim='preference';
  map.steps.otp.primary[1]='business';
  map.controls.otp.find(c=>c.label==='Verify code').aim='business';
  map.controls.preference.find(c=>c.label==='Continue').aim='mobile';
  map.controls.preference.find(c=>c.label==='Action / Back').aim='language';
  map.controls.business.find(c=>c.label==='Action / Back').aim='otp';
  map.controls.identity.find(c=>c.label==='Action / Back').aim='business';
  map.controls.identity.find(c=>c.label==='Continue').aim='bank';
  map.controls.bank.find(c=>c.label==='Action / Back').aim='identity';
  const byId=id=>[...document.querySelectorAll('[data-open-pencil-node-id],[data-agri-control-id]')].find(node=>node.dataset.openPencilNodeId===id||node.dataset.agriControlId===id);
  const step=key=>map.steps[key];
  const slot=(key,name)=>byId(step(key)?.slots[name]);
  const fields={};
  const service=map.service;
  const draftStore='agriconnect-onboarding-demo';
  let saved={};try{saved=JSON.parse(localStorage.getItem(draftStore))??{};}catch{}
  saved.values=saved.values??{};
  saved.values.business=saved.values.business??{};saved.values.identity=saved.values.identity??{};
  if(saved.location&&!saved.values.business.location)saved.values.business.location=saved.location;
  if(saved.values.pan?.pan&&!saved.values.identity.pan)saved.values.identity.pan=saved.values.pan.pan;
  if(['location'].includes(saved.resumeStep))saved.resumeStep='business';
  if(['pan','aadhaar'].includes(saved.resumeStep))saved.resumeStep='identity';
  delete saved.location;delete saved.values.pan;delete saved.values.aadhaar;
  let signinMode=Boolean(saved.signinMode);
  const persist=()=>{try{saved.values=Object.fromEntries(Object.entries(fields).map(([key,items])=>[key,Object.fromEntries(Object.entries(items).map(([id,input])=>[id,input.value]))]));saved.documentFile=documentFile;saved.signinMode=signinMode;saved.preference=preferences().goal;saved.language=preferences().language;localStorage.setItem(draftStore,JSON.stringify(saved));}catch{}};
  const overlay=document.querySelector('#action-sheet');
  const notification=document.querySelector('#sms-notification');
  let code='', expires=0, resendAt=0, arrived=false, otpVerified=false, codeTimer=0, generation=0;
  let documentFile=saved.documentFile??null, previousFile=null, progress=0, reviewResult=saved.reviewResult??'', reviewedAt=saved.reviewedAt??0, reviewTimer=0, uploadTimer=0, uploadCancelled=false;
  let returnToReview=false, replacing=false, busy=false, notificationTimer=0;
  const files=[
    {name:'aadhaar-front.pdf',size:'248 KB',kind:'PDF',readable:true},
    {name:'aadhaar-photo.jpg',size:'1.2 MB',kind:'JPG',readable:false},
    {name:'aadhaar-details-review.pdf',size:'302 KB',kind:'PDF',readable:true,outcome:'rejected'}
  ];
  const element=(tag,copy,cls)=>{
    const n=document.createElement(tag);
    if(copy)n.textContent=copy;
    if(cls)n.className=cls;
    return n;
  };
  function note(key,copy,tone='error'){
    const box=slot(key,'feedback');
    if(!box)return;
    box.textContent=copy;
    box.dataset.tone=tone;
    box.setAttribute('role',tone==='error'?'alert':'status');
  }
  function action(label,run,cls=''){
    const button=element('button',label,cls);
    button.type='button';
    button.addEventListener('click',run);
    return button;
  }
  function sheet(title,body,actions=[]){
    overlay.querySelector('h2').textContent=title;
    overlay.querySelector('.sheet-body').replaceChildren(...body);
    overlay.querySelector('.sheet-actions').replaceChildren(...actions);
    if(!overlay.open)overlay.showModal();
  }
  function pending(node,copy,done,delay=550){
    if(busy)return;
    busy=true;
    const label=node.querySelector('span'), original=label?.textContent;
    if(label)label.textContent=copy;
    node.setAttribute('aria-busy','true');node.setAttribute('aria-disabled','true');
    const origin=current();
    setTimeout(()=>{
      busy=false;
      if(label)label.textContent=original;
      node.removeAttribute('aria-busy');node.removeAttribute('aria-disabled');
      if(origin===current())done();
    },delay);
  }
  function activateAutofill(){
    if(!arrived||Date.now()>=expires)return;
    fields.otp.otp.value=code;
    fields.otp.otp.removeAttribute('aria-invalid');
    notification.hidden=true;
    note('otp','Code filled from Messages.','info');
    fields.otp.otp.focus();
  }
  const otpExtras=element('div','', 'otp-tools');
  const expiryText=element('p');
  const autofill=action('Use code from Messages',activateAutofill,'text-button');
  otpExtras.append(expiryText,autofill);
  document.querySelector('[data-view="otp"] [data-onboarding-slot="otp"]').append(otpExtras);
  const resendNode=byId(map.controls.otp.find(c=>c.aim==='@resend').id);
  const otpMode=format=>String(Math.floor(format/60)).padStart(2,'0')+':'+String(format%60).padStart(2,'0');
  function otpTick(){
    const left=Math.max(0,Math.ceil((resendAt-Date.now())/1000));
    const valid=Math.max(0,Math.ceil((expires-Date.now())/1000));
    const label=resendNode.querySelector('span');
    label.textContent=left?'Resend code in '+otpMode(left):code&&!valid?'Request a new code':'Resend code';
    resendNode.setAttribute('aria-label',label.textContent);
    resendNode.setAttribute('aria-disabled',String(Boolean(left)));
    expiryText.textContent=otpVerified?'Mobile verified. Continue to your preference.':!code?'Waiting for a text message':valid?'Code expires in '+otpMode(valid):'Code expired. Request a new code.';
    autofill.hidden=!(arrived&&valid);
    if(!valid)notification.hidden=true;
  }
  function issueCode(){
    const digits=new Uint32Array(1);
    crypto.getRandomValues(digits);
    const next=String(100000+digits[0]%900000);
    code=next===code?String(100000+(digits[0]+1)%900000):next;
    const sent=++generation;
    expires=Date.now()+service.otpLifetimeMs;
    resendAt=Date.now()+service.resendMs;
    arrived=false;otpVerified=false;
    fields.otp.otp.value='';
    fields.otp.otp.removeAttribute('aria-invalid');
    note('otp','');
    notification.hidden=true;
    clearTimeout(notificationTimer);
    clearInterval(codeTimer);codeTimer=setInterval(otpTick,200);otpTick();
    notificationTimer=setTimeout(()=>{
      if(sent!==generation)return;
      arrived=true;otpTick();
      if(current()!=='otp')return;
      notification.querySelector('.sms-copy').textContent=code+' is your AgriConnect verification code.';
      notification.hidden=false;
      setTimeout(()=>{if(sent===generation)notification.hidden=true;},service.notificationMs);
    },service.deliveryMs);
  }
  notification.querySelector('.sms-use').addEventListener('click',activateAutofill);
  notification.querySelector('.sms-close').addEventListener('click',()=>{notification.hidden=true;});
  const identityTools=element('div','','identity-tools');
  const identityStatus=element('p','No document attached');identityStatus.setAttribute('role','status');
  identityTools.append(identityStatus);
  document.querySelector('[data-view="identity"] [data-onboarding-slot="identity"]').append(identityTools);
  const documentTools=element('div','','document-tools');
  const meter=element('progress');meter.max=100;meter.setAttribute('aria-label','Upload progress');
  const docStatus=element('p');docStatus.setAttribute('role','status');
  const viewFile=action('View attachment',()=>viewDocument(documentFile),'text-button');
  const cancelUpload=action('Cancel upload',()=>{clearInterval(uploadTimer);progress=0;documentFile=previousFile;previousFile=null;uploadCancelled=true;drawDocument();persist();const message=documentFile?'Upload cancelled. Your previous attachment is still selected.':'Upload cancelled. Choose a document to retry.';identityStatus.textContent=documentFile?`${documentFile.name} · ${message}`:message;note('identity',message,'info');},'text-button');
  documentTools.append(meter,docStatus,viewFile,cancelUpload);
  document.querySelector('[data-view="identity"] [data-onboarding-slot="document"]').append(documentTools);
  function drawDocument(){
    slot('identity','upload-status').textContent=documentFile?documentFile.name:progress?'Uploading document…':'No document attached';
    meter.hidden=!(progress>0&&progress<100);
    meter.value=progress;
    viewFile.hidden=!documentFile;
    const uploading=progress>0&&progress<100;
    documentTools.hidden=!(documentFile||uploading);
    cancelUpload.hidden=!uploading;
    identityStatus.textContent=documentFile?documentFile.name:uploading?'Uploading · '+progress+'%':'No document attached';
    const next=byId(map.controls.identity.find(c=>c.label==='Continue').id);
    next.setAttribute('aria-disabled',String(uploading));
    docStatus.textContent=documentFile?documentFile.kind+' · '+documentFile.size:progress?'Uploading · '+progress+'%':'';
    const pick=byId(map.controls.identity.find(c=>c.aim==='@upload').id);
    pick.querySelector('span').textContent=documentFile?'Replace document':uploadCancelled?'Retry upload':'Choose document';
    pick.setAttribute('aria-label',pick.querySelector('span').textContent);
  }
  function upload(file){
    overlay.close();
    previousFile=documentFile;documentFile=null;uploadCancelled=false;progress=1;drawDocument();
    const start=Date.now();
    uploadTimer=setInterval(()=>{
      progress=Math.min(100,Math.round((Date.now()-start)*100/service.uploadMs));
      if(progress===100){clearInterval(uploadTimer);documentFile=file;previousFile=null;persist();}
      drawDocument();
    },90);
  }
  function viewDocument(file){
    if(!file)return;
    const card=element('div','','document-paper');
    card.append(element('strong','Identity document'),element('p','Name · K. Rao'),element('p','Document number · •••• •••• 0105'),element('p','Address · Ratnagiri, Maharashtra'));
    if(!file.readable)card.classList.add('faint-document');
    sheet(file.name,[card,element('p',file.kind+' · '+file.size)],
      [action('Close',()=>overlay.close())]);
  }
  function chooseDocument(){
    if(progress>0&&progress<100)return;
    const choices=files.map(file=>action(file.name+' · '+file.size,()=>{
      sheet(file.name,[element('p','Attach this file to your verification request?')],
        [action('Attach file',()=>upload(file)),action('Choose another file',chooseDocument,'secondary')]);
    },'file-choice'));
    sheet('Choose a document',[element('p','Recent files'),...choices],[action('Cancel',()=>overlay.close(),'secondary')]);
  }
  document.querySelectorAll('[data-use-location]').forEach(locationButton=>locationButton.addEventListener('click',()=>{
    const settings=locationButton.closest('[data-view="location-settings"]');
    const input=settings?fields['location-settings'].location:fields.business.location;
    if(!navigator.geolocation){locationButton.querySelector('span').textContent='Enter your area above';return;}
    locationButton.disabled=true;locationButton.querySelector('span').textContent='Finding your location…';
    navigator.geolocation.getCurrentPosition(position=>{input.value=`${position.coords.latitude.toFixed(4)}, ${position.coords.longitude.toFixed(4)}`;input.dispatchEvent(new Event('input',{bubbles:true}));locationButton.querySelector('span').textContent='Location added';locationButton.disabled=false;},()=>{locationButton.querySelector('span').textContent='Could not access location · enter it above';locationButton.disabled=false;},{timeout:8000,maximumAge:300000});
  }));
  function checkStatus(){
    if(reviewResult&&Date.now()>=reviewedAt){show(reviewResult);return;}
    const status=slot('pending','verification-status');
    if(status)status.textContent='Still under review';
  }
  function submit(){
    reviewResult=documentFile.outcome==='rejected'?map.serviceRoutes.rejected:documentFile.readable?map.serviceRoutes.verified:map.serviceRoutes.unreadable;
    reviewedAt=Date.now()+service.reviewMs;
    saved.reviewResult=reviewResult;saved.reviewedAt=reviewedAt;persist();
    clearTimeout(reviewTimer);
    reviewTimer=setTimeout(()=>{if(current()==='pending')checkStatus();},service.reviewMs);
    show('pending');
  }
  for(const [key,d] of Object.entries(map.steps)){
    fields[key]={};
    for(const [id,label,value,mode,max] of d.fields??[]){
      const holder=slot(key,id);
      const input=element('input');
      input.id='agri-field-'+key+'-'+id;
      if(mode==='tel')input.type='tel';
      input.value=value;input.inputMode=mode;input.maxLength=max;
      if(saved.values?.[key]?.[id]!==undefined)input.value=saved.values[key][id];
      input.autocomplete=key==='otp'?'one-time-code':'off';input.spellcheck=false;
      if(key==='bank'&&id==='account')input.type='password';
      input.setAttribute('aria-label',label);
      input.addEventListener('input',()=>{input.removeAttribute('aria-invalid');note(key,'');persist();});
      input.addEventListener('keydown',e=>{
        if(e.key!=='Enter')return;
        e.preventDefault();
        byId(map.controls[key].find(c=>c.aim===d.primary[1]).id).click();
      });
      holder.replaceChildren(input);fields[key][id]=input;
    }
  }
  if(fields['location-settings']?.location&&!fields['location-settings'].location.value)fields['location-settings'].location.value=saved.values.business.location??'';
  document.querySelector('#signin-back')?.addEventListener('click',()=>show('welcome'));
  document.querySelector('#signin-create')?.addEventListener('click',()=>{
    if(saved.resumeStep){show(saved.resumeStep);return;}
    signinMode=false;saved.signinMode=false;localStorage.removeItem(draftStore);show('language');
  });
  document.querySelector('#signin-send')?.addEventListener('click',()=>{
    const mobile=document.querySelector('#signin-mobile'), feedback=document.querySelector('#signin-error');
    const entered=(mobile?.value??'').replace(/\D/g,'');
    const known=(fields.mobile.mobile.value||step('mobile').fields[0][2]).replace(/\D/g,'');
    const hasAccount=Boolean(window.agriSession?.().returning||saved.resumeStep);
    feedback.hidden=true;feedback.textContent='';
    if(!/^\d{10}$/.test(entered)){feedback.textContent='Enter a 10-digit mobile number.';feedback.hidden=false;mobile?.focus();return;}
    if(!hasAccount){feedback.textContent='No saved demo account was found. Choose Create account to register.';feedback.hidden=false;return;}
    if(entered!==known){feedback.textContent='Use the mobile number saved with this demo account.';feedback.hidden=false;mobile?.focus();return;}
    signinMode=true;saved.signinMode=true;fields.mobile.mobile.value=mobile.value;persist();show('mobile');
  });
  function validate(key){
    if(key==='otp'){
      if(otpVerified)return true;
      if(!code||Date.now()>=expires){note(key,'This code has expired. Request a new one.');return false;}
      if(fields.otp.otp.value!==code){
        fields.otp.otp.setAttribute('aria-invalid','true');
        show('otp-invalid');return false;
      }
      return true;
    }
    for(const [id,label,value,mode,max,optional] of step(key)?.fields??[]){
      const input=fields[key][id];
      const entered=input.value.trim();
      if(optional&&!entered)continue;
      const rules={mobile:v=>/^\d{10}$/.test(v.replace(/\s/g,'')),name:v=>v.length>=2,address:v=>v.length>=3,pin:v=>/^\d{6}$/.test(v),pan:v=>/^[A-Z]{5}\d{4}[A-Z]$/i.test(v),holder:v=>v.length>=2,account:v=>/^\d{9,18}$/.test(v),ifsc:v=>/^[A-Z]{4}0[A-Z0-9]{6}$/i.test(v)};
      if(!entered||!(rules[id]?.(entered)??true)){
        input.setAttribute('aria-invalid','true');input.focus();
        note(key,'Check your '+label.toLowerCase()+'.');return false;
      }
    }
    if(key==='identity'&&!documentFile){
      note(key,progress?'Wait for the upload to finish.':'Choose a document to continue.');return false;
    }
    return true;
  }
  function showStep(key){
    if(key==='signin'||key==='welcome')return;
    if(key==='mobile'&&window.agriAccountMobileChange&&fields.mobile?.mobile)fields.mobile.mobile.value=window.agriAccountMobileChange;
    saved.current=key;
    if(key==='approved'){saved.complete=true;saved.resumeStep='';}
    else if(!(signinMode&&['mobile','otp'].includes(key))){saved.complete=false;saved.resumeStep=key==='otp'?'mobile':key;}
    if(key!=='otp')notification.hidden=true;
    if(key==='otp')otpTick();
    if(key==='identity')drawDocument();
    if(key==='identity'||key==='bank'){
      const issues=window.agriVerificationIssues?.()??{};
      const issue=issues[key]??(key==='identity'?issues.pan??issues.aadhaar:undefined);
      if(issue?.reason)note(key,issue.reason,'error');
    }
    if(key==='review'){
      const identity=slot(key,'summary:identity');if(identity)identity.textContent=fields.identity.pan.value.slice(0,5)+'••••'+fields.identity.pan.value.slice(-1)+' · '+(documentFile?.name??'No Aadhaar attached');
      const business=slot(key,'summary:business');if(business)business.textContent=[fields.business.name.value,fields.business.address.value,fields.business.location.value].filter(Boolean).join(' · ');
      const mobile=slot(key,'summary:mobile');if(mobile)mobile.textContent='+91 ••••• •'+fields.mobile.mobile.value.replace(/\D/g,'').slice(-4);
      const bank=slot(key,'summary:bank');if(bank)bank.textContent='Account ending •••• '+fields.bank.account.value.slice(-4);
    }
    if(key==='approved')slot(key,'preference-summary').textContent='Trading preference · '+['Buy produce','Sell produce','Buy and sell'][preferences().goal];
    persist();
  }
  function route(key,control,node){
    if(!step(key))return false;
    if(busy||node.getAttribute('aria-disabled')==='true')return true;
    const dest=control.aim;
    if(dest==='@resend'){
      if(Date.now()>=resendAt)pending(node,'Sending code…',issueCode);
      return true;
    }
    if(dest==='@retryOtp'){
      fields.otp.otp.value='';fields.otp.otp.removeAttribute('aria-invalid');show('otp');fields.otp.otp.focus();return true;
    }
    if(dest==='@changeMobile'){show('mobile');fields.mobile.mobile.focus();return true;}
    if(dest==='@retryMobile'){
      if(!validate('mobile')){show('mobile');return true;}
      pending(node,'Sending code…',()=>{show('otp');issueCode();});return true;
    }
    if(dest==='@support'){
      if(window.agriOpen?.('contact-support',key))return true;
      show('welcome');return true;
    }
    if(control.label==='Action / Back'&&window.agriAccountMobileChange){const mobile=window.agriAccountMobileChange;window.agriAccountMobileChange=null;window.agriOpen?.('account-mobile-cancel',mobile);return true;}
    if(dest==='@upload'){chooseDocument();return true;}
    if(dest==='@status'){pending(node,'Checking status…',checkStatus);return true;}
    if(key==='review'&&control.label.startsWith('Edit ')){returnToReview=true;show(dest);return true;}
    if(key==='correction'&&dest==='identity'){replacing=true;show(dest);return true;}
    if(control.label==='Action / Back'){
      if(replacing&&key==='identity'){replacing=false;show('correction');return true;}
      if(returnToReview){returnToReview=false;show('review');}
      else show(dest);
      return true;
    }
    if(dest!==step(key).primary[1])return false;
    if(!validate(key))return true;
    note(key,'');
    if(key==='identity'){window.agriResolveVerificationIssue?.('pan');window.agriResolveVerificationIssue?.('aadhaar');}
    if(key==='bank')window.agriResolveVerificationIssue?.(key);
    if(key==='mobile'){
      pending(node,'Sending code…',()=>{show('otp');issueCode();});return true;
    }
    if(key==='review'){
      if(!documentFile){show('identity');return true;}
      sheet('Submit for verification?',[element('p','We’ll review your account details and uploaded document.')],
        [action('Submit',()=>{overlay.close();pending(node,'Submitting…',submit);}),action('Keep editing',()=>overlay.close(),'secondary')]);
      return true;
    }
    const reviewReturn=returnToReview||replacing;
    const next=reviewReturn?'review':dest;
    if(next==='review'){returnToReview=false;replacing=false;}
    if(key==='otp'){
      pending(node,'Verifying…',()=>{otpVerified=true;code='';expires=0;clearInterval(codeTimer);notification.hidden=true;if(window.agriAccountMobileChange){const mobile=window.agriAccountMobileChange;window.agriAccountMobileChange=null;window.agriOpen?.('account-mobile-verified',mobile);return;}if(signinMode){signinMode=false;saved.signinMode=false;persist();if(window.agriSession?.().returning&&!reviewReturn){window.agriOpen('authenticated');return;}if(saved.resumeStep){const resume=saved.resumeStep;show(resume);return;}show('signin');const feedback=document.querySelector('#signin-error');if(feedback){feedback.textContent='This account needs registration. Choose Create account to continue.';feedback.hidden=false;}return;}if(window.agriSession?.().returning&&!reviewReturn){window.agriOpen('authenticated');}else show(next);});return true;
    }
    show(next);return true;
  }
  function resume(){return !saved.complete&&saved.resumeStep&&document.querySelector('[data-view="'+saved.resumeStep+'"]')?saved.resumeStep:'';}
  return {route,showStep,resume};
}
