export function marketClient(map,show){
  const market=document.querySelector('[data-view="marketplace"]');
  const sheet=document.getElementById('action-sheet');
  let category='all';
  let query='';
  let sort='featured';
  let accountApproved=false;
  let quote=0;
  const find=id=>market.querySelector('[data-open-pencil-node-id="'+id+'"]');
  const mappings=map.marketControls;
  const button=(copy,handler,secondary=false)=>{
    const n=document.createElement('button');
    n.type='button';n.textContent=copy;if(secondary)n.className='secondary';
    n.addEventListener('click',handler);return n;
  };
  function open(title,copy,actions,content){
    sheet.querySelector('h2').textContent=title;
    const paragraph=document.createElement('p');paragraph.textContent=copy;
    sheet.querySelector('.sheet-body').replaceChildren(paragraph,...(content?[content]:[]));
    sheet.querySelector('.sheet-actions').replaceChildren(...actions);
    if(!sheet.open)sheet.showModal();
  }
  const close=()=>sheet.close();
  function native(id,label,handler){
    const n=find(id);
    if(!n)return;
    n.setAttribute('role','button');n.setAttribute('aria-label',label);n.tabIndex=0;
    n.addEventListener('click',handler);
    n.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();handler();}});
  }
  const mango=find(map.controls.marketplace.find(c=>c.aim==='bidding').id);
  const tomato=find(mappings.tomato);
  const content=mango.parentElement;
  const original=[mango,tomato].map(n=>n.style.top);
  const empty=document.createElement('p');empty.className='market-empty';empty.textContent='No matching produce. Try another search.';
  content.append(empty);
  function refresh(){
    const q=query.trim().toLowerCase();
    const mangoVisible=category!=='vegetables'&&(!q||'alphonso mangoes ratnagiri'.includes(q));
    const tomatoVisible=category!=='fruits'&&(!q||'nashik tomatoes'.includes(q));
    mango.hidden=!mangoVisible;tomato.hidden=!tomatoVisible;
    empty.hidden=mangoVisible||tomatoVisible;
    const tomatoFirst=sort==='price'||!mangoVisible;
    if(original[0]){
      mango.style.top=tomatoFirst&&tomatoVisible?original[1]:original[0];
      tomato.style.top=tomatoFirst?original[0]:original[1];
    }
    Object.entries(mappings.categories).forEach(([name,id])=>{
      const n=find(id);n.setAttribute('aria-pressed',String(category===name));
      n.style.background=category===name?'#e5f0e8':'#fff';
      n.style.borderColor=category===name?'#18543c':'#dce3db';
    });
  }
  Object.entries(mappings.categories).forEach(([key,id])=>native(id,{all:'All produce',fruits:'Fruits',vegetables:'Vegetables'}[key],()=>{category=key;refresh();}));
  native(mappings.search,'Search produce or region',()=>{
    const input=document.createElement('input');
    input.value=query;input.className='sheet-input';input.setAttribute('aria-label','Produce or region');
    const apply=()=>{query=input.value;refresh();close();};
    input.addEventListener('keydown',e=>{if(e.key==='Enter')apply();});
    open('Search produce','Search by produce name or region.',[button('Show results',apply),
      button('Clear search',()=>{query='';refresh();close();},true)],input);input.focus();
  });
  native(mappings.filter,'Filter lots',()=>open('Filter lots','Choose how to browse the available lots.',[
    button('Asking rate: low to high',()=>{sort='price';refresh();close();}),
    button('Featured order',()=>{sort='featured';refresh();close();},true),
    button('Close',close,true)]));
  native(mappings.role,'Trading mode',()=>open('Trading preference','Choose how you want to use AgriConnect.',[
    button('Change preference',()=>{close();show('preference');}),button('Keep browsing',close,true)]));
  native(mappings.tomato,'View Nashik tomatoes',()=>open('Nashik tomatoes','Nashik · 800 kg available · ₹22/kg',[button('Back to market',close,true)]));
  const routes={Home:'welcome',Deals:'bidding'};
  for(const [label,id] of Object.entries(mappings.tabs)){
    native(id,label,()=>{
      if(label==='Market'){category='all';query='';sort='featured';refresh();window.scrollTo(0,0);}
      else if(label==='Account')show(accountApproved?'approved':'welcome');
      else show(routes[label]);
    });
  }
  refresh();
  function trade(intent){
    if(intent==='review'){
      open('Review the grower’s counter','100 kg at ₹50/kg · ₹5,000 total.',[button('Close review',close)]);
      return;
    }
    const input=document.createElement('input');input.className='sheet-input';input.inputMode='decimal';
    input.value=quote||'48';input.setAttribute('aria-label','Rate per kg');
    open('Prepare a counter quote','Set your rate for 100 kg of Alphonso mangoes.',[button('Save draft',()=>{
      const value=Number(input.value);
      if(!Number.isFinite(value)||value<=0){input.setAttribute('aria-invalid','true');input.focus();return;}
      quote=value;
      open('Counter draft saved','₹'+value+'/kg · ₹'+(value*100).toLocaleString('en-IN')+' total.',[button('Back to negotiation',close)]);
    }),button('Cancel',close,true)],input);
  }
  return {trade,markApproved:()=>{accountApproved=true;}};
}
