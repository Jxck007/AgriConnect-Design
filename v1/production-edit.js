const lookup=id=>figma.getNodeById(id);
await figma.loadAllPagesAsync?.();
const text=(node,copy)=>{
 if(!node)return;
 const target=node.type==='TEXT'?node:node.findOne(c=>c.type==='TEXT');
 if(target&&target.characters!==copy){target.characters=copy;target.name=copy.split('\n')[0]||'Value';}
};
const fonts=figma.getLocalTextStyles().map(s=>s.fontName);
await Promise.all([...new Map(fonts.map(f=>[f.family+' '+f.style,f])).values()].map(f=>figma.loadFontAsync(f)));
const omit=(n,old)=>n.findOne(c=>c.type==='TEXT'&&c.characters===old)?.remove();
const swap=(n,old,copy)=>text(n.findOne(c=>c.type==='TEXT'&&c.characters===old),copy);
const records={};
for(const [key,d] of Object.entries(map.steps)){
 const node=lookup(d.nodeId);
 if(!node)throw Error('Missing existing frame '+key);
 const heading=node.findOne(c=>c.name==='Page title');
 text(heading.children[0],d.title);
 text(heading.children[1],d.copy);
 node.name=node.name.replace(/ · .*/, ' · '+d.title);
 for(const [field,,value] of d.fields??[])text(lookup(d.slots[field]),field==='account'?'•••• •••• 0105':value);
 omit(node,'Demo only · Use the sample values shown.');
 if(key==='otp'){
  node.findOne(c=>c.type==='FRAME'&&c.name==='Demo code')?.remove();
 }
 if(key==='aadhaar'){
  swap(node,'Aadhaar sample','Aadhaar document');
  swap(node,'No sample attached','No document attached');
  swap(node,'This prototype uses a built-in sample file.','PDF, JPG or PNG');
 }
 if(key==='review'){
  node.findOne(c=>c.type==='FRAME'&&c.name==='Submission details')?.remove();
  text(lookup(d.slots['summary:mobile']),'+91 ••••• •0105');
  text(lookup(d.slots['summary:business']),'Konkan Orchard Trading');
  text(lookup(d.slots['summary:pan']),'ABCDE••••A');
  text(lookup(d.slots['summary:aadhaar']),'aadhaar-front.pdf');
  text(lookup(d.slots['summary:bank']),'Account ending •••• 0105');
 }
 if(key==='approved')swap(node,'Verified in this demo','Account verified');
 const foot=node.findOne(c=>c.name==='Bottom actions');
 const controls=map.controls[key].filter(c=>lookup(c.id));
 const buttons=foot.children;
 const first=buttons[0];
 first.name=d.primary[0];text(first,d.primary[0]);first.setPluginData('navigate',d.primary[1]);
 const second=buttons[1];
 if(second){
  if(d.secondary){second.name=d.secondary[0];text(second,d.secondary[0]);second.setPluginData('navigate',d.secondary[1]);}
  else {second.remove();foot.y=758;foot.resize(350,56);}
 }
 const oldFeedback=lookup(d.slots.feedback);
 if(oldFeedback&&key==='review')oldFeedback.y=697;
 records[key]={id:node.id,preview:d.preview,
  slots:d.slots,controls:controls.filter(c=>lookup(c.id)).map(c=>({...c,label:lookup(c.id).name,aim:lookup(c.id).getPluginData('navigate')||c.aim}))};
}
const root=figma.root.children.find(p=>p.name==='Benchmark screens');
await root.loadAsync?.();
const welcome=root.children.find(n=>n.name.startsWith('01'));
const bid=root.children.find(n=>n.name.startsWith('05'));
const get=(view,old,copy)=>{
 const control=map.controls[view].find(c=>c.label===old);
 const node=lookup(control?.id);
 if(node){node.name=copy;text(node,copy);}
};
get('welcome','Explore the sample market','Browse produce');
swap(bid,'Expires 25 Nov, 6:00 pm IST · Demo clock','Expires 25 Nov, 6:00 pm IST');
const benchmarks={welcome:welcome.id,bidding:bid.id};
const named='Phase 2.5 · Interaction states';
const variants=figma.root.children.find(p=>p.name===named)??figma.createPage();
variants.name=named;
await variants.loadAsync?.();
const palette=Object.fromEntries(figma.variables.getLocalVariables().filter(v=>v.name.startsWith('Color/')).map(v=>[v.name.split('/')[1],v]));
const ink=key=>{
 const v=palette[key], {r,g,b}=Object.values(v.valuesByMode)[0];
 return figma.variables.setBoundVariableForPaint({type:'SOLID',color:{r,g,b}},'color',v);
};
const styles=Object.fromEntries(figma.getLocalTextStyles().map(s=>[s.name.split('/')[1],s]));
function line(parent,copy,style,color,width=310){
 const n=figma.createText();parent.appendChild(n);
 n.fontName=styles[style].fontName;n.textStyleId=styles[style].id;n.characters=copy;n.name=copy;
 n.fills=[ink(color)];n.resize(width,n.height);n.textAutoResize='HEIGHT';return n;
}
function panel(parent,name,y,background,height){
 const n=figma.createFrame();parent.appendChild(n);n.name=name;n.resize(350,height);
 n.x=20;n.y=y;n.fills=[ink(background)];n.cornerRadius=12;
 n.layoutMode='VERTICAL';n.primaryAxisSizingMode='FIXED';n.counterAxisSizingMode='FIXED';
 n.paddingLeft=n.paddingRight=16;n.paddingTop=n.paddingBottom=12;n.itemSpacing=8;
 return n;
}
const specimens=[
 ['sms','OTP · Incoming message','otp',n=>{
  const p=panel(n,'Messages notification',4,'text',112);
  line(p,'Messages · now','strong','onPrimary');
  line(p,'Your verification code is ready.','body','onPrimary');
  line(p,'Copy and fill code       Dismiss','label','onPrimary');
  line(panel(n,'OTP tools',323,'canvas',95),'Code expires in 01:59','body','secondary');
 }],
 ['expiry','OTP · Expired','otp',n=>{
  const p=panel(n,'Code expired',320,'errorSoft',84);
  line(p,'Code expired','strong','error');line(p,'Request a new code to continue.','body','error');
 }],
 ['picker','Documents · File picker','aadhaar',n=>{
  const dim=figma.createRectangle();n.appendChild(dim);dim.resize(390,844);dim.fills=[ink('text')];dim.opacity=.56;
  const p=panel(n,'Choose a document sheet',528,'surface',306);
  line(p,'Choose a document','title','text');line(p,'Recent files','label','secondary');
  for(const copy of ['aadhaar-front.pdf · 248 KB','aadhaar-photo.jpg · 1.2 MB','Cancel']){
   const row=panel(p,copy,0,'selected',53);row.resize(318,53);line(row,copy,'label','primary',285);
  }
 }],
 ['upload','Documents · Uploading','aadhaar',n=>{
  const p=panel(n,'Upload status',418,'selected',95);
  line(p,'Uploading document · 64%','strong','primary');
  const track=figma.createRectangle();p.appendChild(track);track.resize(200,6);track.cornerRadius=3;track.fills=[ink('primary')];
 }],
 ['attachment','Documents · Attachment ready','aadhaar',n=>{
  const p=panel(n,'Attachment details',418,'selected',112);
  line(p,'aadhaar-front.pdf','strong','primary');line(p,'PDF · 248 KB','caption','secondary');
  line(p,'View attachment','label','primary');
 }]
];
const stateFrames={};
for(const [index,[key,label,base,render]] of specimens.entries()){
 let n=variants.children.find(f=>f.name===label);
 if(!n){
  n=lookup(map.steps[base].nodeId).clone();variants.appendChild(n);n.name=label;n.x=index*430;n.y=0;render(n);
 }
 if(key==='sms'){
  const notification=n.findOne(c=>c.name==='Messages notification');
  notification.y=4;notification.resize(350,112);
  swap(n,'Resend code','Resend code in 00:29');
 }
 if(key==='upload')swap(n,'No document attached','Attaching aadhaar-front.pdf');
 if(key==='attachment'){
  swap(n,'No document attached','Document attached');
  swap(n,'Choose document','Replace document');
 }
 stateFrames[key]={id:n.id,preview:'previews/onboarding/state-'+key+'.png'};
}
return {records,benchmarks,stateFrames};
