const page = figma.currentPage;
page.name = 'Benchmark screens';
for (const child of [...page.children]) child.remove();

const color = {
  primary:'#18543C', pressed:'#103A29', onPrimary:'#FFFFFF', selected:'#E5F0E8',
  accent:'#EBC36B', onAccent:'#382B13', canvas:'#F8F8F3', surface:'#FFFFFF',
  text:'#17251E', secondary:'#526158', border:'#DCE3DB', control:'#77867B',
  warning:'#805000', warningSoft:'#FFF1D1', success:'#17633D',
  error:'#A52A31', errorSoft:'#FCE9E9', info:'#24558A'
};
const unit = {xs:4,sm:8,md:12,base:16,margin:20,xl:24,xxl:32,control:48,action:56,round:12,card:16};
const collection = figma.variables.createVariableCollection('Harvest Ledger');
const mode = collection.modes[0].modeId;
const rgb = hex => Object.fromEntries(['r','g','b'].map((channel,i)=>[channel,parseInt(hex.slice(1+2*i,3+2*i),16)/255]));
const makeVar = (name,type,value) => {
  const variable = figma.variables.createVariable(name,collection,type);
  variable.setValueForMode(mode,value);
  return variable;
};
const tones = Object.fromEntries(Object.entries(color).map(([key,hex])=>[key,makeVar('Color/'+key,'COLOR',{...rgb(hex),a:1})]));
const lengths = Object.fromEntries(Object.entries(unit).map(([key,n])=>[key,makeVar('Size/'+key,'FLOAT',n)]));
const solid = key => figma.variables.setBoundVariableForPaint({type:'SOLID',color:rgb(color[key])},'color',tones[key]);
const bind = (node,field,key) => node.setBoundVariable(field,lengths[key]);

const heading = 'Manrope';
const styles = {
  display:[heading,'Bold',36,44], headline:[heading,'Bold',28,36], title:[heading,'Bold',22,30],
  number:[heading,'Bold',32,40], quote:[heading,'Bold',40,48],
  section:['Noto Sans','SemiBold',18,26], body:['Noto Sans','Regular',16,24],
  strong:['Noto Sans','SemiBold',16,24], label:['Noto Sans','SemiBold',14,20],
  caption:['Noto Sans','Regular',13,19], tamil:['Noto Sans Tamil','Regular',18,28],
  hindi:['Noto Sans Devanagari','Regular',18,28]
};
const type = {};
for (const [name,[family,preferred,size,leading]] of Object.entries(styles)) {
  const font = {family,style:preferred};
  await figma.loadFontAsync(font);
  const style = figma.createTextStyle();
  style.name='Harvest Ledger/'+name;
  style.fontName=font;
  style.fontSize=size;
  style.lineHeight={unit:'PIXELS',value:leading};
  if (['display','headline','quote'].includes(name))style.letterSpacing={unit:'PERCENT',value:-2};
  if (['number','quote'].includes(name)) style.opentypeFlags={TNUM:true};
  type[name]=style;
}

