const page=figma.currentPage;
const tones={},lengths={},type={};
for(const v of figma.variables.getLocalVariables()){
 const [group,key]=v.name.split('/');
 if(group==='Color')tones[key]=v;
 if(group==='Size')lengths[key]=v;
}
const solid=key=>{const v=tones[key];const {r,g,b,a}=Object.values(v.valuesByMode)[0];return figma.variables.setBoundVariableForPaint({type:'SOLID',color:{r,g,b},opacity:a},'color',v);};
const bind=(n,prop,key)=>n.setBoundVariable(prop,lengths[key]);
for(const style of figma.getLocalTextStyles())if(style.name.startsWith('Harvest Ledger/'))type[style.name.split('/')[1]]=style;
await Promise.all([type.headline,type.title,type.body,type.strong,type.label,type.caption,type.section].map(s=>figma.loadFontAsync(s.fontName)));
const library=figma.root.children.find(p=>p.name==='Components & states');
await library.loadAsync?.();
const master=(family,name)=>library.findOne(n=>n.type==='COMPONENT'&&n.name==='State='+name&&n.parent.name===family);
function button(parent,label,kind='Primary'){
 const node=instance(parent,master('Button / action',kind),label);node.children[0].characters=label;return node;
}
const phasePage=figma.createPage();phasePage.name='Phase 2 · Onboarding and authentication';
const partNames=['Discover','Verify','Business','Ready'];
const nav=(node,to)=>{node.setPluginData('navigate',to);return node;};
const slot=(n,key)=>{n.setPluginData('slot',key);return n;};
function navbar(n,d){
 const row=place(auto(n,'Journey header',350,48,'HORIZONTAL',{align:'CENTER',justify:'SPACE_BETWEEN'}),20,40);
 const back=auto(row,'Action / Back',48,48,'HORIZONTAL',{bg:'surface',align:'CENTER',justify:'CENTER'});
 corners(back);outline(back,'border');icon(back,'back');nav(back,d.back);
 txt(row,partNames[d.phase-1],'strong');txt(row,d.phase+' of 4','label','secondary');
 const bar=place(auto(n,'Phase progress',350,4,'HORIZONTAL',{gap:'xs'}),20,96);
 for(let i=0;i<4;i++)shape(bar,partNames[i],84,4,i<d.phase?'primary':'border','round');
}
function panel(p,name,size=96,bg='selected'){
 const n=auto(p,name,350,size,'VERTICAL',{bg,padding:{Top:'md',Bottom:'md',Left:'base',Right:'base'},gap:'xs'});
 corners(n);return n;
}
const inputVariants=['Rest','Error'].map((state,i)=>{
 const c=component(phasePage,'State='+state,350,56,'HORIZONTAL',{bg:'surface',align:'CENTER',padding:{Left:'base'}});
 corners(c);outline(c,i?'error':'control');txt(c,'Sample value','body','secondary');return c;
});
const set=figma.combineAsVariants(inputVariants,phasePage);set.name='Input / Onboarding';place(set,1720,1820);
inputVariants.forEach((n,i)=>place(n,8,8+i*64));
function field(parent,[key,label,sample]){
 const group=auto(parent,label,350,81,'VERTICAL',{gap:'xs'});
 txt(group,label,'label');
 const n=instance(group,inputVariants[0],label+' input');n.children[0].characters=sample;slot(n,key);
}
function row(p,label,value,edit){
 const n=auto(p,label,350,61,'HORIZONTAL',{justify:'SPACE_BETWEEN',align:'CENTER'});
 const left=auto(n,'Details',264,54,'VERTICAL',{justify:'CENTER'});
 txt(left,label,'label','secondary');slot(txt(left,value,'strong'),'summary:'+edit);
 if(edit){const link=auto(n,'Edit '+label,72,48,'HORIZONTAL',{align:'CENTER',justify:'CENTER'});txt(link,'Edit','label','primary');nav(link,edit);}
}
function feedback(p,state,copy){
 const n=instance(p,master('Feedback / status',state));n.children.find(c=>c.type==='TEXT').characters=copy;return n;
}
const result={};
for(const [i,[key,d]] of Object.entries(Object.entries(steps))){
 const j=Number(i), n=screen(String(j+4).padStart(2,'0')+' · '+d.title,phasePage,(j%4)*430,Math.floor(j/4)*895);
 navbar(n,d);
 const b=content(n,119,'base');titleStack(b,d.title,d.copy);
 if(d.fields){
   for(const f of d.fields)field(b,f);
   if(key==='otp') {const note=panel(b,'Demo code',79);txt(note,'Demo code','label','primary');txt(note,'000000','strong');}
   if(key==='bank')txt(b,'Bank details are separate from bids and produce payments.','caption','secondary',350);
   txt(b,'Demo only · Use the sample values shown.','caption','secondary',350);
 }
 if(key==='introduction'){
  illustrated(b,'Exchange at the mandi',174);
  for(const [k,title,copy] of [['market','Find produce','Compare asking rates and available stock.'],['deal','Make a bid','Review quantity and rate before sending.'],['swap','Agree and connect','Contact details are shared after a deal.']]){
   const r=auto(b,title,350,60,'HORIZONTAL',{align:'CENTER',gap:'md'});icon(r,k);
   const words=auto(r,'Explanation',306,56,'VERTICAL',{justify:'CENTER'});txt(words,title,'strong');txt(words,copy,'caption','secondary');
  }
 }
 if(key==='aadhaar'){
  const r=panel(b,'Sample document',130);
  icon(r,'deal','primary',26);txt(r,'Aadhaar sample','section');slot(txt(r,'No sample attached','body','secondary'),'upload-status');
  txt(b,'This prototype uses a built-in sample file.','caption','secondary',350);
 }
 if(key==='review'){
  const entries=[['Mobile','+91 ••••• ••000','mobile'],['Business','Demo Trading Co.','business'],['PAN','•••• DEMO','pan'],['Aadhaar','Sample document attached','aadhaar'],['Bank','Account ending •••• 0000','bank']];
  const rows=auto(b,'Review rows',350,1,'VERTICAL',{hug:true,gap:'xs'});
  for(const [k,v,t] of entries){row(rows,k,v,t);divider(rows);}
  const p=panel(b,'Submission details',79);txt(p,'Sample data only','strong','primary');txt(p,'This submission stays in the prototype.','caption','secondary',318);
 }
 if(['pending','approved','correction'].includes(key)){
  illustrated(b,key==='correction'?'Language conversation':'Exchange at the mandi',180);
  const state=key==='pending'?'Warning':key==='correction'?'Error':'Success';
  feedback(b,state,key==='pending'?'Awaiting review':key==='correction'?'Action required':'Verified in this demo');
  if(key==='approved')slot(txt(b,'Trading preference saved','strong','primary',350),'preference-summary');
 }
 if(['mobile','otp','business','pan','aadhaar','bank','review'].includes(key)){
  const box=place(frame(n,'Inline feedback',350,52),20,key==='review'?697:645);
  slot(box,'feedback');
 }
 const f=footer(n,...d.primary,...(d.secondary??[]));
 if(key==='aadhaar')f.children[0].setPluginData('requires','sample-document');
 result[key]={id:n.id,label:d.title,controls:n.findAll(c=>c.getPluginData('navigate')).map(c=>({id:c.id,label:c.name,aim:c.getPluginData('navigate'),option:'',language:''})),
 slots:Object.fromEntries(n.findAll(c=>c.getPluginData('slot')).map(c=>[c.getPluginData('slot'),c.id]))};
}
return result;
