export function mountApplication(map, model, semanticRouteId) {
  const shell=document.getElementById('trade-app'), host=shell.querySelector('.trade-body');
  const onboarding=document.querySelector('main'), modal=document.getElementById('action-sheet');
  const store='agriconnect-v1';
  let s=model.fresh();
  try{const saved=JSON.parse(localStorage.getItem(store));if(saved?.lots)s=saved;}catch{}
  if(!map.catalog[s.route])s.route='account';
  s.subscriptionPayment={status:'idle',attempts:0,...(s.subscriptionPayment??{})};
  s.selectedPlan??='Monthly';
  s.membershipEvents??=[];
  s.notificationPreferences={bids:true,trades:true,verification:true,membership:true,...(s.notificationPreferences??{})};
  let onboardingRecord={};
  const refreshOnboardingRecord=()=>{try{onboardingRecord=JSON.parse(localStorage.getItem('agriconnect-onboarding-demo')??'{}');}catch{onboardingRecord={};}return onboardingRecord;};
  refreshOnboardingRecord();
  s.filters={query:'',category:'All produce',minimum:0,...(s.filters??{})};
  const reviewKey=new URLSearchParams(location.search).get('review');
  let reviewGrowerEmpty=false;
  if(reviewKey){
    const onboardingKeys=new Set(['welcome','signin','language','preference','introduction','mobile','mobile-unavailable','otp','otp-invalid','business','pan','aadhaar','bank','review','pending','approved','correction','verification-rejected']);
    if(onboardingKeys.has(reviewKey)){
      s=model.fresh();s.returning=reviewKey==='signin';s.route='buyer-home';
    }else{
      const growerNegotiationsEmpty=reviewKey==='grower-negotiations-empty';
      const closedListing=reviewKey==='closed-listing',soldOutListing=reviewKey==='sold-out-listing';
      const emptySuffix=reviewKey.endsWith('-empty'),openBidVariant=reviewKey==='bid-detail-open',route=openBidVariant?'bid-detail':growerNegotiationsEmpty?'incoming':closedListing||soldOutListing?'listing-detail':emptySuffix?reviewKey.slice(0,-6):reviewKey;
      if(map.catalog[route]){
        s=model.fresh();s.verified=true;s.returning=true;s.route=route;
        const growerRoute=['grower-home','inventory','listing-create','listing-media','listing-review','listing-detail','listing-edit','incoming','grower-bid','counter','counter-review'].includes(route);
        s.role=(growerRoute||growerNegotiationsEmpty||closedListing||soldOutListing)?'Grower':'Buyer';
        if(emptySuffix){if(route==='incoming'||route==='active-bids')s.bids=[];if(route==='history')s.deals=[];if(route==='market')s.filters={query:'dragonfruit',category:'All produce',minimum:0};}
        if(growerNegotiationsEmpty){s.bids=[];reviewGrowerEmpty=true;}
        if(closedListing)s.lots[0].status='closed';
        if(soldOutListing)s.lots[0].stock=0;
        else if(!emptySuffix&&(route==='active-bids'||route==='bid-edit')){
          const bid=model.bid(s,'M01',100,48);bid.number='01';s.selected=bid.id;
        }else if(['bid-detail','acceptance','counter','counter-review','grower-bid'].includes(route)){
          const bid=model.bid(s,'M01',100,48);bid.number='01';
          if(['bid-detail','acceptance'].includes(route)&&!openBidVariant)model.counter(bid,'Grower',50);
          s.selected=bid.id;
        }else if(['deal-accepted','contact-pending','contacts','deal-history'].includes(route)){
          const bid=model.bid(s,'M01',100,48);bid.number='01';model.counter(bid,'Grower',50);
          const deal=model.accept(s,bid,'Buyer');s.selected=deal.id;s.selectedLot=deal.lot;
          if(route==='contacts'||route==='deal-history')deal.unlocked=true;
          if(route==='contact-pending')deal.confirmedAt=0;
      }else if(route==='bid-review')s.draft={quantity:100,rate:48};
        else if(route==='subscription')s.free=false;
        else if(['payment-confirmation','payment-processing','payment-pending','payment-failure','payment-success'].includes(route)){
          s.selectedPlan='Monthly';s.subscriptionPayment={status:'idle',plan:'Monthly',attempts:0};
          if(route==='payment-processing')s.subscriptionPayment={status:'processing',plan:'Monthly',attempts:1};
          if(route==='payment-pending')s.subscriptionPayment={status:'pending',plan:'Monthly',attempts:2};
          if(route==='payment-failure')s.subscriptionPayment={status:'failure',plan:'Monthly',attempts:1};
          if(route==='payment-success'){s.subscriptionPayment={status:'success',plan:'Monthly',attempts:2};s.plan='Monthly';s.planEnds=Date.now()+30*86400000;}
          if(route==='payment-pending'||route==='payment-failure'||route==='payment-success')s.membershipEvents=[{id:'M-review',plan:'Monthly',at:Date.now(),status:route==='payment-pending'?'Payment pending':route==='payment-failure'?'Payment failed':'Membership active'}];
        }
      }
    }
  }
  if(!s.profileDetails){
    const values=refreshOnboardingRecord().values??{};
    s.profileDetails={
      fullName:values.business?.fullName??'',
      name:values.business?.name??s.profile??'Konkan Orchard Trading',
      address:values.business?.address??'12 Market Lane, Ratnagiri',
      pin:values.business?.pin??'415612',
      mobile:values.mobile?.mobile??'90000 00105'
    };
  }
  const save=()=>{try{localStorage.setItem(store,JSON.stringify(s));return true;}catch{return false;}};
  const money=n=>'₹'+Number(n).toLocaleString('en-IN',{maximumFractionDigits:2});
  const when=t=>new Intl.DateTimeFormat('en-IN',{dateStyle:'medium',timeStyle:'short',timeZone:'Asia/Kolkata'}).format(t)+' IST';
  const home=()=>s.role==='Grower'?'grower-home':'buyer-home';
  const index=()=>s.role==='Grower'?'inventory':'market';
  const bids=()=>s.role==='Grower'?'incoming':'active-bids';
  let current=s.route, selectedLot=s.selectedLot??'M01', selected=s.selected??'', draft=s.draft??{}, returnAfterUnlock=s.returnAfterUnlock??'', counterRate=s.counterRate??0, growing=reviewGrowerEmpty, nextAfterAuth='', marketReview=false, profileSaveTimer=0;
  const accountRoutes=new Set(['account','role-switch','preferences','trading-preferences','profile','verification-details','subscription','history','app-preferences','language-settings','notification-preferences','privacy-security','legal-information','contact-support','about','help']);
  const paymentRoutes=new Set(['payment-confirmation','payment-processing','payment-pending','payment-failure','payment-success']);
  const l=()=>model.lot(s,selectedLot)??s.lots[0];
  const b=()=>model.get(s,selected);
  const d=()=>s.deals.find(item=>item.id===selected);
  const status=bid=>!model.active(bid)&&['open','countered'].includes(bid.status)?'Expired':({open:'Open',countered:'Counter quote',accepted:'Accepted',withdrawn:'Withdrawn',declined:'Declined'})[bid.status];
  const lotStatus=lot=>lot.stock<=0?'Sold out':lot.status==='closed'?'Closed':'Open';
  const make=(tag,copy,classes)=>Object.assign(document.createElement(tag),{textContent:copy??'',className:classes??''});
  const icon=name=>{const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');svg.setAttribute('viewBox','0 0 24 24');svg.setAttribute('fill','none');svg.setAttribute('stroke','currentColor');svg.setAttribute('stroke-width','2');svg.setAttribute('stroke-linecap','round');svg.setAttribute('stroke-linejoin','round');svg.setAttribute('aria-hidden','true');svg.setAttribute('focusable','false');const use=document.createElementNS('http://www.w3.org/2000/svg','use');use.setAttribute('href','#icon-'+name);svg.append(use);return svg;};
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
  function sheet(title,copy,actions){
    modal.querySelector('h2').textContent=title;
    modal.querySelector('.sheet-body').replaceChildren(make('p',copy));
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
  function completePendingUnlock(){
    const deal=d();
    if(!deal){error('Choose a completed deal first.');return false;}
    if(!model.unlock(s,deal)){go('contact-pending');return false;}
    return true;
  }
  function go(target,record=true){
    if(!map.catalog[target])return;
    if(current==='account'&&target!=='account')s.accountScrollTop=host.scrollTop;
    current=target;Object.assign(s,{route:target,selected,selectedLot,draft,returnAfterUnlock,counterRate});save();
    if(record)history.pushState({trade:target},'');
    onboarding.hidden=true;shell.hidden=false;render();
    window.scrollTo(0,0);host.focus({preventScroll:true});if(target==='account'&&s.accountScrollTop)requestAnimationFrame(()=>{host.scrollTop=s.accountScrollTop;});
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
    else if(action){const chevron=make('span',null,'trade-chevron');chevron.append(icon('arrow-right'));n.append(chevron);}
    return n;
  };
  const settingsSection=(title,...children)=>{const section=make('section',null,'account-section');section.append(make('h2',title));section.append(...children);return section;};
  const settingRow=(title,detail,symbol,target)=>{
    const n=button('',target,'account-setting-row');n.setAttribute('aria-label',title+(detail?': '+detail:''));
    const glyph=make('span',null,'account-setting-icon');glyph.append(icon(symbol));
    const copy=make('span',null,'account-setting-copy');copy.append(make('strong',title),make('small',detail));
    const arrow=make('span',null,'account-setting-chevron');arrow.append(icon('arrow-right'));n.append(glyph,copy,arrow);return n;
  };
  const membershipState=()=>{
    if(['pending','processing'].includes(s.subscriptionPayment.status))return 'pending';
    if(s.plan&&s.planEnds>Date.now())return 'active';
    if(s.plan)return 'expired';
    return 'free';
  };
  const verificationSummary=()=>{
    refreshOnboardingRecord();
    const issues=s.verificationIssues??{};
    if(Object.keys(issues).length)return 'Action required';
    if(onboardingRecord.reviewResult==='approved'&&Date.now()>=Number(onboardingRecord.reviewedAt??0))return 'Verified';
    if(['pan','aadhaar','bank','review','pending'].includes(onboardingRecord.resumeStep)||onboardingRecord.reviewResult==='correction')return 'In progress';
    return 'Not started';
  };
  const documentState=id=>{
    refreshOnboardingRecord();
    if(s.verificationIssues?.[id])return 'Action required';
    if(id==='aadhaar'&&onboardingRecord.reviewResult==='correction')return 'Action required';
    if(onboardingRecord.reviewResult==='approved'&&Date.now()>=Number(onboardingRecord.reviewedAt??0))return 'Verified';
    const values=onboardingRecord.values??{};
    if(id==='aadhaar'&&onboardingRecord.documentFile)return 'Submitted';
    if(id==='pan'&&values.pan?.pan)return 'Submitted';
    if(id==='bank'&&values.bank?.account)return 'Submitted';
    return 'Not submitted';
  };
  const profileVerification=()=>{
    const issues=s.verificationIssues??{},vals=onboardingRecord.values??{};
    const pan=String(vals.pan?.pan??''),aadhaar=String(vals.aadhaar?.aadhaar??''),bank=String(vals.bank?.account??'');
    const rows=[['pan','PAN',pan?pan.slice(0,2)+'•••••'+pan.slice(-1):'•••• ••••','pan'],['aadhaar','Aadhaar',aadhaar?'•••• •••• '+aadhaar.replace(/\D/g,'').slice(-4):'•••• ••••','aadhaar'],['bank','Bank details',bank?'Account ending •••• '+bank.slice(-4):'Account number not added','bank']];
    const p=settingsSection('Verification',row('Overall status','Identity and bank checks',verificationSummary()));
    for(const [id,label,masked,target] of rows){const issue=issues[id],rawState=documentState(id),state=rawState==='Submitted'?'Verification pending':rawState;p.append(row(label,masked,state));if(issue||state==='Action required'){p.append(make('p',issue?.reason??'Please update this information and submit it again.','trade-note'),button(id==='aadhaar'?'Replace Aadhaar document':id==='bank'?'Update bank details':'Correct PAN details',()=>window.agriOnboarding(target)));}else if(state==='Not submitted')p.append(button(id==='aadhaar'?'Add Aadhaar document':id==='bank'?'Add bank details':'Add PAN details',()=>window.agriOnboarding(target)));}
    p.append(make('p','Sensitive numbers are masked in this profile.','trade-note'));
    return p;
  };
  const membershipLabel=state=>({free:'Free account',active:'Active '+(s.plan==='Annual'?'annual':'monthly')+' membership',expired:'Membership expired',pending:'Payment pending'})[state];
  const membershipCard=(withAction=true)=>{
    const state=membershipState(),card=make('section',null,'account-membership-card is-'+state);
    card.setAttribute('aria-label','Membership status: '+membershipLabel(state));
    const head=make('div',null,'account-membership-head');head.append(make('strong','Membership'),make('span',membershipLabel(state),'account-status-pill is-'+state));
    const detail=state==='free'?(s.free?'One free contact unlock is available for this account.':'Your free contact unlock has been used.'):state==='active'?'Access through '+new Date(s.planEnds).toLocaleDateString('en-IN')+'. Shared across Buyer and Grower roles.':state==='expired'?'Existing unlocked contacts remain available.':'Check the latest simulated payment status.';
    card.append(head,make('p',detail,'account-membership-copy'));
    if(withAction)card.append(button(state==='pending'?'Check status':state==='active'?'Manage membership':state==='expired'?'Renew membership':'View plans',state==='pending'?'payment-pending':'subscription','account-membership-action'));
    return card;
  };
  const img=(which=0)=>{const n=new Image();n.src=map.photos[which];n.alt=which?'Tomatoes in market crates':'Mangoes displayed at market';return n;};
  const mascot=(name,alt)=>{const src=window.agriTaviAssets?.[name]??map.mascots?.['tavi-'+name+'.png'];if(!src)return null;const n=new Image();n.src=src;n.alt=alt;n.className='trade-mascot-inline';return n;};
  const paymentArt=(name,alt)=>{const art=mascot(name,alt);if(!art)return null;const frame=make('div',null,'trade-payment-art');frame.append(art);return frame;};
  const amount=(label,value,detail)=>{const n=make('div',null,'trade-amount-block');n.append(make('span',label),make('strong',value),make('small',detail));return n;};
  function dynamic(key){
    const lot=l(), bid=b(), deal=d();
    const list=(title,empty,recovery)=>{const p=make('div',null,'trade-list');if(title)p.append(make('h2',title));if(empty){const box=make('div',null,'trade-empty');const picture=new Image();picture.className='trade-empty-illustration';picture.src=window.agriTaviAssets?.empty??'';picture.alt='';picture.setAttribute('aria-hidden','true');const heading=make('h2',key==='notifications'?'No notifications yet':'Nothing here yet');box.append(picture,heading,make('p',empty));for(const [label,target] of recovery??[])box.append(button(label,target,'trade-primary'));p.append(box);}return p;};
    const group=(...children)=>{const p=list();p.append(...children.filter(Boolean));return p;};
    const term=(item)=>amount('Agreed value',money(item.quantity*item.rate),item.quantity+' kg × '+money(item.rate)+'/kg');
    const stock=()=>group(row('Available stock',lot.region,lot.stock+' kg remaining'),row('Listing status',lotStatus(lot),''));
    const bidRow=(v,target)=>row('Buyer '+v.number,v.quantity+' kg · '+status(v),money(v.rate)+'/kg',target?()=>chooseBid(v.id,target):null);
    const note=t=>make('p',t,'trade-note');
    if(key==='market'||key==='inventory'){
      const f=s.filters;
      const lots=key==='inventory'?s.lots:s.lots.filter(x=>x.status!=='closed'&&x.stock>0&&(!f.query||[x.name,x.region].join(' ').toLowerCase().includes(f.query.toLowerCase()))&&x.stock>=f.minimum&&(f.category==='All produce'||(f.category==='Vegetables')===Boolean(x.photo)));
      const empty=lots.length?'':key==='market'?'No lots match these filters. Adjust your search or minimum stock.':'No available lots yet.';
      const p=list(key==='inventory'?'Available lots':'Produce lots',empty,key==='market'&&!lots.length?[['Edit search and filters','search']]:null);
      for(const [i,v] of lots.entries()){
        const card=make('button',null,i===0?'trade-lot featured':'trade-lot');card.type='button';
        card.append(img(v.photo),row(v.name,v.region+' · '+v.stock+' kg · '+lotStatus(v),money(v.ask)+'/kg'));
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
      const emptyCopy=key==='buyerBids'?'Your bids and counter-offers will appear here.':growing?'No active counter-offers yet. New replies will appear here.':'No bids have arrived for your produce yet. Keep your listings up to date or add produce to reach more buyers.';
      return views.length?group(...views.map(v=>key==='buyerBids'?row(model.lot(s,v.lot).name,v.quantity+' kg · '+status(v),money(v.rate)+'/kg',()=>chooseBid(v.id,'bid-detail')):bidRow(v,'grower-bid'))):list('',emptyCopy,key==='buyerBids'?[['Browse produce','market']]:[['Manage listings','inventory'],['Add produce','listing-create']]);
    }
    if(key==='bidDetail'||key==='growerBid'){
      if(!bid)return list('', 'Choose a bid to review.', [['View active bids','active-bids']]);
      const p=group(term(bid),row('Status',status(bid),''),
        row('Offer expiry',when(bid.at+model.expiry),''),stock());
      if((bid.history??[]).length>1){
        p.append(make('h2','Quote history'));
        for(const q of bid.history.slice().reverse())p.append(row(q.by+' quote',when(q.at),money(q.rate)+'/kg'));
      }
      const bidLot=model.lot(s,bid.lot);
      if(model.active(bid)&&bid.by!==s.role){
        if(bidLot&&lotStatus(bidLot)==='Open')p.append(button('Review acceptance','acceptance','trade-primary'),button('Send a counter quote','counter'),button('Decline offer','@decline'));
        else p.append(note('This lot is '+lotStatus(bidLot).toLowerCase()+'. Existing bid and counter history is preserved.'));
      }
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
    if(key==='acceptance')return group(term(bid??{rate:50,quantity:100}),row('Stock after acceptance','For this lot',Math.max(0,lot.stock-(bid?.quantity??0))+' kg'),note(s.free?'One contact unlock is included per account.':'A membership is required only when you unlock another contact. You can continue browsing and negotiating.'));
    if(key==='accepted'||key==='dealHistory'){
      if(!deal)return list('', 'Select a completed trade to see its details.', [['View trade history','history']]);
      const p=group(term(deal),row('Remaining stock',model.lot(s,deal.lot).name,deal.remaining+' kg'));
      if(key==='dealHistory')p.append(button(deal.unlocked?'View contacts':'View contact status',deal.unlocked?'contacts':'contact-pending'));
      return p;
    }
    if(key==='contactStatus')return group(row('Confirmation',deal&&Date.now()>=deal.confirmedAt?'Complete':'Preparing email confirmation',''),row('Contacts',deal?.unlocked?'Unlocked':'Available after confirmation',''));
    if(key==='contacts'){
      if(!deal?.unlocked)return group(note('Contact details are still locked.'),button('View contact status','contact-pending'));
      const phone='+91 90000 00105';
      const field=make('input');field.type='tel';field.value=phone;field.readOnly=true;field.className='trade-contact-phone';field.setAttribute('aria-label','Unlocked contact phone number');
      const copy=button('Copy number',async()=>{try{if(!navigator.clipboard?.writeText)throw new Error('clipboard unavailable');await navigator.clipboard.writeText(phone);s.notice='Phone number copied.';}catch{field.focus();field.select();try{document.execCommand('copy');}catch{}s.notice='Phone number selected for copying.';}render();},'trade-secondary');
      const call=make('a','Call number','trade-secondary');call.href='tel:+91900000105';call.setAttribute('aria-label','Call '+phone);
      return group(row('Business','Konkan Orchard Trading',''),row('Phone number','Unlocked contact',phone),field,copy,call,mascot('contact-unlocked','Tavi celebrates your contact unlock'),row('Business address','12 Market Lane, Ratnagiri',''));
    }
    if(key==='history'){
      if(!['Buying','Selling'].includes(s.historyFilter))s.historyFilter='Buying';
      const filters=make('div',null,'account-history-filters');filters.setAttribute('role','tablist');filters.setAttribute('aria-label','Filter trade history');
      for(const label of ['Buying','Selling']){const tab=button(label,()=>{s.historyFilter=label;save();render();host.querySelector('[aria-selected="true"]')?.focus();},'account-history-tab');tab.setAttribute('role','tab');tab.setAttribute('aria-selected',String((s.historyFilter??'Buying')===label));tab.tabIndex=(s.historyFilter??'Buying')===label?0:-1;tab.addEventListener('keydown',event=>{if(!['ArrowRight','ArrowLeft','Home','End'].includes(event.key))return;event.preventDefault();const order=['Buying','Selling'],at=order.indexOf(label),next=event.key==='Home'?order[0]:event.key==='End'?order.at(-1):order[(at+(event.key==='ArrowRight'?1:order.length-1))%order.length];s.historyFilter=next;save();render();host.querySelector('[aria-selected="true"]')?.focus();});filters.append(tab);}
      const deals=[...s.deals].filter(item=>item.accountRole===(s.historyFilter??'Buying')).reverse();
      const content=deals.length?group(...deals.map(item=>{const lot=model.lot(s,item.lot),tile=make('button',null,'account-deal-row');tile.type='button';tile.append(img(lot?.photo??0));const info=make('span',null,'account-deal-copy');info.append(make('strong',lot?.name??'Produce trade'),make('small',item.quantity+' kg · '+money(item.rate)+'/kg'),make('small',new Date(item.at).toLocaleDateString('en-IN')+' · '+(item.status==='Accepted'?'Agreed':item.status??'Agreed')));tile.append(info);tile.addEventListener('click',()=>{selected=item.id;selectedLot=item.lot;s.historyReturn='history';go('deal-history');});return tile;})):list('',s.historyFilter==='Selling'?'No selling trades to show yet.':'No buying trades to show yet.',[[s.historyFilter==='Selling'?'Manage listings':'Browse produce',s.historyFilter==='Selling'?'inventory':'market']]);
      const page=group(filters,content);page.classList.add('account-history');return page;
    }
    if(key==='subscription'){
      const state=membershipState(),p=group(membershipCard(false));
      const lastPayment=s.membershipEvents.at(-1);
      const paymentStatus=lastPayment?.status??'No payment yet';
      const paymentDetail=lastPayment?paymentStatus+' · '+when(lastPayment.at):'No membership payment has been made on this account.';
      const paymentIndicator=make('span','Last payment · '+paymentStatus,'membership-last-payment');
      paymentIndicator.tabIndex=0;paymentIndicator.title=paymentDetail;paymentIndicator.setAttribute('aria-label',paymentDetail);
      p.append(paymentIndicator);
      if(state==='free'||state==='expired'){
        p.append(make('h2',state==='expired'?'Renew membership':'Choose a membership'));
        p.append(note(s.free?'One free contact unlock is included per account. Membership is shared across Buyer and Grower.':'Your free contact unlock has been used. Choose a membership to unlock additional contacts.'));
        const options=make('div',null,'trade-plan-choice-grid');
        for(const plan of ['Monthly','Annual']){
          const option=button('',()=>{if(s.subscriptionPayment.status==='processing')return;s.selectedPlan=plan;save();render();},'trade-plan-card');
          option.setAttribute('aria-pressed',String(s.selectedPlan===plan));option.setAttribute('aria-label',plan+' membership · price to be confirmed');
          const copy=make('span',null,'trade-plan-card-copy');copy.append(make('strong',plan+' membership'),make('small','Price to be confirmed'));
          const marker=make('span',s.selectedPlan===plan?'Selected':'Select','trade-plan-marker');option.append(copy,marker);options.append(option);
        }
        p.append(options,note('Payment is simulated in this prototype. No amount is charged.'));
        // The plan picker keeps its primary action in the fixed sheet footer.
      }else if(state==='pending'){
        p.append(make('h2','Payment status pending'),note('Check the latest status before starting another payment.'),button('Check payment status','payment-pending','trade-primary'));
        const art=paymentArt('payment-pending','TAVI checks payment status');if(art)p.append(art);
      }else{
        p.append(note('Membership is shared across Buyer and Grower. Previously unlocked contacts remain available after expiry.'));
        if(state==='active')p.append(row('Selected plan',s.plan+' membership',''),row('Access through',new Date(s.planEnds).toLocaleDateString('en-IN'),'',''));
        if(state==='expired')p.append(make('p','Membership expired. Existing unlocked contacts remain available.','trade-note'),button('Renew membership','subscription','trade-primary'));
      }
      return p;
    }
    if(key==='paymentConfirmation')return group(row('Selected plan',s.selectedPlan+' membership',''),row('Price','To be confirmed',''),row('Shared account','Buyer and Grower',''),note('Review your selected billing period. Prices and renewal terms are not configured.'),note('Payment is simulated. AgriConnect does not collect produce payments.'));
    if(key==='paymentProcessing')return group(note('Keep this screen open while the simulated provider checks your payment.'),paymentArt('payment-processing','TAVI checks the payment with an hourglass'),note('Do not start another payment while this check is running.'));
    if(key==='paymentPending')return group(note('The provider has not confirmed the result yet. Your membership has not changed.'),paymentArt('payment-pending','TAVI checks payment status'));
    if(key==='paymentFailure')return group(note('Your membership is unchanged. No contact access was granted.'),paymentArt('payment-failure','TAVI shows that the payment did not complete'));
    if(key==='paymentSuccess')return group(note(s.selectedPlan+' membership is active and shared across Buyer and Grower.'),paymentArt('payment-success','TAVI celebrates the successful transaction'));
    if(key==='account'){
      const details=s.profileDetails??{},displayName=details.fullName||details.name||s.profile||'AgriConnect account';
      const initials=displayName.trim().split(/\s+/).slice(0,2).map(part=>part[0]?.toUpperCase()??'').join('')||'A';
      const profile=button('', 'profile','account-profile-summary');profile.setAttribute('aria-label','Profile: '+displayName);
      const avatar=make('span',initials,'account-avatar'),identity=make('span',null,'account-profile-copy');identity.append(make('strong',displayName),make('small',details.mobile?'+'+'91 ••••• •'+String(details.mobile).replace(/\D/g,'').slice(-4):'Mobile number not added'));
      const edit=make('span',null,'account-edit-chevron');edit.append(icon('arrow-right'));profile.append(avatar,identity,edit);
      const terms=[['Preferences','sliders','preferences'],['Subscription','credit-card','subscription'],['Trading history','history','history'],['Privacy & security','lock-keyhole','privacy-security'],['Help & support','help-circle','help'],['About','info','about']];
      const grouped=make('section',null,'account-settings-group');for(const [title,symbol,target] of terms)grouped.append(settingRow(title,'',symbol,target));
      const signout=settingRow('Sign out','','log-out','@logout');signout.classList.add('account-signout-row');
      const search=make('div',null,'account-search');search.append(icon('search'));const input=document.createElement('input');input.type='search';input.placeholder='Search settings';input.setAttribute('aria-label','Search settings');input.value=s.settingsSearch??'';input.addEventListener('input',()=>{s.settingsSearch=input.value;save();clear.hidden=!input.value;renderSettingsResults();});search.append(input);const clear=button('','@clearSettingsSearch','account-search-clear');clear.setAttribute('aria-label','Clear search');clear.textContent='×';clear.hidden=!(s.settingsSearch??'');search.append(clear);
      const page=group(profile,search);const results=make('div',null,'account-search-results');results.dataset.settingsResults='';page.append(results,group(grouped),signout);
      const renderSettingsResults=()=>{const q=(s.settingsSearch??'').trim().toLowerCase();results.replaceChildren();grouped.hidden=!!q;signout.hidden=!!q;if(!q)return;
        const entries=[['Profile','profile','profile personal name mobile business address verification pan aadhaar bank'],['Preferences','preferences','settings language tamil தமிழ் hindi हिंदी notifications produce product preferences trading location buyer grower விவசாயி किसान'],['Subscription','subscription','subscription payment monthly annual'],['Trading history','history','history trade buying selling'],['Privacy & security','privacy-security','privacy security otp'],['Help & support','help','help support faq'],['About','about','about terms privacy policy'],['Sign out','@logout','logout sign out log out']];
        const matches=entries.filter(([, ,terms])=>terms.toLowerCase().includes(q));if(matches.length)for(const [label,target] of matches)results.append(settingRow(label,'','arrow-right',target));else results.append(make('p','No settings found. Try another search.','trade-note'));};
      renderSettingsResults();page.classList.add('account-hub');return page;
    }
    if(key==='preferences'){
      const locationRecord=refreshOnboardingRecord(),place=locationRecord.values?.['location-settings']?.location||locationRecord.location||locationRecord.values?.business?.location||'Add a trading area',selected=s.producePreferences??[];
      const produceRow=row('Produce preferences',selected.length?selected.join(', '):'Choose produce','',()=>{
        const items=['Mangoes','Tomatoes','Onions','Rice','Coconut'];const controls=items.map(name=>{const input=document.createElement('input');input.type='checkbox';input.checked=selected.includes(name);input.value=name;input.setAttribute('aria-label',name);const label=make('label',name);label.append(input);return {input,label};});
        modal.querySelector('h2').textContent='Produce preferences';const options=make('div',null,'settings-produce-options');options.replaceChildren(...controls.map(c=>c.label));modal.querySelector('.sheet-body').replaceChildren(options);modal.querySelector('.sheet-actions').replaceChildren(button('Save preferences',()=>{s.producePreferences=controls.filter(c=>c.input.checked).map(c=>c.input.value);save();modal.close();render();host.querySelector('[aria-label^="Produce preferences"]')?.focus();},'trade-primary'),button('Cancel',()=>modal.close()));modal.showModal();
      });
      const languageRow=row('Language',s.language,'',()=>{
        const labels=['English','தமிழ்','हिन्दी'];
        const choices=labels.map(label=>{const choice=button(label,()=>{s.language=label;save();modal.close();s.notice='Language updated.';render();host.querySelector('[aria-label^="Language"]')?.focus();},'account-language-choice');choice.setAttribute('role','radio');choice.setAttribute('aria-checked',String(s.language===label));choice.tabIndex=s.language===label?0:-1;choice.addEventListener('keydown',event=>{if(!['ArrowRight','ArrowLeft','Home','End'].includes(event.key))return;event.preventDefault();const i=labels.indexOf(label),next=event.key==='Home'?labels[0]:event.key==='End'?labels.at(-1):labels[(i+(event.key==='ArrowRight'?1:labels.length-1))%labels.length];s.language=next;save();choices.forEach((c,j)=>{c.setAttribute('aria-checked',String(labels[j]===next));c.tabIndex=labels[j]===next?0:-1;});choices[labels.indexOf(next)].focus();});return choice;});
        modal.querySelector('h2').textContent='Language';const choicesGroup=make('div',null,'account-language-options');choicesGroup.setAttribute('role','radiogroup');choicesGroup.setAttribute('aria-label','Preferred language');choicesGroup.append(...choices);modal.querySelector('.sheet-body').replaceChildren(make('p','Choose your preferred language.','trade-note'),choicesGroup);modal.querySelector('.sheet-actions').replaceChildren(button('Done',()=>modal.close(),'trade-secondary'));modal.showModal();
      });
      const trading=settingsSection('Trading',row('Current role','',s.role),button('Switch trading mode','role-switch','trade-secondary'),produceRow,row('Trading location',place,'',()=>{window.agriSettingsLocationReturn=true;window.agriOnboarding('location');}));
      const app=settingsSection('App',languageRow);
      const notifications=settingsSection('Notifications',make('p','Preferences are saved on this device. Essential security and verification messages may still be sent when needed.','trade-note'));
      const labels=[['bids','Bid updates','New bids and counter quotes'],['trades','Trade updates','Accepted deals and contact status'],['verification','Verification updates','PAN, Aadhaar and bank review'],['membership','Membership updates','Payment and membership status']];
      for(const [id,title,detail] of labels){const line=make('label',null,'account-toggle-row');const copy=make('span',null,'account-toggle-copy');copy.append(make('strong',title),make('small',detail));const input=document.createElement('input');input.type='checkbox';input.id='notification-pref-'+id;input.checked=id==='verification'||s.notificationPreferences[id]!==false;input.setAttribute('aria-label',title);if(id==='verification'){input.disabled=true;input.setAttribute('aria-describedby','verification-notice');}input.addEventListener('change',()=>{s.notificationPreferences[id]=input.checked;save();s.notice='Notification preference saved.';render();host.querySelector('#notification-pref-'+id)?.focus();});line.append(copy,input);notifications.append(line);}
      const requiredNotice=make('p','Verification updates are always on.','trade-note');requiredNotice.id='verification-notice';notifications.append(requiredNotice);
      const p=group(trading,app,notifications);return p;
    }
    if(key==='roleSwitch'){
      s.pendingRole??=s.role;
      const p=group(note('Your profile, membership, free contact unlock and trading history stay with this account.'));
      for(const role of ['Buyer','Grower']){const choice=button(role+' mode'+(role===s.role?' · Current role':''),()=>{s.pendingRole=role;save();render();},'trade-role-choice');choice.setAttribute('aria-pressed',String(s.pendingRole===role));p.append(choice);}
      return p;
    }
    if(key==='profile'){
      const p=group(note('Changes are saved in this prototype. A new mobile number must be verified with a code before it is applied.'));
      if(s.profileSaving)p.append(make('p','Saving your changes…','trade-note'));
      if(s.pendingProfileDetails)p.append(note('Verify the new mobile number to finish saving your changes.'));
      p.append(profileVerification());
      return p;
    }
    if(key==='verification')return profileVerification();
    if(key==='notifications')return s.alerts.length?group(...s.alerts.map(n=>row(n.copy,n.detail+' · '+when(n.at),'',()=>{if(n.id){const target=n.target==='@incoming'?(s.role==='Grower'?'grower-bid':'bid-detail'):n.target==='@counter'?(s.role==='Grower'?'grower-bid':'bid-detail'):n.target;chooseBid(n.id,target);}else go(n.target);} ))):list('', 'Updates about bids, deals and your account will appear here.');
    if(key==='language'){
      const options=make('div',null,'account-language-options');options.setAttribute('role','radiogroup');options.setAttribute('aria-label','Preferred language');
      for(const label of ['English','தமிழ்','हिन्दी']){const choice=button(label,()=>{s.language=label;save();s.notice=label+' selected.';render();host.querySelector('[aria-checked="true"]')?.focus();},'account-language-choice');choice.setAttribute('role','radio');choice.setAttribute('aria-checked',String(s.language===label));choice.tabIndex=s.language===label?0:-1;choice.addEventListener('keydown',event=>{if(!['ArrowRight','ArrowLeft','Home','End'].includes(event.key))return;event.preventDefault();const order=['English','தமிழ்','हिन्दी'],at=order.indexOf(label),next=event.key==='Home'?order[0]:event.key==='End'?order.at(-1):order[(at+(event.key==='ArrowRight'?1:order.length-1))%order.length];s.language=next;save();s.notice=next+' selected.';render();host.querySelector('[aria-checked="true"]')?.focus();});options.append(choice);}
      return group(note('Current selection: '+s.language),options);
    }
    if(key==='privacySecurity')return group(row('Sign-in','Mobile OTP',s.verified?'Verified':'Verification needed'),settingRow('Update personal information','Change mobile number with OTP','phone','profile'),settingRow('Privacy and terms','Approved policy content','file-text','legal-information'),note('No account deletion or additional security controls are available in this prototype.'));
    if(key==='legalInformation')return group(note('Approved privacy policy and terms content has not been provided. This prototype does not make additional privacy or legal promises.'));
    if(key==='help'){
      const topics=[['Buying','Browse produce, compare available quantities and send a bid from a listing.'],['Selling','Create and manage produce listings in Grower mode.'],['Bidding','Open bids can be changed or withdrawn before a counter quote. Offers expire 12 hours after placement.'],['Verification','PAN, Aadhaar and bank details are reviewed through the existing verification flow.'],['Subscription','One eligible contact unlock is available per account. Later eligible unlocks use monthly or annual membership; payment is simulated here.'],['Account management','Buyer and Grower roles share your profile, membership, unlocked contacts and trade history.']];
      return group(...topics.map(([title,copy])=>{const d=document.createElement('details');d.className='account-faq';const summary=make('summary',title);summary.tabIndex=0;d.append(summary,make('p',copy));return d;}));
    }
    if(key==='contactSupport')return group(note('Contact support is not configured in this prototype.'),button('Open Help & support','help'));
    if(key==='about')return group(note('AgriConnect helps Buyers and Growers discover produce and manage trade conversations.'),settingRow('Terms and conditions','','file-text','legal-information'),settingRow('Privacy policy','','lock-keyhole','legal-information'));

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
    if(key==='profile')return s.profileDraft??s.pendingProfileDetails??s.profileDetails??{};
    return {};
  }
  function render(){
    const spec=map.catalog[current];if(!spec)return;
    const isMonetization=current==='subscription'||paymentRoutes.has(current);
    shell.classList.toggle('is-monetization',isMonetization);
    if(isMonetization){shell.setAttribute('role','dialog');shell.setAttribute('aria-modal','true');shell.setAttribute('aria-label',spec.title+' dialog');}
    else{shell.removeAttribute('role');shell.removeAttribute('aria-modal');shell.removeAttribute('aria-label');shell.setAttribute('aria-label','Trading workspace');}
    host.setAttribute('data-route-id',semanticRouteId(current));
    const market= current==='lot-details';
    const heading=market?l().name:spec.title;
    const sub=market?l().region+' · Lot '+l().id:spec.copy;
    const nav=shell.querySelector('.trade-nav');
    nav.replaceChildren(...[['Home','home','@home'],[s.role==='Grower'?'Inventory':'Market',s.role==='Grower'?'box':'search','@index'],['Deals','handshake','@bids'],['Account','user','account']].map(([key,symbol,to])=>{const n=button('',to,'trade-nav-button');const glyph=make('span',null,'trade-nav-icon');glyph.append(icon(symbol));n.append(glyph,make('span',key));if((to==='@home'&&current===home())||(to==='@index'&&current===index())||(to==='@bids'&&current===bids())||(to==='account'&&accountRoutes.has(current)))n.setAttribute('aria-current','page');return n;}));
    const header=shell.querySelector('.trade-header');
    const back=button('Back','@back','trade-icon');back.prepend(icon('arrow-left'));
    const alerts=button('Alerts','notifications','trade-icon');alerts.prepend(icon('bell'));
    const settingsChild=(accountRoutes.has(current)&&current!=='account')||paymentRoutes.has(current);
    nav.hidden=settingsChild;
    if(current==='account'){header.hidden=true;header.replaceChildren();}
    else{header.hidden=false;if(settingsChild){const title=make('strong',heading,'trade-settings-header-title');header.replaceChildren(...(current==='payment-processing'?[title]:[back,title]));}else header.replaceChildren(back,make('span','','trade-header-spacer'),alerts);}
    if(isMonetization){const grabber=make('span','','monetization-grabber');grabber.setAttribute('aria-hidden','true');header.prepend(grabber);}
    host.replaceChildren(make('h1',heading),...(sub?[make('p',sub,'trade-intro')]:[]));
    if(s.notice){const status=make('p',s.notice,'trade-success');status.setAttribute('role','status');host.append(status);s.notice='';save();}
    if(spec.photo!==undefined&&current!=='listing-detail')host.append(img(l().photo));
    for(const [title,detail,to] of spec.items??[])host.append(row(title,detail,'',()=>route(to)));
    const entry=values(current);
    for(const [id,label,type,choices] of spec.fields??[]){
      const group=make('label',label,'trade-field');
      const control=document.createElement(type==='choice'?'select':'input');control.name=id;
      if(type==='choice')for(const option of choices){const item=make('option',option);item.value=option;control.append(item);}
      else{control.type=type;if(type==='number'){control.inputMode='decimal';control.step='any';if(id==='minimum')control.min='0';}if(current==='profile'){if(id==='pin'){control.inputMode='numeric';control.maxLength=6;}if(id==='mobile'){control.inputMode='tel';control.maxLength=14;}}}
      if(entry[id]!==undefined)control.value=entry[id];group.append(control);host.append(group);
    }
    if(spec.dynamic)host.append(dynamic(spec.dynamic));
    const err=make('p','','trade-error');err.hidden=true;err.setAttribute('role','alert');host.append(err);
    const footer=shell.querySelector('.trade-actions');
    let footerActions=[spec.primary,spec.secondary].filter(Boolean);
    if(current==='subscription'){
      const state=membershipState();
      footerActions=state==='free'||state==='expired'?[[state==='expired'?'Review renewal':'Review membership','payment-confirmation']]:state==='pending'?[['Check payment status','payment-pending']]:[];
    }
    footer.replaceChildren(...footerActions.map(([label,to],j)=>{
      let copy=label;if(current==='role-switch'&&to==='@confirmRole')copy=s.pendingRole===s.role?'Continue as '+s.role:'Switch to '+s.pendingRole;if(current==='profile'&&to==='@saveProfile'&&s.profileSaving)copy='Saving…';if(current==='payment-success'&&to==='@paymentContinue'&&returnAfterUnlock)copy='Continue to unlock contact';
      const action=button(copy,to,j?'trade-secondary':'trade-primary');if(current==='profile'&&s.profileSaving&&to==='@saveProfile'){action.disabled=true;action.setAttribute('aria-busy','true');}return action;
    }));
    footer.hidden=!footer.children.length;
  }
  function finishSubscriptionPayment(){
    if(s.subscriptionPayment?.status!=='processing')return;
    setTimeout(()=>{
      if(s.subscriptionPayment?.status!=='processing')return;
      const event=s.membershipEvents.at(-1);
      if(s.subscriptionPayment.attempts===1){s.subscriptionPayment.status='failure';if(event)event.status='Payment failed';save();if(current==='payment-processing')go('payment-failure');return;}
      s.subscriptionPayment.status='pending';if(event)event.status='Payment pending';save();if(current==='payment-processing')go('payment-pending');
    },900);
  }
  function beginSubscriptionPayment(){
    if(s.plan&&s.planEnds>Date.now())return go('subscription');
    if(['processing','pending'].includes(s.subscriptionPayment.status))return go('payment-pending');
    s.subscriptionPayment={status:'processing',plan:s.selectedPlan,attempts:(s.subscriptionPayment.attempts??0)+1};
    s.membershipEvents.push({id:'M'+Date.now(),plan:s.selectedPlan,at:Date.now(),status:'Processing'});
    save();go('payment-processing');finishSubscriptionPayment();
  }
  function completeSubscriptionPayment(){
    if(s.subscriptionPayment.status!=='pending')return;
    const event=s.membershipEvents.at(-1);s.subscriptionPayment.status='success';if(event)event.status='Membership active';
    model.subscribe(s,s.subscriptionPayment.plan??s.selectedPlan??'Monthly');save();go('payment-success');
  }
  function continueAfterPayment(){
    if(s.subscriptionPayment.status!=='success')return;
    if(returnAfterUnlock){selected=returnAfterUnlock;returnAfterUnlock='';const deal=d();if(deal)selectedLot=deal.lot;Object.assign(s,{selected,selectedLot,returnAfterUnlock});save();if(deal&&Date.now()>=deal.confirmedAt&&completePendingUnlock()){go('contacts');return;}go('contact-pending');return;}
    go('subscription');
  }
  function route(dest){
    try{
      if(!dest)return;
      const v=clearForm();
      if(dest==='@clearSettingsSearch'){s.settingsSearch='';save();render();host.querySelector('[aria-label="Search settings"]')?.focus();return;}
      if(dest==='@back'){
        if(current==='deal-history'&&s.historyReturn){s.historyReturn='';return go('history');}
        if(current==='profile'){s.profileDraft={...v};save();}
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
      if(dest==='@search'){
        const minimum=v.minimum===''?0:Number(v.minimum);
        if(!Number.isFinite(minimum)||minimum<0)throw Error('Minimum available stock must be 0 kg or more.');
        s.filters={query:(v.query??'').trim(),category:v.category??'All produce',minimum};return go('market');
      }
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
        const item={id:'L'+crypto.randomUUID().slice(0,5),name:draft.name.trim(),region:draft.region.trim(),stock:+draft.stock,ask:+draft.ask,notes:draft.notes,photo:draft.photoIndex??0,status:'open'};
        s.lots.push(item);selectedLot=item.id;draft={};return go('listing-detail');
      }
      if(dest==='@saveListing'){
        if(!Number.isInteger(+v.stock)||+v.stock<0||+v.ask<=0)throw Error('Check available stock and asking rate.');
        Object.assign(l(),{stock:+v.stock,ask:+v.ask,notes:v.notes,status:v.status==='Closed'?'closed':'open'});return go('listing-detail');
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
      if(dest==='@withdraw')return confirm('Withdraw this bid?','You can place a new bid while stock is available.','Withdraw',()=>{model.withdraw(b());s.notice='Bid withdrawn.';go('bid-detail');});
      if(dest==='@decline')return confirm('Decline this offer?','The offer will close, its quote history will remain available, and no stock will be deducted.','Decline offer',()=>{model.decline(b(),s.role);s.notice='Offer declined.';go(s.role==='Grower'?'grower-bid':'bid-detail');});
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
        if(l().status==='closed'||l().stock<=0)throw Error('This lot is closed or sold out. The bid history is preserved.');
        if(b().quantity>l().stock)throw Error('Available stock has changed. This quantity can no longer be accepted.');
        model.accept(s,b(),s.role);notify('Deal confirmed',l().name,'deal-history',b().id);return go('deal-accepted');
      }
      if(dest==='@unlock'){
        if(!d())throw Error('Choose a completed deal.');
        if(d().unlocked)return go('contacts');
        if(Date.now()<d().confirmedAt){render();error('Confirmation is still being prepared. Check again shortly.');return;}
        if(!model.eligible(s)){
          returnAfterUnlock=selected;s.returnAfterUnlock=selected;save();
          return sheet('Choose a membership','Your free contact unlock has been used. Choose monthly or annual membership to unlock this contact. Existing unlocked contacts remain available. Prices are not confirmed.',[
            button('Monthly membership · price to be confirmed',()=>{s.selectedPlan='Monthly';save();modal.close();go('payment-confirmation');},'trade-primary'),
            button('Annual membership · price to be confirmed',()=>{s.selectedPlan='Annual';save();modal.close();go('payment-confirmation');}),
            button('Not now',()=>modal.close())]);
        }
        if(!model.unlock(s,d()))throw Error('Contact access is not available yet.');
        notify('Contacts unlocked',l().name,'contacts',d().id);return go('contacts');
      }
      if(dest==='@subscribe'||dest==='@startSubscriptionPayment')return beginSubscriptionPayment();
      if(dest==='@retrySubscriptionPayment'){if(s.subscriptionPayment.status!=='failure')return go('subscription');return beginSubscriptionPayment();}
      if(dest==='@checkSubscriptionPayment')return completeSubscriptionPayment();
      if(dest==='@paymentContinue')return continueAfterPayment();
      if(dest==='@saveProfile'){
        const details={fullName:String(v.fullName??'').trim(),name:String(v.name??'').trim(),address:String(v.address??'').trim(),pin:String(v.pin??'').trim(),mobile:String(v.mobile??'').trim()};
        const invalid=(details.fullName&&details.fullName.length<2)?'Enter your full name.':details.name.length<2?'Enter a business name.':details.address.length<3?'Enter a business address.':!/^\d{6}$/.test(details.pin.replace(/\s/g,''))?'Enter a 6-digit PIN code.':!/^\d{10}$/.test(details.mobile.replace(/\D/g,''))?'Enter a 10-digit mobile number.':'';
        if(invalid){error(invalid);const field=host.querySelector('[name="'+(invalid.includes('full name')?'fullName':invalid.includes('business name')?'name':invalid.includes('address')?'address':invalid.includes('PIN')?'pin':'mobile')+'"]');field?.setAttribute('aria-invalid','true');field?.focus();return;}
        s.profileDraft=details;s.profileSaving=true;s.notice='';if(!save()){s.profileSaving=false;error('Changes could not be saved on this device. Keep this screen open and retry.');return;}render();
        clearTimeout(profileSaveTimer);profileSaveTimer=setTimeout(()=>{
          s.profileSaving=false;
          if(details.mobile.replace(/\D/g,'')!==String(s.profileDetails.mobile).replace(/\D/g,'')){
            s.pendingProfileDetails=details;save();window.agriAccountMobileChange=details.mobile;window.agriOnboarding('mobile');return;
          }
          s.profileDetails=details;s.profile=details.name;s.profileDraft=null;s.pendingProfileDetails=null;s.notice='Changes saved on this device.';
          if(!save())s.notice='Changes are only in this prototype session. Storage is unavailable; retry before leaving this screen.';
          render();
        },350);return;
      }
      if(dest==='@cancelProfile'){clearTimeout(profileSaveTimer);s.profileSaving=false;s.profileDraft=null;s.pendingProfileDetails=null;save();return go('account');}
      if(dest==='@confirmRole'){
        const next=s.pendingRole??s.role;if(!['Buyer','Grower'].includes(next))throw Error('Choose Buyer or Grower.');
        if(next===s.role){s.pendingRole=next;return go('account');}
        s.role=next;s.pendingRole=next;save();return go(home());
      }
      if(dest==='@saveLanguage'){s.language=v.language??s.language;save();return go('account');}
      if(dest==='@verification'){return window.agriOnboarding(s.verified?'approved':'mobile');}
      if(dest==='@logout')return sheet('Sign out?','You can sign in again using your mobile number.',[button('Cancel',()=>modal.close()),button('Sign out',()=>{modal.close();s.verified=false;s.returning=true;save();window.agriOnboarding('welcome');},'trade-danger')]);
      if(dest.startsWith('@help')){
        return sheet('Help and support',({
          '@helpBids':'An offer expires 12 hours after it is placed. An open bid can be changed or withdrawn before a counter quote.',
          '@helpContacts':'After acceptance, the parties receive confirmation before contact details become available. Contacts stay in Trade history.',
          '@helpSubscription':'One contact unlock is included per account. Monthly or annual membership is required for later contact unlocks. Final price and renewal details are pending confirmation.'
        })[dest],[button('Close',()=>modal.close())]);
      }
      if(dest==='counter'&&(!model.active(b())||b().by===s.role))throw Error('This quote cannot be countered.');
      if(dest==='inventory'||dest==='incoming')growing=false;
      go(dest);
    }catch(err){error(err.message);}
  }
  window.agriOpen=(target,from,preference)=>{
    if(target==='contact-support'&&['otp-invalid','mobile-unavailable','verification-rejected','correction'].includes(from)){go('contact-support');return true;}
    if(target==='help'&&['otp-invalid','mobile-unavailable','verification-rejected','correction'].includes(from)){go('help');return true;}
    if(target==='account-location-done'||target==='account-location-cancel'){window.agriSettingsLocationReturn=false;s.notice=target==='account-location-done'?'Trading location saved.':'Trading location unchanged.';save();go('trading-preferences');return true;}
    if(target==='account-mobile-cancel'){
      window.agriAccountMobileChange=null;s.profileSaving=false;s.notice='Mobile change cancelled. Your other edits remain saved as a draft.';save();go('profile');return true;
    }
    if(target==='account-mobile-verified'){
      const details=s.pendingProfileDetails;if(!details)return false;
      details.mobile=String(from??details.mobile);s.profileDetails=details;s.profile=details.name;s.profileDraft=null;s.pendingProfileDetails=null;s.profileSaving=false;s.notice='New mobile number verified. Profile changes saved.';
      if(!save())s.notice='Mobile number verified in this prototype session, but device storage is unavailable.';
      go('account');return true;
    }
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
  window.agriSession=()=>({returning:s.returning,verified:s.verified,role:s.role});
  window.agriVerificationIssues=()=>s.verificationIssues??{};
  window.agriResolveVerificationIssue=key=>{if(s.verificationIssues){delete s.verificationIssues[key];save();}};
  window.addEventListener('popstate',e=>{if(e.state?.trade){go(e.state.trade,false);}else shell.hidden=true;});
  if(s.verified&&map.catalog[current])go(current,false);
  if(!reviewKey)finishSubscriptionPayment();
}