function txt(parent,copy,style='body',ink='text',width) {
  const t=figma.createText();
  parent.appendChild(t);
  t.name=copy.split('\n')[0];
  t.fontName=type[style].fontName;
  t.characters=copy;
  t.textStyleId=type[style].id;
  t.fills=[solid(ink)];
  t.textAutoResize='WIDTH_AND_HEIGHT';
  if(width){t.resize(width,t.height);t.textAutoResize='HEIGHT';}
  return t;
}
function frame(parent,name,width,height,background) {
  const n=figma.createFrame();
  parent.appendChild(n);
  n.name=name;n.resize(width,height);
  n.fills=background?[solid(background)]:[];
  n.clipsContent=false;
  return n;
}
function auto(parent,name,width,height,direction='VERTICAL',opts={}) {
  const n=frame(parent,name,width,height,opts.bg);
  return layout(n,width,height,direction,opts);
}
function layout(n,width,height,direction,opts={}) {
  n.resize(width,height);
  n.layoutMode=direction;
  n.primaryAxisSizingMode=opts.hug?'AUTO':'FIXED';
  n.counterAxisSizingMode='FIXED';
  n.primaryAxisAlignItems=opts.justify??'MIN';
  n.counterAxisAlignItems=opts.align??'MIN';
  for(const [key,value] of Object.entries(opts.padding??{}))bind(n,'padding'+key,value);
  if(opts.gap)bind(n,'itemSpacing',opts.gap);
  return n;
}
function shape(parent,name,width,height,fill,corner) {
  const n=figma.createRectangle();parent.appendChild(n);n.name=name;n.resize(width,height);n.fills=[solid(fill)];
  if(corner)for(const field of ['topLeftRadius','topRightRadius','bottomLeftRadius','bottomRightRadius'])bind(n,field,corner);
  return n;
}
function corners(n,key='round'){for(const field of ['topLeftRadius','topRightRadius','bottomLeftRadius','bottomRightRadius'])bind(n,field,key);}
function outline(n,key='control'){n.strokes=[solid(key)];n.strokeWeight=1;n.strokeAlign='INSIDE';}
function place(n,x,y){n.x=x;n.y=y;return n;}
function fill(n){n.layoutSizingHorizontal='FILL';return n;}
function size(n,w,h){n.resize(w,h);return n;}
function component(parent,name,w,h,dir,opts={}){
  const n=figma.createComponent();parent.appendChild(n);n.name=name;
  n.fills=opts.bg?[solid(opts.bg)]:[];
  return layout(n,w,h,dir,opts);
}
function instance(parent,master,name){
  const n=master.createInstance();parent.appendChild(n);if(name)n.name=name;return n;
}
const decode=s=>figma.base64Decode(s);
const images=photos.map(s=>figma.createImage(decode(s)));
function photo(parent,which,w,h,r='card'){
  const rect=shape(parent,which?'Nashik market tomatoes':'Mango market photography',w,h,'selected',r);
  rect.fills=[{type:'IMAGE',scaleMode:'FILL',imageHash:images[which].hash}];
  return rect;
}
const glyphs={
  leaf:'M5 19c3-8 7-9 14-14M20 4C10 2 4 5 4 12c0 5 4 7 7 6 6-1 9-6 9-14Z',
  arrow:'M5 12h14m-7-7 7 7-7 7', back:'m12 19-7-7 7-7m-7 7h14', check:'m5 12 4 4L19 6',
  search:'m21 21-4.5-4.5M19 11a8 8 0 1 1-16 0 8 8 0 0 1 16 0Z',
  filter:'M4 7h16M4 17h16M9 4v6m6 4v6', crate:'M3 8h18l-2 12H5L3 8Zm4 4h10m-8 4h6m-6-8 3-5 3 5',
  home:'m3 10 9-7 9 7v10H3ZM9 20v-7h6v7', market:'M4 9h16l-2-5H6L4 9Zm1 0v11h14V9M9 20v-6h6v6',
  deal:'M7 3h10v18l-3-2-2 2-2-2-3 2V3Zm2 6h6m-6 4h6', user:'M20 21v-2a7 5 0 0 0-16 0v2m12-13a4 4 0 1 1-8 0 4 4 0 0 1 8 0Z',
  clock:'M12 8v5l3 2m6-3a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z', swap:'M4 8h14l-4-4m6 12H6l4 4',
  signal:'M3 8a14 14 0 0 1 18 0m-15 4a9 9 0 0 1 12 0m-9 4a4 4 0 0 1 6 0m-3 4h.01',
  battery:'M2 6h18v12H2zM22 10v4M5 9h12v6H5z', pin:'M20 10c0 6-8 11-8 11S4 16 4 10a8 8 0 0 1 16 0Zm-5 0a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z'
};
function icon(parent,name,ink='primary',n=24) {
  const v=figma.createNodeFromSvg('<svg xmlns="http://www.w3.org/2000/svg" width="'+n+'" height="'+n+'" viewBox="0 0 24 24"><path d="'+glyphs[name]+'" fill="none" stroke="'+color[ink]+'" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"/></svg>');
  parent.appendChild(v);v.name=name;v.fills=[];return v;
}
const padded = {Top:'md',Bottom:'md',Left:'base',Right:'base'};
const library=figma.createPage();library.name='Components & states';
const buttonStates={};
for(const [i,[name,bg,ink,copy]] of [
  ['Primary','primary','onPrimary','Continue'],['Pressed','pressed','onPrimary','Continue'],
  ['Disabled','selected','secondary','Continue'],['Loading','primary','onPrimary','Loading…'],
  ['Secondary','surface','primary','Continue']
].entries()){
  const n=component(library,'State='+name,350,56,'HORIZONTAL',{bg,align:'CENTER',justify:'CENTER'});
  bind(n,'height','action');corners(n);
  if(name==='Secondary')outline(n);
  txt(n,copy,'strong',ink);
  buttonStates[name]=n;
}
const buttonSet=figma.combineAsVariants(Object.values(buttonStates),library);buttonSet.name='Button / action';
Object.values(buttonStates).forEach((node,i)=>place(node,8,8+i*64));place(buttonSet,24,80);
function button(parent,label,kind='Primary'){
  const n=instance(parent,buttonStates[kind],label);
  n.children[0].characters=label;
  return n;
}
function flagRow(parent,name,detail,symbol,selected,options={}){
  const [width,height]=options.size??[350,76];
  const opts={bg:selected?'selected':'surface',align:'CENTER',gap:'md',padding:padded};
  const n=options.master?component(parent,name,width,height,'HORIZONTAL',opts):auto(parent,name,width,height,'HORIZONTAL',opts);
  corners(n);outline(n,selected?'primary':'control');
  if(selected)n.strokeWeight=2;
  const badge=auto(n,'Choice icon',44,44,'HORIZONTAL',{bg:selected?'surface':'selected',align:'CENTER',justify:'CENTER'});corners(badge);
  if(glyphs[symbol])icon(badge,symbol);else txt(badge,symbol,options.codeStyle??'strong','primary');
  const words=auto(n,'Choice label',222,49,'VERTICAL',{justify:'CENTER',gap:'xs'});
  txt(words,name,options.titleStyle??'strong');
  txt(words,detail,'caption','secondary');
  const radio = auto(n,'Selection indicator',20,20,'HORIZONTAL',{align:'CENTER',justify:'CENTER'});
  const ring=figma.createEllipse();radio.appendChild(ring);ring.name='Radio outline';ring.resize(20,20);
  ring.fills=selected?[solid('primary')]:[];
  ring.strokes=[solid(selected?'primary':'control')];ring.strokeWeight=1;ring.strokeAlign='INSIDE';
  if(selected){
    const mark=icon(radio,'check','onPrimary',14);
    mark.layoutPositioning='ABSOLUTE';place(mark,3,3);
  }
  return n;
}
const goals=[['Buy produce','Find lots and place bids','market'],['Sell produce','List lots and respond to bids','crate'],['Buy and sell','Use both modes in one account','swap']];
const choices={};
for(const [g,[label,detail,glyph]] of goals.entries()){
  const nodes=[false,true].map(selected=>{
    const n=flagRow(library,label,detail,glyph,selected,{master:true});
    n.name='Selected='+(selected?'Yes':'No');return n;
  });
  const set=figma.combineAsVariants(nodes,library);
  set.name='Trading choice / '+label;place(set,420+385*g,80);
  nodes.forEach((n,i)=>place(n,8,8+i*88));
  choices[label]=nodes;
}
function semanticBanner(parent,name,copy,bg,ink,glyph,isComponent=false){
  const opts={bg,align:'CENTER',gap:'sm',padding:{Left:'md',Right:'md'}};
  const n=isComponent?component(parent,name,350,48,'HORIZONTAL',opts):auto(parent,name,350,48,'HORIZONTAL',opts);
  corners(n);icon(n,glyph,ink,18);txt(n,copy,'label',ink);return n;
}
const statusStates=[
  semanticBanner(library,'State=Warning','08 h 42 m left','warningSoft','warning','clock',true),
  semanticBanner(library,'State=Success','Bid sent','selected','success','check',true),
  semanticBanner(library,'State=Error','Enter a valid quantity','errorSoft','error','deal',true)
];
const statusSet=figma.combineAsVariants(statusStates,library);statusSet.name='Feedback / status';place(statusSet,420,315);
statusStates.forEach((n,i)=>place(n,8,8+i*60));
const search=component(library,'Input / market search',280,52,'HORIZONTAL',{bg:'surface',align:'CENTER',gap:'sm',padding:{Left:'md'}});
corners(search);outline(search);icon(search,'search','secondary',20);txt(search,'Search produce or region','body','secondary');place(search,810,315);
const navs=[['Home','home'],['Market','market'],['Deals','deal'],['Account','user']].map(([label,glyph],i)=>{
  const active=i===1;
  const n=component(library,'Navigation / '+label,86,53,'VERTICAL',{bg:active?'selected':'surface',align:'CENTER',justify:'CENTER',gap:'xs'});
  corners(n);icon(n,glyph,active?'primary':'secondary',22);txt(n,label,'caption',active?'primary':'secondary');place(n,810+i*98,405);return n;
});
const lots=[['Alphonso mangoes','Ratnagiri · 500 kg available','₹55/kg'],['Nashik tomatoes','Nashik · 800 kg available','₹22/kg']];
const lotMasters=lots.map(([title,detail,rate],i)=>{
  const n=component(library,'Produce lot / '+title,350,i?74:238,i?'HORIZONTAL':'VERTICAL',{gap:'md',align:i?'CENTER':'MIN'});
  photo(n,i,i?79:350,i?70:170);
  const line=auto(n,'Lot details',i?259:350,55,'HORIZONTAL',{justify:'SPACE_BETWEEN',align:'CENTER'});
  const words=auto(line,'Produce and location',i?164:225,54,'VERTICAL',{justify:'CENTER',gap:'xs'});
  txt(words,title,i?'strong':'section');txt(words,detail,'caption','secondary');
  txt(line,rate,'title','primary');
  place(n,24+i*386,477);return n;
});
place(txt(library,'Harvest Ledger components','headline'),24,20);

