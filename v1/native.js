const page=figma.currentPage;
const lengths={},tones={},type={};
for(const v of figma.variables.getLocalVariables()){
 const [scope,key]=v.name.split('/');
 if(scope==='Color')tones[key]=v;
 if(scope==='Size')lengths[key]=v;
}
for(const style of figma.getLocalTextStyles())if(style.name.startsWith('Harvest Ledger/'))type[style.name.split('/')[1]]=style;
if(!type.number){const style=figma.createTextStyle();style.name='Harvest Ledger/number';style.fontName=type.title.fontName;style.fontSize=32;style.lineHeight={unit:'PIXELS',value:40};type.number=style;}
const solid=key=>{const v=tones[key];const {r,g,b,a}=Object.values(v.valuesByMode)[0];return figma.variables.setBoundVariableForPaint({type:'SOLID',color:{r,g,b},opacity:a},'color',v);};
const bind=(n,prop,key)=>n.setBoundVariable(prop,lengths[key]);
await Promise.all([...new Map(Object.values(type).map(s=>[s.fontName.family+s.fontName.style,s.fontName])).values()].map(s=>figma.loadFontAsync(s)));
const library=figma.root.children.find(p=>p.name==='Components & states');
await library.loadAsync?.();
const master=(family,name)=>library.findOne(n=>n.type==='COMPONENT'&&n.name==='State='+name&&n.parent.name===family);
function button(parent,label,kind='Primary'){
 const i=instance(parent,master('Button / action',kind),label);i.children[0].characters=label;return i;
}
const input=figma.root.children.find(p=>p.name.startsWith('Phase 2 ·'));
await input.loadAsync?.();
const fieldMaster=input.findOne(n=>n.type==='COMPONENT'&&n.name==='State=Rest'&&n.parent.name==='Input / Onboarding');
const images=photos.map(s=>figma.createImage(figma.base64Decode(s)));
const result={};
const entries={quantity:'100',rate:'48',query:'Mango',minimum:'100',name:'Alphonso mangoes',region:'Ratnagiri',stock:'500',ask:'55',notes:'Whole fruit · ventilated crates',amount:'600'};
const special={
  'bid-detail':[['Review acceptance','acceptance'],['Send a counter quote','counter']],
  'grower-bid':[['Review acceptance','acceptance'],['Send a counter quote','counter']],
  'payment-status':[['Continue','@afterPayment']]
};
const keys=Object.keys(groups);
let i=17;
for(const [group,items] of Object.entries(groups)){
 const p=figma.createPage();p.name=String(keys.indexOf(group)+2).padStart(2,'0')+' · '+group;
 for(const [j,[key,spec]] of Object.entries(Object.entries(items))){
  const x=Number(j);const slug=String(i++).padStart(2,'0')+'-'+key;
  const n=screen(slug,p,(x%5)*430,Math.floor(x/5)*890);
  const top=place(auto(n,'Navigation header',350,48,'HORIZONTAL',{align:'CENTER',justify:'SPACE_BETWEEN'}),20,40);
  const back=auto(top,'Back',48,48,'HORIZONTAL',{bg:'surface',align:'CENTER',justify:'CENTER'});corners(back);outline(back,'border');icon(back,'back');back.setPluginData('navigate',parents[key]??'@home');
  txt(top,'AgriConnect','strong','primary');
  txt(top,group==='Grower'?'Grower mode':group==='Buyer'?'Buyer mode':group,'label','secondary');
  const body=content(n,106,'md');
  titleStack(body,spec.title,spec.copy);
  function pic(which,h){
   const r=shape(body,'Produce photograph',350,h,'selected','card');r.fills=[{type:'IMAGE',scaleMode:'FILL',imageHash:images[which].hash}];
  }
  if(spec.photo!==undefined)pic(spec.photo,174);
  if(['market','listing-media','listing-review'].includes(key))pic(0,key==='market'?158:171);
  function rows(title,detail,value,to){
   const r=auto(body,title,350,57,'HORIZONTAL',{align:'CENTER',justify:'SPACE_BETWEEN'});
   const words=auto(r,'Title and details',value?245:310,55,'VERTICAL',{justify:'CENTER',gap:'xs'});
   txt(words,title,'strong');txt(words,detail,'caption','secondary',value?245:303);
   if(value)txt(r,value,'section','primary');
   else if(to)icon(r,'arrow','primary',18);
   if(to)r.setPluginData('navigate',to);
   divider(body);
  }
  for(const [title,detail,to] of spec.items??[])rows(title,detail,'',to);
  for(const [field,label,kind,options] of spec.fields??[]){
   const row=auto(body,label,350,80,'VERTICAL',{gap:'xs'});txt(row,label,'label');
   const item=instance(row,fieldMaster,label+' input');item.children[0].characters=options?.[0]??entries[field]??'';
  }
  const sample=samples[spec.dynamic]??[];
  if(['acceptance','accepted','counterReview','terms','wallet','payment','paymentStatus'].includes(spec.dynamic)&&sample.length){
   const [label,detail,value]=sample[0];
   const card=auto(body,label,350,105,'VERTICAL',{bg:'selected',gap:'xs',padding:{Top:'md',Left:'base',Right:'base'}});
   corners(card);txt(card,label,'label','primary');txt(card,value||detail,'number','primary');if(value)txt(card,detail,'caption','secondary');
   for(const r of sample.slice(1))rows(...r);
  }else for(const r of sample)rows(...r);
  const actions=[spec.primary,spec.secondary].filter(Boolean);
  if(!actions.length&&special[key])actions.push(...special[key]);
  if(actions.length)footer(n,...actions[0],...(actions[1]??[]));
  else if(spec.nav){
   const nav=place(auto(n,'Bottom navigation',390,65,'HORIZONTAL',{bg:'surface',align:'CENTER',justify:'SPACE_BETWEEN',padding:{Left:'md',Right:'md'}}),0,761);
   for(const label of ['Home','Market','Deals','Account']){
    const m=library.findOne(c=>c.type==='COMPONENT'&&c.name==='Navigation / '+label);
    if(m){const inst=instance(nav,m);if(group==='Grower'&&label==='Market')inst.findOne(c=>c.type==='TEXT').characters='Inventory';}
   }
  }
  result[key]={id:n.id,slug,page:p.name,group,bodyBottom:body.y+body.height,actions};
 }
}
return result;
