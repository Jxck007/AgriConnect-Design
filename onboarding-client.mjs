export function onboardingClient(map, show, current, preferences) {
  const draft = {};
  let attached = false;
  let correction = false;
  let busy = false;
  let edit = false;
  const layer = id => document.querySelector('[data-open-pencil-node-id="'+id+'"]');
  const step = key => map.steps[key];
  const element = (key,slot) => layer(step(key)?.slots[slot]);
  const fields = {};
  let failedUpload = false;

  function message(key,copy,tone='error') {
    const box=element(key,'feedback');
    if(!box)return;
    box.textContent=copy;
    box.dataset.tone=tone;
    box.setAttribute('role',tone==='error'?'alert':'status');
  }
  function busyAction(node,key,copy,done) {
    if(busy)return;
    const caption=node.querySelector('span');
    const label=caption?.textContent;
    busy=true;node.setAttribute('aria-disabled','true');node.setAttribute('aria-busy','true');
    if(caption)caption.textContent=copy;
    message(key,copy,'info');
    setTimeout(()=>{
      busy=false;node.removeAttribute('aria-disabled');node.removeAttribute('aria-busy');
      if(caption)caption.textContent=label;
      message(key,'','info');
      if(current()===key)done();
    },480);
  }
  function validate(key) {
    for(const input of Object.values(fields[key]??{})) input.removeAttribute('aria-invalid');
    for(const [id,label,sample] of step(key).fields??[]){
      const input=fields[key][id];
      if(input.value.trim()!==sample){
        input.setAttribute('aria-invalid','true');
        message(key,key==='otp'?'That code didn’t match. Enter the demo code 000000.':'Use the sample value for '+label.toLowerCase()+'.');
        input.focus();return false;
      }
    }
    if(key==='aadhaar'&&!attached){message(key,'Attach the built-in sample document to continue.');return false;}
    return true;
  }
  function showStep(key) {
    if(key==='review') {
      const values={mobile:'+91 ••••• ••000',business:draft.name??'Demo Trading Co.',pan:'•••• DEMO',aadhaar:attached?'Sample document attached':'Sample document missing',bank:'Account ending •••• 0000'};
      for(const [group,value] of Object.entries(values))element(key,'summary:'+group).textContent=value;
    }
    if(key==='approved')element(key,'preference-summary').textContent='Preference · '+['Buy produce','Sell produce','Buy and sell'][preferences().goal];
    if(key==='aadhaar')element(key,'upload-status').textContent=attached?'aadhaar-demo.pdf attached':'No sample attached';
    if(step(key)?.fields)message(key,'','info');
  }
  for(const [key,d] of Object.entries(map.steps)){
    fields[key]={};
    for(const [id,label,sample,mode,max] of d.fields??[]){
      const holder=element(key,id);
      const input=document.createElement('input');
      input.placeholder=sample;input.inputMode=mode;input.maxLength=max;
      input.autocomplete='off';input.spellcheck=false;
      input.setAttribute('aria-label',label+' · demo only');
      input.addEventListener('input',()=>{input.removeAttribute('aria-invalid');message(key,'','info');});
      input.addEventListener('keydown',event=>{
        if(event.key!=='Enter')return;
        event.preventDefault();
        const primary=map.controls[key].find(control=>control.aim===d.primary[1]);
        layer(primary.id).click();
      });
      holder.replaceChildren(input);fields[key][id]=input;
    }
  }
  function route(key,control,node) {
    if(!step(key))return false;
    if(busy)return true;
    const dest=control.aim;
    if(key==='review'&&control.label.startsWith('Edit ')){
      edit=true;show(dest);return true;
    }
    if(key==='correction'&&dest==='aadhaar'){
      correction=true;attached=false;show(dest);return true;
    }
    if(dest==='@sample'){
      for(const [field,,sample] of step(key).fields) {
        const input=fields[key][field];
        input.value=sample;input.removeAttribute('aria-invalid');
      }
      message(key,'Sample values added.','info');return true;
    }
    if(dest==='@resend'){
      busyAction(node,key,'Preparing demo code…',()=>message(key,'Use the demo code 000000.','info'));
      return true;
    }
    if(dest==='@upload'){
      busyAction(node,key,'Attaching sample…',()=>{
        if(correction&&!failedUpload){
          failedUpload=true;
          message(key,'The sample attachment didn’t load. Tap Use sample document to retry.');
          return;
        }
        attached=true;showStep(key);message(key,'Sample document attached.','info');
      });
      return true;
    }
    if(control.label==='Action / Back'){
      if(edit){edit=false;show(map.previewRoutes.reviewFieldReturn);}
      else show(dest);
      return true;
    }
    if(dest===step(key).primary[1]){
      if(!validate(key))return true;
      for(const [id,,sample] of step(key).fields??[])draft[id]=sample;
      const next=edit&&key!=='mobile'?map.previewRoutes.reviewFieldReturn:
        correction&&key==='aadhaar'?map.previewRoutes.correctionDocumentReturn:dest;
      if(next==='review'){edit=false;correction=false;}
      if(['mobile','otp','review'].includes(key)){
        const label={mobile:'Preparing code…',otp:'Checking code…',review:'Submitting…'}[key];
        busyAction(node,key,label,()=>show(next));return true;
      }
      show(next);return true;
    }
    return false;
  }
  return {route,showStep};
}