function illustrated(parent,kind,h) {
  const art=frame(parent,'Original illustration / '+kind,350,h,'selected');
  corners(art,'card');art.clipsContent=true;
  const backdrop='<circle cx="256" cy="77" r="44" fill="#EBC36B"/><path d="M0 116Q73 75 157 110T350 93V266H0Z" fill="#C8DFCD"/><path d="M0 158Q67 116 140 150T350 131V266H0Z" fill="#A8CBB2"/><path d="M0 200Q75 152 153 191T350 165V266H0Z" fill="#75A383"/><path d="M-6 214Q76 170 160 209T356 184M-12 231Q70 190 155 230T354 205M-12 246Q66 209 151 251T354 226" fill="none" stroke="#18543C" stroke-opacity=".5" stroke-width="2"/>';
  const orchard='<path d="M29 147v51m35-77v62m-6-40 7 12 12-14M310 131v66m-11-41 11 8 14-14" fill="none" stroke="#18543C" stroke-width="4" stroke-linecap="round"/><path d="M10 137q1-15 15-16 13-12 25 5 11 7 2 19H11ZM42 118q0-22 18-24 17-15 29 4 15 7 5 25H44ZM281 132q4-18 19-19 14-14 31 1 13 4 12 21H286Z" fill="#18543C"/><path d="M40 223Q175 196 304 223" fill="none" stroke="#18543C" stroke-width="5" opacity=".2" stroke-linecap="round"/>';
  const crates='<path d="M87 155h176l-12 63H99Z" fill="#18543C"/><path d="M100 172h150m-148 15h145m-142 15h139" stroke="#C8DFCD" stroke-width="3" opacity=".8"/><path d="M160 136c-1-27 17-33 32-37-1 20-14 30-32 37Zm-4 0q-1-26-24-32 0 20 24 32Zm48 0q12-22 30-16-4 17-30 16Z" fill="#18543C"/><path d="M110 140c6-15 32-19 47-8 8 8 3 18-8 23-21 8-47 0-39-15Zm43-5c9-15 29-19 44-8 12 10 4 21-12 25-21 6-39-5-32-17Zm45 2c7-14 33-18 46-5 11 11-1 22-15 24-20 4-37-6-31-19Z" fill="#EBC36B"/><path d="M118 141q8-6 19-6m23 3q8-8 18-8m29 11q8-6 19-6" fill="none" stroke="#F8F8F3" stroke-width="3" stroke-linecap="round"/>';
  const conversation='<path d="M49 145c59-57 109 38 178-16" fill="none" stroke="#18543C" stroke-width="2" stroke-dasharray="5 7"/><path d="M49 49h116a15 15 0 0 1 15 15v51a15 15 0 0 1-15 15h-81l-23 20v-20H49a15 15 0 0 1-15-15V64a15 15 0 0 1 15-15Z" fill="#F8F8F3" stroke="#18543C" stroke-width="3"/><path d="M182 82h111a16 16 0 0 1 16 16v42a16 16 0 0 1-16 16h-12v21l-23-21h-76a16 16 0 0 1-16-16V98a16 16 0 0 1 16-16Z" fill="#18543C"/><path d="M58 78h76m-76 22h56m137 15h33m-33 16h24" stroke-width="3" stroke-linecap="round" stroke="#75A383"/><path d="M188 118l9 9 19-21" stroke="#EBC36B" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" fill="none"/>';
  const hands='<path d="M33 130q29-24 53-7l49 33-23 30-34-9-45 5Z" fill="#EBC36B"/><path d="M317 130q-29-24-53-7l-49 33 23 30 34-9 45 5Z" fill="#18543C"/><path d="M126 126h98l-9 47h-80Z" fill="#F8F8F3" stroke="#18543C" stroke-width="3"/><path d="M138 143h74m-71 13h68" stroke="#18543C" stroke-width="2"/><path d="M143 123q3-21 18-23 14 2 18 23m5 0q3-21 18-23 14 2 18 23" fill="#EBC36B"/>';
  const scene=kind==='Orchard harvest'?orchard+crates:kind==='Language conversation'?conversation:hands;
  const vb=kind==='Orchard harvest'?'0 12 350 249':'0 34 350 173';
  const svg=figma.createNodeFromSvg('<svg xmlns="http://www.w3.org/2000/svg" width="350" height="'+h+'" viewBox="'+vb+'" preserveAspectRatio="xMidYMid slice">'+backdrop+scene+'</svg>');
  art.appendChild(svg);svg.name='Editable vector scene';svg.fills=[];return art;
}
const screens={};
function screen(name,onPage=page,x=0,y=0){
  const n=frame(onPage,name,390,844,'canvas');n.clipsContent=true;place(n,x,y);
  const top=place(auto(n,'System status',350,26,'HORIZONTAL',{align:'CENTER',justify:'SPACE_BETWEEN'}),20,8);
  txt(top,'9:41','label');
  const indicators=auto(top,'System icons',46,22,'HORIZONTAL',{align:'CENTER',justify:'SPACE_BETWEEN'});
  icon(indicators,'signal','text',17);icon(indicators,'battery','text',20);
  const bar=place(shape(n,'Gesture inset',104,4,'control','round'),143,834);bar.opacity=.75;
  return n;
}
function wordmark(parent){
  const n=auto(parent,'AgriConnect wordmark',165,48,'HORIZONTAL',{align:'CENTER',gap:'sm'});
  icon(n,'leaf','primary',24);txt(n,'AgriConnect','section','primary');return n;
}
function head(parent,index,previous) {
  const n=place(auto(parent,'Onboarding progress',350,48,'HORIZONTAL',{align:'CENTER',justify:'SPACE_BETWEEN'}),20,40);
  const back=auto(n,'Action / Back',48,48,'HORIZONTAL',{bg:'surface',align:'CENTER',justify:'CENTER'});
  corners(back);outline(back,'border');icon(back,'back');back.setPluginData('navigate',previous);
  const segments=auto(n,'Progress',177,12,'HORIZONTAL',{align:'CENTER',gap:'xs'});
  for(let i=0;i<2;i++)shape(segments,'Step '+(i+1),86,4,i<index?'primary':'border','round');
  txt(n,'Step '+index+' of 2','caption','secondary');
}
function content(n,y=104,gap='base'){return place(auto(n,'Screen body',350,1,'VERTICAL',{hug:true,gap}),20,y);}
function titleStack(p,title,copy){
  const n=auto(p,'Page title',350,1,'VERTICAL',{hug:true,gap:'xs'});
  txt(n,title,'headline','text',350);txt(n,copy,'body','secondary',350);return n;
}
function footer(n,primary,target,secondary,secondaryTarget){
  const f=place(auto(n,'Bottom actions',350,secondary?114:56,'VERTICAL',{gap:'sm'}),20,secondary?710:758);
  const a=button(f,primary);a.setPluginData('navigate',target);
  if(secondary){const b=button(f,secondary,'Secondary');b.setPluginData('navigate',secondaryTarget);}
  return f;
}
function divider(parent){return shape(parent,'Section divider',350,1,'border');}
function chip(parent,label,w,active=false){
  const n=auto(parent,label,w,48,'HORIZONTAL',{bg:active?'selected':'surface',align:'CENTER',justify:'CENTER'});
  corners(n);outline(n,active?'primary':'border');txt(n,label,'label',active?'primary':'text');return n;
}
function bidRow(parent,label,detail,rate){
  const line=auto(parent,'Bid / '+label,350,48,'HORIZONTAL',{align:'CENTER',justify:'SPACE_BETWEEN'});
  const words=auto(line,'Bid label',228,46,'VERTICAL',{justify:'CENTER'});
  txt(words,label,'strong');txt(words,detail,'caption','secondary');
  txt(line,rate,'section');return line;
}

