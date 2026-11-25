export function mountApplication(map, model) {
  const shell=document.getElementById('trade-app'), host=shell.querySelector('.trade-body');
  const onboarding=document.querySelector('main'), modal=document.getElementById('action-sheet');
  const store='agriconnect-v1';
  const reviewMode=new URLSearchParams(location.search).has('review');
  let s=model.fresh();
  if(!reviewMode)try{const saved=JSON.parse(localStorage.getItem(store));if(saved?.lots)s=saved;}catch{}
  // Legacy mock wallet payments cannot count as confirmed direct payments.
  if('wallet'in s||'transactions'in s){s.subscription=null;delete s.plan;delete s.planEnds;delete s.payment;delete s.wallet;delete s.transactions;}
  s.subscription??=null;
  const save=()=>{if(reviewMode)return;try{localStorage.setItem(store,JSON.stringify(s));}catch{}};
  const money=n=>'₹'+Number(n).toLocaleString('en-IN',{maximumFractionDigits:2});
  const when=t=>new Intl.DateTimeFormat('en-IN',{dateStyle:'medium',timeStyle:'short',timeZone:'Asia/Kolkata'}).format(t)+' IST';
  const home=()=>s.role==='Grower'?'grower-home':'buyer-home';
  const index=()=>s.role==='Grower'?'inventory':'market';
  const bids=()=>s.role==='Grower'?'incoming':'active-bids';
  let current=s.route, selectedLot=s.selectedLot??'M01', selected=s.selected??'', draft=s.draft??{}, pendingPlan=s.pendingPlan??'', returnAfterPlan=s.returnAfterPlan??'', selectedPlan=s.selectedPlan??'', paymentTimer=null, counterRate=0, growing=false, nextAfterAuth='', marketReview=false;
  const l=()=>model.lot(s,selectedLot)??s.lots[0];
  const b=()=>model.get(s,selected);
  const d=()=>s.deals.find(item=>item.id===selected);
  const status=bid=>!model.active(bid)&&['open','countered'].includes(bid.status)?'Expired':({open:'Open',countered:'Counter quote',accepted:'Accepted',withdrawn:'Withdrawn'})[bid.status];
  const make=(tag,copy,classes)=>Object.assign(document.createElement(tag),{textContent:copy??'',className:classes??''});
  function button(copy,to,cls='trade-secondary'){
    const n=make('button',copy,cls);n.type='button';
    n.addEventListener('click',typeof to==='function'?to:()=>route(to));
    return n;
  }
  const clearForm=()=>Object.fromEntries([...host.querySelectorAll('[name]')].map(n=>[n.name,n.value]));
  function requireVerified(destination){
    if(s.verified)return false;
    sheet('Verify your account','Complete verification before you trade.',[
      button('Continue to verification',()=>{modal.close();nextAfterAuth=destination;window.agriOnboarding('mobile');},'trade-primary'),
      button('Keep browsing',()=>modal.close())]);
    return true;
  }
  function notify(copy,detail,target,id){
    s.alerts.unshift({copy,detail,target,id,at:Date.now()});save();
  }
  function sheet(title,copy,actions,pose){
    modal.querySelector('h2').textContent=title;
    const body=modal.querySelector('.sheet-body');body.replaceChildren(make('p',copy));
    if(pose)body.append(mascot(pose,'TAVI membership illustration'));
    modal.querySelector('.sheet-actions').replaceChildren(...actions);
    if(!modal.open)modal.showModal();
  }
  function confirm(title,copy,label,action){
    sheet(title,copy,[button(label,()=>{modal.close();try{action();}catch(e){error(e.message);}},'trade-primary'),button('Cancel',()=>modal.close())]);
  }
  function error(message){const e=host.querySelector('.trade-error');e.textContent=message;e.hidden=false;}
  function chooseBid(id,target){
    const item=model.get(s,id);selected=id;if(item)selectedLot=item.lot;
    go(target);
  }
  function go(target,record=true){
    if(!map.catalog[target])return;
    current=target;Object.assign(s,{route:target,selected,selectedLot,draft,pendingPlan,returnAfterPlan,selectedPlan});save();
    if(record)history.pushState({trade:target},'');
    onboarding.hidden=true;shell.hidden=false;render();
    window.scrollTo(0,0);host.focus({preventScroll:true});
  }
  function authDone(){
    s.verified=true;s.returning=true;save();
    if(nextAfterAuth){const target=nextAfterAuth;nextAfterAuth='';go(target);}
  }
  const row=(title,detail,value,action)=>{
    const n=make(action?'button':'div',null,'trade-row');
    if(action){n.type='button';n.addEventListener('click',action);}
    const words=make('span',null,'trade-row-text');words.append(make('strong',title),make('small',detail));
    n.append(words);
    if(value)n.append(make('b',value,'trade-amount'));
    else if(action)n.append(make('span','›','trade-chevron'));
    return n;
  };
  const img=(which=0)=>{const n=new Image();n.src=map.photos[which];n.alt=which?'Tomatoes in market crates':'Mangoes displayed at market';return n;};
  const mascot=(file,alt)=>{const n=new Image();n.src=map.mascots?.[file]??'assets/'+file;n.alt=alt;n.className='tavi-state';return n;};
  const resultIcon=type=>{
    const box=make('div',null,'payment-result '+type+'-icon');
    const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');svg.setAttribute('viewBox','0 0 24 24');svg.setAttribute('aria-hidden','true');
    const path=document.createElementNS('http://www.w3.org/2000/svg','path');path.setAttribute('d',type==='success'?'M5 12.5 10 17l9-10':'M12 7v6m0 4h.01');path.setAttribute('fill','none');path.setAttribute('stroke','currentColor');path.setAttribute('stroke-width','2.5');path.setAttribute('stroke-linecap','round');path.setAttribute('stroke-linejoin','round');svg.append(path);box.append(svg);return box;
  };
  const spinner=()=>{const n=make('div','','payment-spinner');n.setAttribute('role','status');n.setAttribute('aria-label','Payment processing');return n;};
  const amount=(label,value,detail)=>{const n=make('div',null,'trade-amount-block');n.append(make('span',label),make('strong',value),make('small',detail));return n;};
  function dynamic(key){
    const lot=l(), bid=b(), deal=d();
    const list=(title,empty)=>{const p=make('div',null,'trade-list');if(title)p.append(make('h2',title));if(empty)p.append(make('p',empty,'trade-note'));return p;};
    const group=(...children)=>{const p=list();p.append(...children.filter(Boolean));return p;};
    const term=(item)=>amount('Agreed value',money(item.quantity*item.rate),item.quantity+' kg × '+money(item.rate)+'/kg');
    const stock=()=>row('Available stock',lot.region,lot.stock+' kg');
    const bidRow=(v,target)=>row('Buyer '+v.number,v.quantity+' kg · '+status(v),money(v.rate)+'/kg',target?()=>chooseBid(v.id,target):null);
    const note=t=>make('p',t,'trade-note');
    if(key==='market'||key==='inventory'){
      const f=s.filters;
      const lots=key==='inventory'?s.lots:s.lots.filter(x=>x.stock>0&&(!f.query||[x.name,x.region].join(' ').toLowerCase().includes(f.query.toLowerCase()))&&x.stock>=f.minimum&&(f.category==='All produce'||(f.category==='Vegetables')===Boolean(x.photo)));
      const p=list(key==='inventory'?'Available lots':'Produce lots',lots.length?'':'No lots match. Change filters or check back later.');
      for(const [i,v] of lots.entries()){
        const card=make('button',null,i===0?'trade-lot featured':'trade-lot');card.type='button';
        card.append(img(v.photo),row(v.name,v.region+' · '+v.stock+' kg',money(v.ask)+'/kg'));
        card.onclick=()=>{selectedLot=v.id;go(key==='inventory'?'listing-detail':'lot-details');};p.append(card);
      }
      return p;
    }
    if(key==='lot'||key==='growerLot')return group(amount('Asking rate',money(lot.ask)+'/kg',lot.name+' · '+lot.region),stock(),row('Quality',lot.notes||'Details available from the grower',''));
    if(key==='competition')return group(...s.bids.filter(v=>v.lot===lot.id&&model.active(v)).sort((a,b)=>b.rate-a.rate).map(v=>bidRow(v)));
    if(key==='bidform')return group(stock(),row('Asking rate','Current listing',money(lot.ask)+'/kg'));
    if(key==='terms'||key==='counterReview')return group(term(key==='terms'?draft:{quantity:bid?.quantity??100,rate:counterRate}),row('Offer expiry',key==='terms'?'12 hours from sending':when(bid.at+model.expiry),''));
    if(key==='buyerBids'||key==='growerBids'){
      const views=s.bids.filter(v=>(key!=='buyerBids'||v.number==='01')&&(!growing||v.status==='countered')).sort((a,b)=>key==='buyerBids'?b.at-a.at:b.rate-a.rate);
      return views.length?group(...views.map(v=>key==='buyerBids'?row(model.lot(s,v.lot).name,v.quantity+' kg · '+status(v),money(v.rate)+'/kg',()=>chooseBid(v.id,'bid-detail')):bidRow(v,'grower-bid'))):list('', 'There are no bids to review.');
    }
    if(key==='bidDetail'||key==='growerBid'){
      if(!bid)return list('', 'Choose a bid from the list.');
      const p=group(term(bid),row('Status',status(bid),''),
        row('Offer expiry',when(bid.at+model.expiry),''),stock());
      if((bid.history??[]).length>1){
        p.append(make('h2','Quote history'));
        for(const q of bid.history.slice().reverse())p.append(row(q.by+' quote',when(q.at),money(q.rate)+'/kg'));
      }
      if(model.active(bid)&&bid.by!==s.role){p.append(button('Review acceptance','acceptance','trade-primary'),button('Send a counter quote','counter'));}
      if(model.active(bid)&&bid.status==='open'&&s.role==='Buyer'&&bid.number==='01'){p.append(button('Edit bid','bid-edit'),button('Withdraw bid','@withdraw'));}
      if(s.role==='Buyer'&&model.active(bid)&&s.bids.some(x=>x.lot===bid.lot&&x.number!==bid.number&&model.active(x)&&x.rate>bid.rate))p.append(note('A buyer has offered a higher rate. Your bid remains open.'));
      if(!model.active(bid)&&bid.status==='accepted')p.append(button('View deal','deal-history'));
      return p;
    }
    if(key==='listingMedia'){
      const p=group(img(draft.photoIndex??0),note('Select the photo that represents your produce.'));
      p.append(button('Change photo','@choosePhoto'));return p;
    }
    if(key==='listingDraft')return group(img(draft.photoIndex??0),row(draft.name,draft.region+' · '+draft.stock+' kg',money(draft.ask)+'/kg'),note(draft.notes||''));
    if(key==='counterTerms')return group(stock(),row('Current rate',bid?.quantity+' kg',money(bid?.rate)+'/kg'));
    if(key==='acceptance')return group(term(bid??{rate:50,quantity:100}),row('Stock after acceptance','For this lot',Math.max(0,lot.stock-(bid?.quantity??0))+' kg'),note(s.free?'Your first contact unlock is included.':model.eligible(s)?'Your subscription covers this connection.':'Choose a subscription to complete this connection.'));
    if(key==='accepted'||key==='dealHistory'){
      if(!deal)return list('', 'No deal selected.');
      const p=group(term(deal),row('Remaining stock',model.lot(s,deal.lot).name,deal.remaining+' kg'));
      if(key==='dealHistory')p.append(button(deal.unlocked?'View contacts':'View contact status',deal.unlocked?'contacts':'contact-pending'));
      return p;
    }
    if(key==='contactStatus')return group(row('Confirmation',deal&&Date.now()>=deal.confirmedAt?'Complete':'Preparing email confirmation',''),row('Contacts',deal?.unlocked?'Unlocked':'Available after confirmation',''));
    if(key==='contacts')return deal?.unlocked?group(row('Business','Konkan Orchard Trading',''),row('Phone','+91 ••••• •0105',''),row('Business address','12 Market Lane, Ratnagiri','')):group(note('Contact details are still locked.'),button('View contact status','contact-pending'));
    if(key==='history')return s.deals.length?group(...[...s.deals].reverse().map(x=>row(model.lot(s,x.lot).name,x.quantity+' kg · '+when(x.at),money(x.quantity*x.rate),()=>{selected=x.id;selectedLot=x.lot;go('deal-history');}))):list('', 'Completed trades will appear here.');
    if(key==='subscription'){
      const expired=s.subscription?.expiresAt&&Date.now()>=s.subscription.expiresAt;
      const label=s.subscription?(expired?'Expired':'Active'):s.free?'Free account · one contact unlock available':'Free account · contact unlock used';
      const p=group(amount('Current membership',label,s.subscription?.plan??'No active membership'));
      if(s.subscription?.billingPeriod)p.append(row('Billing period',s.subscription.billingPeriod,''));
      if(s.subscription?.activatedAt)p.append(row('Activated',when(s.subscription.activatedAt),''));
      if(s.subscription?.expiresAt)p.append(row(expired?'Expired':'Expires',when(s.subscription.expiresAt),''));
      if(s.payment?.status==='pending')p.append(row('Payment status','Confirmation outstanding',''),button('Check Payment Status','@checkPayment'));
      else if(s.payment?.status==='processing')p.append(row('Payment status','Processing',''),button('View Payment Status','payment-processing'));
      else p.append(button(s.subscription?'View plans':'Choose a plan','plans'));
      p.append(button('View past contacts','history'));
      return p;
    }
    if(key==='plans'){
      const p=list();
      for(const plan of ['Monthly Membership','Annual Membership']){
        const period=plan.startsWith('Monthly')?'Monthly':'Annual';
        const card=button('',()=>{selectedPlan=plan;s.selectedPlan=plan;save();render();host.querySelector('[aria-pressed="true"]')?.focus();},'plan-card'+(selectedPlan===plan?' selected':''));
        card.setAttribute('aria-pressed',String(selectedPlan===plan));
        card.setAttribute('aria-label',plan+', '+period+' billing, price not configured');
        card.append(make('strong',plan),make('span','Billing period · '+period),make('b','Price not configured'));
        p.append(card);
      }
      p.append(make('h2','Membership includes'),note('Unlock additional trade contacts for this account.'));
      return p;
    }
    if(key==='confirmPlan')return group(
      row('Selected membership',selectedPlan||pendingPlan||'Choose a plan',''),
      row('Billing period',(selectedPlan||pendingPlan).startsWith('Annual')?'Annual':(selectedPlan||pendingPlan).startsWith('Monthly')?'Monthly':'Not selected',''),
      amount('Total payable','To be confirmed','Price not configured'),
      row('Billing terms','Not configured',''),
      note('Price, expiry and renewal terms need confirmation before launch.')
    );
    if(key==='paymentRedirect'){
      const p=group(row('Selected plan',pendingPlan||selectedPlan,'Price not configured'));
      if(['processing','pending'].includes(s.payment?.status)){
        p.append(note('A previous payment is awaiting confirmation. Do not start another payment.'));
        p.append(button(s.payment.status==='pending'?'Check Payment Status':'View Payment Status',s.payment.status==='pending'?'@checkPayment':'payment-processing'));
        p.append(button('Return to Account','@account'));
        return p;
      }
      p.append(note('Continue to the external payment provider. This prototype simulates the provider response and does not take payment.'),
        button('Simulate successful payment',()=>beginPayment('success')),
        button('Simulate unsuccessful payment',()=>beginPayment('failure')),
        button('Simulate pending confirmation',()=>beginPayment('pending')));
      return p;
    }
    if(key==='paymentProcessing')return group(
      spinner(),
      row('Selected plan',s.payment?.plan||pendingPlan,'Price not configured'),
      note('Please wait. Membership will activate only after payment success is confirmed.'),
      mascot('tavi-payment-processing.png','TAVI waiting while payment is processed')
    );
    if(key==='paymentSuccess'){
      const p=group(
        resultIcon('success'),
        row('Selected membership',s.subscription?.plan||pendingPlan,s.subscription?.billingPeriod||''),
        row('Activated',s.subscription?.activatedAt?when(s.subscription.activatedAt):'Not available','')
      );
      if(s.subscription?.expiresAt)p.append(row('Expires',when(s.subscription.expiresAt),''));
      p.append(mascot('tavi-payment-success.png','TAVI celebrating membership activation'));
      return p;
    }
    if(key==='paymentFailure')return group(
      resultIcon('failure'),
      row('Payment status','Unsuccessful',s.payment?.plan||pendingPlan),
      note(s.payment?.reason||'The payment provider did not confirm this transaction. Check with the provider if you see a charge.'),
      mascot('tavi-payment-failure.png','TAVI holding an unsuccessful payment receipt')
    );
    if(key==='paymentPending')return group(
      row('Payment status','Pending confirmation',s.payment?.plan||pendingPlan),
      note('The provider has not returned a final status. We will not start another payment while this transaction is unresolved.'),
      mascot('tavi-payment-pending.png','TAVI checking payment status')
    );
    if(key==='profile')return group(row('Business',s.profile,''),row('Verification',s.verified?'Verified':'Verification required',''),row('Bank account','Account ending •••• 0105',''));
    if(key==='notifications')return s.alerts.length?group(...s.alerts.map(n=>row(n.copy,n.detail+' · '+when(n.at),'',()=>{if(n.id){const target=n.target==='@incoming'?(s.role==='Grower'?'grower-bid':'bid-detail'):n.target==='@counter'?(s.role==='Grower'?'grower-bid':'bid-detail'):n.target;chooseBid(n.id,target);}else go(n.target);} ))):list('', 'You’re up to date.');
    return list();
  }
  function values(key){
    if(key==='search')return s.filters;
    if(key==='place-bid')return {quantity:draft.quantity??100,rate:draft.rate??48};
    if(key==='bid-edit')return {quantity:b()?.quantity,rate:b()?.rate};
    if(key==='counter')return {rate:counterRate||50};
    if(key==='listing-create')return draft;
    if(key==='listing-edit')return l();
    if(key==='listing-media')return draft;
    if(key==='language-settings')return {language:s.language};
    return {};
  }
  function render(){
    const spec=map.catalog[current];if(!spec)return;
    const market= current==='lot-details';
    const heading=market?l().name:spec.title;
    const sub=market?l().region+' · Lot '+l().id:spec.copy;
    const nav=shell.querySelector('.trade-nav');
    nav.replaceChildren(...[['Home','@home'],[s.role==='Grower'?'Inventory':'Market','@index'],['Deals','@bids'],['Account','account']].map(([key,to])=>button(key,to,'trade-nav-button')));
    const header=shell.querySelector('.trade-header');
    header.replaceChildren(button('‹ Back','@back','trade-icon'),make('strong','AgriConnect'),button(s.role+' ⇄','@switch','trade-icon'),button('Alerts','notifications','trade-icon'));
    host.replaceChildren(make('h1',heading),make('p',sub,'trade-intro'));
    if(spec.photo!==undefined&&current!=='listing-detail')host.append(img(l().photo));
    for(const [title,detail,to] of spec.items??[])host.append(row(title,detail,'',()=>route(to)));
    const entry=values(current);
    for(const [id,label,type,choices] of spec.fields??[]){
      const group=make('label',label,'trade-field');
      const control=document.createElement(type==='choice'?'select':'input');control.name=id;
      if(type==='choice')for(const option of choices){const item=make('option',option);item.value=option;control.append(item);}
      else{control.type=type;if(type==='number'){control.inputMode='decimal';control.step='any';}}
      if(entry[id]!==undefined)control.value=entry[id];group.append(control);host.append(group);
    }
    if(spec.dynamic)host.append(dynamic(spec.dynamic));
    const err=make('p','','trade-error');err.hidden=true;err.setAttribute('role','alert');host.append(err);
    const footer=shell.querySelector('.trade-actions');
    footer.replaceChildren(...[spec.primary,spec.secondary].filter(Boolean).map(([label,to],j)=>button(label,to,j?'trade-secondary':'trade-primary')));
    footer.hidden=!footer.children.length;
  }
  function finishPayment(){
    if(s.payment?.status!=='processing'||paymentTimer)return;
    paymentTimer=setTimeout(()=>{
      paymentTimer=null;
      if(s.payment?.status!=='processing')return;
      const result=model.completePayment(s);if(result==='success')pendingPlan='';
      save();
      const target={success:'payment-success',failure:'payment-failure',pending:'payment-pending'}[result];
      if(target)go(target);
    },Math.max(0,(s.payment.due??Date.now())-Date.now()));
  }
  function beginPayment(outcome){
    const plan=pendingPlan||selectedPlan;
    if(!['Monthly Membership','Annual Membership'].includes(plan))throw Error('Choose a membership plan first.');
    pendingPlan=plan;model.startPayment(s,plan,outcome);
    go('payment-processing');finishPayment();
  }
  function route(dest){
    try{
      if(!dest)return;
      const v=clearForm();
      if(dest==='@back'){
        if(current==='market'&&marketReview){marketReview=false;window.agriOnboarding('introduction');return;}
        return route(map.parent[current]??'@home');
      }
      if(dest==='@home')return go(home());if(dest==='@index')return go(index());
      if(dest==='@bids'){growing=false;return go(bids());}
      if(dest==='@negotiations'){growing=true;return go('incoming');}
      if(dest==='@bidBack')return go(s.role==='Grower'?'grower-bid':'bid-detail');
      if(dest==='@switch'){
        const role=s.role==='Buyer'?'Grower':'Buyer';
        return sheet('Switch trading mode','Your bids, listings and account stay together.',[button('Switch to '+role,()=>{s.role=role;modal.close();go(home());},'trade-primary'),button('Keep '+s.role,()=>modal.close())]);
      }
      if(dest==='@search'){s.filters={query:v.query.trim(),category:v.category,minimum:Number(v.minimum)||0};return go('market');}
      if(dest==='@clearSearch'){s.filters={query:'',category:'All produce',minimum:0};return go('search');}
      if(dest==='place-bid'&&requireVerified(dest))return;
      if(dest==='listing-create'&&requireVerified(dest))return;
      if(dest==='listing-media'){
        if(!v.name?.trim()||!v.region?.trim()||!Number.isInteger(+v.stock)||+v.stock<1||+v.ask<=0)throw Error('Enter produce, region, available stock and asking rate.');
        draft={...draft,...v};return go(dest);
      }
      if(dest==='@choosePhoto'){
        draft.notes=v.notes;
        return sheet('Choose produce photo','Select a recent produce photograph.',[
          ...['Mangoes','Tomatoes'].map((x,i)=>button(x,()=>{draft.photoIndex=i;modal.close();render();})),button('Cancel',()=>modal.close())]);
      }
      if(dest==='@reviewListing'){draft.notes=v.notes;return go('listing-review');}
      if(dest==='@publish'){
        const item={id:'L'+crypto.randomUUID().slice(0,5),name:draft.name.trim(),region:draft.region.trim(),stock:+draft.stock,ask:+draft.ask,notes:draft.notes,photo:draft.photoIndex??0};
        s.lots.push(item);selectedLot=item.id;draft={};return go('listing-detail');
      }
      if(dest==='@saveListing'){
        if(!Number.isInteger(+v.stock)||+v.stock<0||+v.ask<=0)throw Error('Check available stock and asking rate.');
        Object.assign(l(),{stock:+v.stock,ask:+v.ask,notes:v.notes});return go('listing-detail');
      }
      if(dest==='@prepareBid'){
        if(!Number.isInteger(+v.quantity)||+v.quantity<1||+v.quantity>l().stock||+v.rate<=0)throw Error('Enter a valid rate and a quantity within available stock.');
        draft={quantity:+v.quantity,rate:+v.rate};return go('bid-review');
      }
      if(dest==='@submitBid'){
        const item=model.bid(s,l().id,draft.quantity,draft.rate);notify('New bid received','Buyer 01 · '+money(item.rate)+'/kg','@incoming',item.id);
        chooseBid(item.id,'bid-detail');return;
      }
      if(dest==='@editBid'){model.edit(s,b(),+v.quantity,+v.rate);return go('bid-detail');}
      if(dest==='@withdraw')return confirm('Withdraw this bid?','You can place a new bid while stock is available.','Withdraw',()=>{model.withdraw(b());go('bid-detail');});
      if(dest==='@prepareCounter'){
        if(!Number.isFinite(+v.rate)||+v.rate<=0)throw Error('Enter a valid counter rate.');
        counterRate=+v.rate;return go('counter-review');
      }
      if(dest==='@sendCounter'){
        model.counter(b(),s.role,counterRate);notify('Counter quote received',l().name+' · '+money(counterRate)+'/kg','@counter',b().id);
        return route('@bidBack');
      }
      if(dest==='@accept'){
        if(requireVerified('acceptance'))return;
        if(!model.active(b())||b().by===s.role)throw Error('The offer is no longer actionable.');
        if(b().quantity>l().stock)throw Error('Available stock has changed. This quantity can no longer be accepted.');
        model.accept(s,b(),s.role);notify('Deal confirmed',l().name,'deal-history',b().id);return go('deal-accepted');
      }
      if(dest==='@unlock'){
        if(!d())throw Error('Choose a completed deal.');
        if(!model.eligible(s)){
          sheet('Membership required','Your one free contact unlock has been used. Membership is required to unlock additional trade contacts.',[
            button('View Plans',()=>{returnAfterPlan='unlock';modal.close();go('plans');},'trade-primary'),
            button('Dismiss',()=>modal.close())
          ],'tavi-membership.png');return;
        }
        if(!model.unlock(s,d())){render();error('Confirmation is still being prepared. Check again shortly.');return;}
        notify('Contacts unlocked',l().name,'contacts',d().id);return go('contacts');
      }
      if(dest==='@confirmPlan'){
        if(!['Monthly Membership','Annual Membership'].includes(selectedPlan))throw Error('Select a monthly or annual membership.');
        pendingPlan=selectedPlan;return go('confirm-plan');
      }
      if(dest==='payment-redirect'){
        if(!['Monthly Membership','Annual Membership'].includes(pendingPlan))throw Error('Choose and confirm a membership plan first.');
        if(s.payment?.status==='processing'||s.payment?.status==='pending')throw Error('A payment is already awaiting confirmation.');
        return go('payment-redirect');
      }
      if(dest==='@retryPayment'){
        if(s.payment?.status==='processing'||s.payment?.status==='pending')throw Error('The previous payment is unresolved. Check its status before retrying.');
        pendingPlan=s.payment?.plan||selectedPlan;return go('payment-redirect');
      }
      if(dest==='@checkPayment'){
        if(s.payment?.status!=='pending')throw Error('There is no pending payment to check.');
        model.checkPayment(s);
        save();go('payment-processing');finishPayment();return;
      }
      if(dest==='@account')return go('account');
      if(dest==='@afterSubscription'){
        if(s.payment?.status!=='success'||s.subscription?.status!=='active')throw Error('Membership activates only after confirmed payment.');
        if(returnAfterPlan==='unlock'){
          if(!d()||!model.unlock(s,d()))throw Error('The contact is not ready to unlock yet.');
          returnAfterPlan='';notify('Contacts unlocked',l().name,'contacts',d().id);return go('contacts');
        }
        returnAfterPlan='';return go('subscription');
      }
      if(dest==='@saveLanguage'){s.language=v.language;return go('account');}
      if(dest==='@verification'){return window.agriOnboarding(s.verified?'approved':'mobile');}
      if(dest==='@logout')return confirm('Sign out?','You can verify your mobile again to return to your account.','Sign out',()=>{s.verified=false;save();window.agriOnboarding('welcome');});
      if(dest.startsWith('@help')){
        return sheet('Help and support',({
          '@helpBids':'An offer expires 12 hours after it is placed. An open bid can be changed or withdrawn before a counter quote.',
          '@helpContacts':'After acceptance, the parties receive confirmation before contact details become available. Contacts stay in Trade history.',
          '@helpMembership':'One contact unlock is included per account. Membership is required to unlock additional trade contacts.'
        })[dest],[button('Close',()=>modal.close())]);
      }
      if(dest==='counter'&&(!model.active(b())||b().by===s.role))throw Error('This quote cannot be countered.');
      if(dest==='inventory'||dest==='incoming')growing=false;
      go(dest);
    }catch(err){error(err.message);}
  }
  window.agriOpen=(target,from,preference)=>{
    if(target==='marketplace'){
      marketReview=from==='introduction';
      if(from==='approved'){
        if(!s.returning&&preference){s.role=preference.goal===1?'Grower':'Buyer';s.language=({en:'English',ta:'தமிழ்',hi:'हिन्दी'})[preference.language]??'English';}
        authDone();if(!shell.hidden)return true;
        go(s.role==='Grower'?'grower-home':'market');return true;
      }
      go('market');return true;
    }
    if(target==='authenticated'){
      authDone();if(shell.hidden)go(home());return true;
    }
    return false;
  };
  window.agriReviewScreen=target=>{
    if(!reviewMode)return false;
    const now=Date.now();
    const sampleDeal=(unlocked,confirmedAt=now-1000)=>({id:'REVIEW-D01',lot:'M01',quantity:100,rate:50,at:now-3600000,unlocked,confirmedAt,remaining:400});
    if(target==='contact-unlock-paywall'){
      const deal=sampleDeal(false);s.deals=[deal];s.lots[0].stock=400;s.free=false;selected=deal.id;selectedLot='M01';
      go('deal-accepted',false);route('@unlock');return true;
    }
    if(target==='free-contact-unlocked'){
      const deal=sampleDeal(true);s.deals=[deal];s.lots[0].stock=400;s.free=false;selected=deal.id;selectedLot='M01';
      go('contacts',false);return true;
    }
    if(target==='contact-awaiting-confirmation'){
      const deal=sampleDeal(false,now+60000);s.deals=[deal];s.lots[0].stock=400;selected=deal.id;selectedLot='M01';
      go('contact-pending',false);return true;
    }
    const plan='Monthly Membership';
    if(target==='payment-processing'){
      pendingPlan=plan;selectedPlan=plan;s.payment={status:'processing',plan,outcome:'pending',startedAt:now,due:now+60000};
    }else if(target==='payment-success'){
      pendingPlan='';selectedPlan=plan;s.payment={status:'success',plan,outcome:'success',startedAt:now-1000,due:now-200};
      s.subscription={status:'active',plan,billingPeriod:'Monthly',activatedAt:now-200,expiresAt:null};
    }else if(target==='payment-failure'){
      pendingPlan=plan;selectedPlan=plan;s.payment={status:'failure',plan,outcome:'failure',reason:'The provider returned an unsuccessful payment status.',startedAt:now-1000,due:now-200};
    }else if(target==='payment-pending'){
      pendingPlan=plan;selectedPlan=plan;s.payment={status:'pending',plan,outcome:'pending',startedAt:now-1000,due:now-200};
    }
    if(map.catalog[target]){go(target,false);return true;}
    if(map.screens?.[target]&&window.agriOnboarding){window.agriOnboarding(target);return true;}
    return false;
  };
  window.agriSession=()=>({returning:s.returning,verified:s.verified,role:s.role});
  window.addEventListener('popstate',e=>{if(e.state?.trade){go(e.state.trade,false);}else shell.hidden=true;});
  if(s.verified&&map.catalog[current])go(current,false);
  finishPayment();
}