const welcome=screen('01 · Welcome',page,0);
place(wordmark(welcome),20,40);
let body=content(welcome,98,'xl');
illustrated(body,'Orchard harvest',251);
let welcomeCopy=auto(body,'Welcome message',350,1,'VERTICAL',{hug:true,gap:'md'});
txt(welcomeCopy,'Trade produce\ndirectly','display','text',350);
txt(welcomeCopy,'Find a lot. Agree on a price. Connect directly with the other business.','body','secondary',350);
divider(body);
let benefit=auto(body,'First connection',350,38,'HORIZONTAL',{align:'CENTER',gap:'sm'});
icon(benefit,'check','primary',20);txt(benefit,'Your first contact unlock is free','strong','primary');
footer(welcome,'Get started','language','Explore the sample market','marketplace');

const language=screen('02 · Language selection',page,430);
head(language,1,'welcome');
body=content(language);
titleStack(body,'Choose a language','Trade in the language you’re comfortable using.');
illustrated(body,'Language conversation',176);
const languages=auto(body,'Language choices',350,1,'VERTICAL',{hug:true,gap:'sm'});
flagRow(languages,'English','App language','En',true).setPluginData('language','en');
flagRow(languages,'தமிழ்','Tamil','அ',false,{titleStyle:'tamil',codeStyle:'tamil'}).setPluginData('language','ta');
flagRow(languages,'हिन्दी','Hindi','अ',false,{titleStyle:'hindi',codeStyle:'hindi'}).setPluginData('language','hi');
footer(language,'Continue','preference');

function preference(onPage,x,choiceIndex) {
  const n=screen(choiceIndex===0?'03 · Trading preference':'Trading preference / '+goals[choiceIndex][0],onPage,x);
  head(n,2,'language');
  const b=content(n);
  titleStack(b,'How will you trade?','Choose where to start. You can switch between Buyer and Grower later.');
  illustrated(b,'Exchange at the mandi',170);
  const group=auto(b,'Trading preferences',350,1,'VERTICAL',{hug:true,gap:'sm'});
  goals.forEach(([label],index)=>{
    const target=instance(group,choices[label][index===choiceIndex?1:0],label);
    target.setPluginData('select',String(index));
  });
  footer(n,'Continue','marketplace');
  return n;
}
const pref=preference(page,860,0);
const states=figma.createPage();states.name='Trading preference / Alternate selections';
const alternateGrower=preference(states,0,1);
const alternateBoth=preference(states,430,2);

const market=screen('04 · Buyer marketplace',page,1290);
const marketTop=place(auto(market,'Market header',350,48,'HORIZONTAL',{align:'CENTER',justify:'SPACE_BETWEEN'}),20,40);
wordmark(marketTop);
const role=chip(marketTop,'Buyer mode',117,true);
role.setPluginData('role','buyer');
body=content(market,104,'md');
titleStack(body,'Find produce','Browse available lots from growers.');
const controls=auto(body,'Search and filters',350,52,'HORIZONTAL',{align:'CENTER',gap:'md'});
instance(controls,search);
const filter=auto(controls,'Filters',56,52,'HORIZONTAL',{bg:'surface',align:'CENTER',justify:'CENTER'});
corners(filter);outline(filter);icon(filter,'filter');
const filters=auto(body,'Produce categories',350,48,'HORIZONTAL',{align:'CENTER',gap:'sm'});
chip(filters,'All produce',118,true);chip(filters,'Fruits',78);chip(filters,'Vegetables',112);
txt(body,'Available lots','section');
instance(body,lotMasters[0]).setPluginData('navigate','bidding');
divider(body);
instance(body,lotMasters[1]);
const bottom=place(auto(market,'Bottom navigation',390,65,'HORIZONTAL',{bg:'surface',align:'CENTER',justify:'SPACE_BETWEEN',padding:{Left:'md',Right:'md'}}),0,761);
navs.forEach(n=>instance(bottom,n));

const bids=screen('05 · Bidding and counter-offer',page,1720);
const bidTop=place(auto(bids,'Negotiation header',350,48,'HORIZONTAL',{align:'CENTER',justify:'SPACE_BETWEEN'}),20,40);
const back=auto(bidTop,'Action / Back to market',48,48,'HORIZONTAL',{bg:'surface',align:'CENTER',justify:'CENTER'});
corners(back);outline(back,'border');icon(back,'back');back.setPluginData('navigate','marketplace');
txt(bidTop,'Negotiation','label');
const open=chip(bidTop,'Open deal',90,true);open.setPluginData('state','open');
body=content(bids,102,'md');
titleStack(body,'Counter quote received','Alphonso mangoes · Ratnagiri · Lot M01');
instance(body,statusStates[0],'08 h 42 m left');
const expiry = txt(body,'Expires 25 Nov, 6:00 pm IST · Demo clock','caption','secondary');
const quote=auto(body,'Latest grower counter',350,104,'HORIZONTAL',{bg:'selected',align:'CENTER',gap:'md',padding:{Left:'base',Right:'base'}});
corners(quote);
const quoteText=auto(quote,'Counter terms',216,90,'VERTICAL',{justify:'CENTER'});
txt(quoteText,'Grower’s counter','label','primary');txt(quoteText,'₹50/kg','quote','primary');
const totals=auto(quote,'Quantity and total',90,65,'VERTICAL',{justify:'CENTER'});
txt(totals,'100 kg','label');txt(totals,'₹5,000','title');txt(totals,'Total','caption','secondary');
const book=auto(body,'Open bid comparison',350,1,'VERTICAL',{hug:true,gap:'xs'});
txt(book,'Compare bids','section');
bidRow(book,'Buyer 02','Highest competing bid','₹49/kg');divider(book);
bidRow(book,'Your bid','100 kg · ₹4,800','₹48/kg');divider(book);
bidRow(book,'Buyer 03','Competing bid','₹47/kg');
txt(body,'Accepting closes the deal for 100 kg and leaves 400 kg available.','body','secondary',350);
footer(bids,'Review ₹50/kg counter','review','Send a counter quote','counter');

Object.assign(screens,{
  '01-welcome':welcome.id, '02-language':language.id, '03-trading-preference':pref.id,
  '04-buyer-marketplace':market.id, '05-bidding-counter-offer':bids.id
});
const views={welcome,language,preference:pref,'preference-1':alternateGrower,'preference-2':alternateBoth,marketplace:market,bidding:bids};
const controlsByView=Object.fromEntries(Object.entries(views).map(([key,node])=>[key,
  node.findAll(n=>['navigate','select','language'].some(prop=>n.getPluginData(prop))).map(n=>({
    id:n.id, label:n.name, aim:n.getPluginData('navigate'), option:n.getPluginData('select'), language:n.getPluginData('language')
  }))
]));
return {screens,heading,variables:Object.keys(tones).length+Object.keys(lengths).length,
  views:Object.fromEntries(Object.entries(views).map(([key,node])=>[key,node.id])),controls:controlsByView};
