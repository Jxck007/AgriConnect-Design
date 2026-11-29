const screens=JSON.parse(document.getElementById('screen-data').textContent).screens;
const byId=new Map(screens.map(function(x){return[x.id,x]}));
const pick=function(re){const x=screens.find(function(s){return re.test(s.title)});if(!x)throw Error('Missing screen '+re);return x.id};
const s={welcome:pick(/^01 - Welcome/),signin:pick(/^02 - Sign In/),language:pick(/^03 - Language/),role:pick(/^04 - Switch Role/),pref:pick(/^04 - Trading Preference/),intro:pick(/^05 - Trading Introduction/),mobile:pick(/^06 - Verify Mobile/),otp:pick(/^07 - Verify Code/),business:pick(/^10 - Business and Location/),pan:pick(/^11 - PAN & Aadhaar/),review:pick(/^13 - Review & Submit/),pending:pick(/^14 - Verification Pending/),ready:pick(/^15 - Account Ready/),buyer:pick(/^Buyer Home/),grower:pick(/^Grower Home/),market:pick(/^Find Produce/),marketOverview:pick(/^Agri-Market B2B/),filter:pick(/^Search, Filters/),listing:pick(/^Listing Detail/),lot:pick(/^Lot Details/),sellerInfo:pick(/^Seller Information/),placeBid:pick(/^Place Bid$/),bidReview:pick(/^Bid Review$/),activeBids:pick(/^Active Bids$/),competing:pick(/^Competing Bids$/),bidDetail:pick(/^Bid Details/),editBid:pick(/^Edit Bid$/),withdraw:pick(/^Withdraw Bid$/),inventory:pick(/^Inventory Management/),sellerInventory:pick(/^Seller Inventory/),add:pick(/^Add Produce/),media:pick(/^Listing Media/),publish:pick(/^Listing Review/),update:pick(/^Update Listing/),incoming:pick(/^Incoming Bids/),reviewBid:pick(/^Review Bid/),counter:pick(/^Send Counter Quote/),counterReview:pick(/^Counter Quote Review/),offer:pick(/^Offer Acceptance/),deal:pick(/^Deal Accepted -/),dealContacts:pick(/^Deal Accepted & Contacts/),sellerContact:pick(/^Deal Confirmed & Buyer Contact/),unlocked:pick(/^Unlocked Contacts/),activeDeals:pick(/^Active Deals/),history:pick(/^Deals & Trade History/),tradeHistory:pick(/^Trade History/),historyDetail:pick(/^Deal History Detail/),confirm:pick(/^Confirm Decline/),cancelled:pick(/^Deal Cancelled/),plans:pick(/^01 - Membership Plans/),confirmPlan:pick(/^02 - Confirm Membership/),processing:pick(/^03 - Payment Processing/),failed:pick(/^04 - Payment Failed/),payPending:pick(/^05 - Payment Pending/),success:pick(/^06 - Payment Successful/),manage:pick(/^07 - Membership Management/),expired:pick(/^08 - Membership Expired/),account:pick(/^Seller Account & Profile/),profile:pick(/^05 - Profile/),prefs:pick(/^02 - Preferences/),appPrefs:pick(/^08 - App Preferences/),notifications:pick(/^Notifications$/),noticePrefs:pick(/^09 - Notification Preferences/),privacy:pick(/^11 - Privacy & Security/),legal:pick(/^12 - Legal Information/),about:pick(/^14 - About/),help:pick(/^15 - Help & Support/),support:pick(/^13 - Contact Support/),signout:pick(/^16 - Sign Out Confirmation/),verifyDetails:pick(/^06 - Verification Details/),unavailable:pick(/^08 - Verification Unavailable/),rejected:pick(/^17 - Verification Rejected/),correction:pick(/^16 - Identity Correction/),invalid:pick(/^09 - Invalid Code Recovery/),languagePrefs:pick(/^10 - Language/),sellerDeals:pick(/^Seller Deals & Payments/),sellerNotices:pick(/^Seller Notifications/),onboardNotices:pick(/^07 - Notifications/)};
const flows=[
 {id:'onboarding',name:'01 · New account onboarding',steps:[s.welcome,s.language,s.pref,s.intro,s.mobile,s.otp,s.business,s.pan,s.review,s.pending,s.ready]},
 {id:'returning',name:'02 · Returning user sign-in',steps:[s.signin,s.mobile,s.otp,s.ready,s.role]},
 {id:'auth-invalid',name:'03 · Sign-in: incorrect code recovery',steps:[s.invalid,s.otp,s.ready]},
 {id:'auth-unavailable',name:'04 · Sign-in: code delivery recovery',steps:[s.unavailable,s.mobile,s.otp,s.ready]},
 {id:'buyer',name:'05 · Buyer: discover and bid',steps:[s.buyer,s.market,s.filter,s.lot,s.placeBid,s.bidReview,s.activeBids,s.competing,s.bidDetail]},
 {id:'buyer-edits',name:'06 · Buyer: edit or withdraw a bid',steps:[s.activeBids,s.bidDetail,s.editBid,s.withdraw,s.confirm]},
 {id:'grower-list',name:'07 · Grower: create and manage a lot',steps:[s.grower,s.inventory,s.add,s.media,s.publish,s.sellerInventory,s.listing,s.update]},
 {id:'grower-accept',name:'08 · Grower: accept an incoming bid',steps:[s.grower,s.incoming,s.reviewBid,s.offer,s.deal,s.sellerContact]},
 {id:'counter',name:'09 · Counter quote: send and respond',steps:[s.grower,s.incoming,s.reviewBid,s.counter,s.counterReview,s.bidDetail,s.offer,s.deal,s.dealContacts,s.unlocked]},
 {id:'buyer-connect',name:'10 · Buyer: accept and connect',steps:[s.notifications,s.bidDetail,s.offer,s.deal,s.dealContacts,s.unlocked,s.activeDeals]},
 {id:'history',name:'11 · Deals, contacts, and history',steps:[s.activeDeals,s.deal,s.dealContacts,s.sellerDeals,s.history,s.tradeHistory,s.historyDetail,s.cancelled,s.unlocked]},
 {id:'membership',name:'12 · Membership: purchase success',steps:[s.plans,s.confirmPlan,s.processing,s.success,s.unlocked]},
 {id:'payment-pending',name:'13 · Membership: pending payment',steps:[s.processing,s.payPending,s.success,s.unlocked]},
 {id:'payment-failure',name:'14 · Membership: failed payment retry',steps:[s.failed,s.plans,s.confirmPlan,s.processing]},
 {id:'membership-management',name:'15 · Membership: manage or renew',steps:[s.manage,s.expired,s.plans]},
 {id:'account',name:'16 · Account and settings',steps:[s.account,s.profile,s.verifyDetails,s.prefs,s.noticePrefs,s.privacy,s.legal,s.about,s.help,s.support,s.signout]},
 {id:'preference-variants',name:'17 · Preferences and language screen variants',steps:[s.prefs,s.appPrefs,s.languagePrefs]},
 {id:'verification',name:'18 · Verification correction and resubmission',steps:[s.pending,s.verifyDetails,s.rejected,s.correction,s.pan,s.review,s.pending,s.ready]},
 {id:'notifications',name:'19 · Notifications by role',steps:[s.notifications,s.onboardNotices,s.sellerNotices,s.activeBids,s.incoming,s.activeDeals]},
 {id:'seller-profile',name:'20 · Lot and seller details',steps:[s.lot,s.sellerInfo]},
 {id:'reference',name:'21 · Stitch market reference screen',steps:[s.marketOverview]}
].map(function(f){return Object.assign({},f,{steps:Array.from(new Set(f.steps))})});
const used=new Set(flows.flatMap(function(f){return f.steps}));
const ungrouped=screens.filter(function(x){return !used.has(x.id)});
if(ungrouped.length)flows.push({id:'screen-variants',name:'16 · Remaining Stitch screens and variants',steps:ungrouped.map(function(x){return x.id})});
const allOrder=[],seen=new Set();
flows.forEach(function(f){f.steps.forEach(function(id){if(!seen.has(id)){seen.add(id);allOrder.push(id)}})});
screens.forEach(function(x){if(!seen.has(x.id)){seen.add(x.id);allOrder.push(x.id)}});
const all={id:'all',name:'All '+screens.length+' screens · ordered by journey',steps:allOrder},journeys=flows.concat(all),$=function(id){return document.getElementById(id)},frame=$('screen');
const st={flow:'onboarding',id:flows[0].steps[0],mode:'buyer',free:false,paid:false};
const answers={};
const navigationStack=[];
// Demo trade data is kept in this tab only; no real offer or payment is submitted.
let restoredTrade={};try{restoredTrade=JSON.parse(sessionStorage.getItem('agriconnect-demo-trade')||'{}')}catch(e){}
const trade=Object.assign({quantity:1000,rate:46,stock:2400,remaining:2400,status:'draft',accepted:false},restoredTrade);
st.showOwnBid=Boolean(trade.showOwnBid);
function saveTrade(){try{sessionStorage.setItem('agriconnect-demo-trade',JSON.stringify(trade))}catch(e){}}
const fmt=function(n){return Number(n).toLocaleString('en-IN',{maximumFractionDigits:2})};
function setLabeled(doc,label,value){const el=Array.from(doc.querySelectorAll('span,p')).find(function(x){return x.children.length===0&&x.textContent.trim()===label});if(!el)return;let next=el.nextElementSibling;if(next)next.textContent=value}
function renderTrade(doc){
 if(st.id===s.bidReview){setLabeled(doc,'Bid Quantity',fmt(trade.quantity)+' kg');setLabeled(doc,'Offered Rate','₹'+fmt(trade.rate)+' / kg');setLabeled(doc,'Total Bid Value','₹'+fmt(trade.quantity*trade.rate))}
 if(st.id===s.activeBids&&trade.status!=='draft'){setLabeled(doc,'Your Bid','₹'+fmt(trade.rate)+' / kg · '+fmt(trade.quantity)+' kg');setLabeled(doc,'Total Calculation','₹'+fmt(trade.quantity*trade.rate));if(trade.status!=='open'){const label=trade.status==='withdrawn'?'Withdrawn':'Accepted';doc.querySelectorAll('span').forEach(function(el){if(el.children.length===0&&el.textContent.trim()==='Awaiting Seller')el.textContent=label;if(el.children.length===0&&el.textContent.trim()==='Awaiting seller review · No action needed')el.textContent=trade.status==='withdrawn'?'This bid has been withdrawn':'This deal was accepted'})}}
 if(st.id===s.bidDetail&&st.showOwnBid&&trade.status!=='draft'){const main=doc.querySelector('main');if(main){main.innerHTML='<div style="padding:24px 20px;font-family:system-ui;color:#16231c"><h2 style="font-size:22px;font-weight:700">Fresh Nashik Tomatoes</h2><p>Lot #NSK-8492 · Nashik</p><div style="background:white;border-radius:16px;padding:16px;margin-top:20px"><p style="font-weight:700">'+(trade.status==='accepted'?'Deal accepted':trade.status==='withdrawn'?'Bid withdrawn':'Awaiting grower response')+'</p><p>Quantity: '+fmt(trade.quantity)+' kg</p><p>Bid rate: ₹'+fmt(trade.rate)+' / kg</p><p style="font-size:20px;font-weight:700;color:#005b3f">Total: ₹'+fmt(trade.quantity*trade.rate)+'</p></div>'+(trade.status==='open'?'<div style="display:grid;gap:10px;margin-top:20px"><button type="button" data-demo-action="edit" style="min-height:48px;border:0;border-radius:12px;background:#005b3f;color:white;font-weight:700">Edit bid</button><button type="button" data-demo-action="withdraw" style="min-height:48px;border:1px solid #005b3f;border-radius:12px;background:white;color:#005b3f;font-weight:700">Withdraw bid</button></div>':'')+'</div>'}}
 if(st.id===s.reviewBid&&trade.status==='open'){const main=doc.querySelector('main');if(main)main.innerHTML='<div style="padding:24px 20px;font-family:system-ui;color:#16231c"><h2 style="font-size:22px;font-weight:700">Incoming bid</h2><p>Fresh Nashik Tomatoes · Lot #NSK-8492</p><div style="background:white;border-radius:16px;padding:16px;margin-top:20px"><p>Quantity: '+fmt(trade.quantity)+' kg</p><p>Offered rate: ₹'+fmt(trade.rate)+' / kg</p><p style="font-size:20px;font-weight:700;color:#005b3f">Total: ₹'+fmt(trade.quantity*trade.rate)+'</p><p>Stock after acceptance: '+fmt(trade.remaining-trade.quantity)+' kg</p></div><button type="button" style="width:100%;min-height:48px;margin-top:20px;border:0;border-radius:12px;background:#005b3f;color:white;font-weight:700">Accept bid</button></div>'}
 if(st.id===s.offer){setLabeled(doc,'Total Lot',fmt(trade.stock)+' kg');setLabeled(doc,'Deal Quantity',fmt(trade.quantity)+' kg');setLabeled(doc,'Remaining Stock',fmt(trade.accepted?trade.remaining:trade.stock-trade.quantity)+' kg available');setLabeled(doc,'Agreed Rate','₹'+fmt(trade.rate)+' / kg');setLabeled(doc,'Total Amount','₹'+fmt(trade.quantity*trade.rate))}
 if(st.id===s.deal){setLabeled(doc,'Total Lot',fmt(trade.stock)+' kg');setLabeled(doc,'Agreed',fmt(trade.quantity)+' kg');setLabeled(doc,'Remaining Stock',fmt(trade.remaining)+' kg');setLabeled(doc,'Deal Amount','₹'+fmt(trade.quantity*trade.rate));const rate=Array.from(doc.querySelectorAll('p')).find(function(x){return /^Agreed:/.test(x.textContent.trim())});if(rate)rate.textContent='Agreed: ₹'+fmt(trade.rate)+' / kg'}
}
function feedback(doc,message){let el=doc.getElementById('prototype-feedback');if(!el){el=doc.createElement('div');el.id='prototype-feedback';el.setAttribute('role','status');Object.assign(el.style,{position:'fixed',bottom:'16px',left:'16px',right:'16px',zIndex:'99999',padding:'12px',borderRadius:'10px',background:'#173d2d',color:'white',font:'14px system-ui',boxShadow:'0 2px 12px #0003'});doc.body.append(el)}el.textContent=message;clearTimeout(el._timer);el._timer=setTimeout(function(){el.remove()},4000)}
function flow(){return journeys.find(function(x){return x.id===st.flow})||flows[0]}
function screen(){return byId.get(st.id)||screens[0]}
function makePicker(){
 const root=$('lists');
 const available=new Set([s.welcome,s.signin,s.language,s.pref,s.intro,s.mobile,s.otp,s.business,s.pan,s.review,s.pending,s.ready,s.buyer,s.grower,s.market,s.lot,s.placeBid,s.bidReview,s.activeBids,s.bidDetail,s.withdraw,s.inventory,s.add,s.media,s.publish,s.listing,s.update,s.incoming,s.reviewBid,s.counter,s.offer,s.deal,s.unlocked,s.activeDeals,s.plans,s.confirmPlan,s.processing,s.payPending,s.failed,s.success,s.manage,s.account,s.role,s.profile,s.prefs,s.languagePrefs,s.notifications,s.help,s.signout]);
 journeys.forEach(function(f){
  if(f.id==='all'||!f.steps.some(function(id){return available.has(id)}))return;
  const d=document.createElement('details');d.className='group';d.dataset.flow=f.id;
  const summary=document.createElement('summary');summary.textContent=f.name;
  const items=document.createElement('div');items.className='items';
  f.steps.forEach(function(id){const x=byId.get(id);if(!x||!available.has(id))return;const b=document.createElement('button');b.type='button';b.className='item';b.textContent=x.title.replace(/ - AgriConnect$/,'');b.dataset.screen=id;b.dataset.flow=f.id;b.addEventListener('click',function(){go(id,f.id);$('picker').close()});items.append(b)});
  d.append(summary,items);root.append(d)
 })
}
function draw(){
 const f=flow(),x=screen();let i=f.steps.indexOf(st.id);if(i<0)i=0;
 $('journey').textContent=f.name;$('title').textContent=x.title.replace(/ - AgriConnect$/,'');
 $('count').textContent=(i+1)+' / '+f.steps.length;$('bar').style.width=((i+1)/f.steps.length*100)+'%';
 $('back').disabled=navigationStack.length===0;$('next').textContent=i===f.steps.length-1?'Restart ↻':'Continue →';
 if(frame.dataset.id!==x.id){frame.dataset.id=x.id;frame.title=x.title;frame.style.visibility='hidden';frame.srcdoc=x.html}
 document.querySelectorAll('.item').forEach(function(b){if(b.dataset.screen===st.id)b.setAttribute('aria-current','step');else b.removeAttribute('aria-current')});
 document.querySelectorAll('.group').forEach(function(d){d.open=d.dataset.flow===st.flow})
}
function go(id,flowId,push){
 if(!byId.has(id))return;
 if(push!==false&&id!==st.id)navigationStack.push({id:st.id,flow:st.flow});
 const previousMode=st.mode;
 st.flow=journeys.some(function(f){return f.id===flowId})?flowId:st.flow;st.id=id;
 if(['grower-list','grower-accept'].includes(st.flow))st.mode='grower';
 if(['buyer','buyer-edits','buyer-connect'].includes(st.flow))st.mode='buyer';
 if(st.flow==='counter'&&id===s.bidDetail)st.mode='buyer';

 if(!flow().steps.includes(id)){
  const candidates=flows.filter(function(f){return f.steps.includes(id)});
  const preferred=previousMode==='buyer'?['buyer-connect','counter','buyer','history']:['grower-accept','counter','grower-list','history'];
  st.flow=candidates.find(function(f){return preferred.includes(f.id)})?.id||candidates[0]?.id||'all';
  if(['grower-list','grower-accept'].includes(st.flow))st.mode='grower';
  if(['buyer','buyer-edits','buyer-connect'].includes(st.flow))st.mode='buyer';
  if(st.flow==='counter'&&id===s.bidDetail)st.mode='buyer';
 }
 if(push!==false){try{history.pushState({id:st.id,flow:st.flow},'','#'+st.id)}catch(e){}}
 draw()
}
function back(){const previous=navigationStack.pop();if(previous){go(previous.id,previous.flow,false);try{history.replaceState(previous,'','#'+previous.id)}catch(e){}}else if(st.id!==s.welcome){const fallback=typeof demo!=='undefined'&&(demo.role==='grower')?s.grower:s.buyer;go(fallback,'all')}}
function next(){const f=flow(),i=f.steps.indexOf(st.id);if(i<0||i>=f.steps.length-1){go(f.steps[0],f.id);return}go(f.steps[i+1],f.id)}
function action(label,path){
 const t=(path+' '+label).toLowerCase().replace(/\s+/g,' ').trim(),id=st.id,has=function(re){return re.test(t)};
 if(id===s.welcome){if(has(/get started|create account/))return s.language;if(has(/sign in|log in/))return s.signin}
 if(id===s.signin){if(has(/continue with mobile/)){st.returning=true;return s.mobile}if(has(/create account/)){st.returning=false;return s.language}}
 if(id===s.language&&has(/continue/))return s.pref;
 if(id===s.pref&&has(/sell produce|grower/)){st.mode='grower';return null}
 if(id===s.pref&&has(/buy produce|buyer/)){st.mode='buyer';return null}
 if(id===s.pref&&has(/continue/))return s.intro;
 if(id===s.intro){if(has(/continue to verification/))return s.mobile;if(has(/browse produce/))return s.buyer}
 if(id===s.mobile&&has(/send code|try again/))return s.otp;
 if(id===s.mobile&&has(/trouble receiving/))return s.unavailable;
 if(id===s.otp&&has(/verify code/))return st.returning?s.ready:s.business;
 if(id===s.invalid){if(has(/try again/))return s.otp;if(has(/change mobile/))return s.mobile}
 if(id===s.unavailable){if(has(/try again|change mobile/))return s.mobile}
 if(id===s.business&&has(/continue/))return s.pan;
 if(id===s.pan&&has(/continue/))return s.review;
 if(id===s.review&&has(/submit for verification/))return s.pending;
 if(id===s.verifyDetails&&has(/add pan|add aadhaar/))return s.pan;
 if(id===s.pending&&has(/check status/))return s.ready;
 if(id===s.rejected){if(has(/review details/))return s.verifyDetails;if(has(/contact support/))return s.help}
 if(id===s.correction){if(has(/replace document/))return s.pan;if(has(/back to status/))return s.pending}
 if(id===s.ready&&has(/open marketplace/))return st.mode==='grower'?s.grower:s.buyer;
 if(id===s.role&&has(/continue as/))return st.mode==='grower'?s.grower:s.buyer;
 if(id===s.ready){
  if(has(/grower|seller/)){st.mode='grower';return s.grower}
  if(has(/buyer/)){st.mode='buyer';return s.buyer}
 }
 if(id===s.buyer){
  if(has(/filter|search/))return s.filter;
  if(has(/explore all produce|market|see all|view produce/))return s.market;
  if(has(/inventory/)){st.mode='grower';return s.grower}
  if(has(/deals/))return s.activeDeals;
 }
 if(id===s.market&&has(/filter|sort/))return s.filter;
 if(id===s.filter&&has(/apply|show results|view produce/))return s.market;
 if(id===s.market&&has(/tomato|mango|lot|view produce/))return s.lot;
 if(id===s.lot){if(has(/seller information|seller profile/))return s.sellerInfo;if(has(/submit offer|place bid|make an offer/))return s.placeBid}
 if(id===s.sellerInfo&&has(/back to lot|lot/))return s.lot;
 if(id===s.placeBid&&has(/review|submit offer|continue/))return s.bidReview;
 if(id===s.bidReview&&has(/submit bid/))return s.activeBids;
 if(id===s.activeBids){
  if(has(/adjust bid|edit/))return s.editBid;
  if(has(/review\s*(?:&|and)\s*respond|view status|details/))return s.bidDetail;
  if(has(/competing bids|rank/))return s.competing;
 }
 if(id===s.competing&&has(/raise bid/))return s.placeBid;
 if(id===s.bidDetail){
  if(has(/edit bid/))return s.placeBid;
  if(has(/accept counteroffer|accept offer/))return s.offer;
  if(has(/suggest price|send counteroffer|counter quote/))return s.counter;
  if(has(/withdraw/))return s.withdraw;
  if(has(/decline/))return s.confirm;
 }
 if(id===s.editBid&&has(/save changes|save|review|update bid/))return s.activeBids;
 if(id===s.withdraw){if(has(/confirm withdrawal/))return st.showOwnBid?s.activeBids:s.confirm;if(has(/keep bid active/))return s.bidDetail}
 if(id===s.confirm&&has(/confirm decline|confirm withdraw|withdraw entire/))return s.activeBids;
 if(id===s.grower){
  if(has(/list lot|add produce|new harvest/))return s.add;
  if(has(/review bid/))return s.incoming;
  if(has(/inventory/)){st.mode='grower';return s.inventory}
  if(has(/deals/))return s.activeDeals;
 }
 if(id===s.inventory||id===s.sellerInventory){
  if(has(/add produce|list new harvest/))return s.add;
  if(has(/update stock/))return s.update;
  if(has(/lot|tomato|mango|view detail/))return s.listing;
 }
 if(id===s.add&&has(/continue|next|media/))return s.media;
 if(id===s.media&&has(/review listing|continue/))return s.publish;
 if(id===s.publish&&has(/publish listing|lot listed live/))return s.sellerInventory;
 if(id===s.listing&&has(/view offers|incoming bids/))return s.incoming;
 if(id===s.update&&has(/save changes/))return s.sellerInventory;
 if(id===s.incoming&&has(/review bid/))return s.reviewBid;
 if(id===s.reviewBid){
  if(has(/accept bid|confirm deal/))return s.offer;
  if(has(/counter quote/))return s.counter;
  if(has(/decline/))return s.confirm;
 }
 if(id===s.counter&&has(/review counter/))return s.counterReview;
 if(id===s.counterReview&&has(/confirm.*send quote/))return s.bidDetail;
 if(id===s.offer&&has(/confirm deal/))return s.deal;
 if(id===s.deal){
  if(has(/unlocked contacts|contact details/))return st.mode==='grower'?s.sellerContact:s.dealContacts;
  if(has(/active deals|view in deals/))return s.activeDeals;
 }
 if(id===s.sellerContact||id===s.dealContacts){if(has(/view all deals|view in deals|back to home/))return s.activeDeals;if(has(/contact|call buyer|call/))return s.unlocked}
 if(id===s.unlocked&&has(/view deal|deal #|back to deals/))return s.activeDeals;
 if(id===s.activeDeals&&has(/deal details|view contact/))return st.mode==='grower'?s.sellerContact:s.dealContacts;
 if((id===s.history||id===s.tradeHistory)&&has(/view details|deal record/))return s.historyDetail;
 if(id===s.cancelled&&has(/back to deals/))return s.activeDeals;
 if(id===s.plans&&has(/review membership|renew membership/))return s.confirmPlan;
 if(id===s.confirmPlan&&has(/continue securely/))return s.processing;
 if(id===s.processing&&has(/check status/))return s.payPending;
 if(id===s.payPending&&has(/check status/))return s.success;
 if(id===s.failed&&has(/try another method|return to membership/))return s.plans;
 if(id===s.success&&has(/continue to contact/))return s.unlocked;
 if(id===s.expired&&has(/renew membership/))return s.plans;
 if(id===s.account){
  if(has(/sign out/))return s.signout;
  if(has(/switch to grower|switch role/)){st.mode='buyer';return s.role}
  if(has(/switch to buyer/)){st.mode='grower';return s.role}
  if(has(/farm & mandi profile|edit/))return s.profile;
  if(has(/kyc|identity|verification/))return s.verifyDetails;
  if(has(/membership/))return s.manage;
  if(has(/notification/))return s.notifications;
  if(has(/deals|history/))return s.activeDeals;
 }
 if(id===s.profile&&has(/save changes/))return s.account;
 if((id===s.prefs||id===s.appPrefs)&&has(/language/))return s.languagePrefs;
 if((id===s.prefs||id===s.appPrefs)&&has(/notification/))return s.noticePrefs;
 if(id===s.help&&has(/contact support/))return s.support;
 if(id===s.signout&&has(/sign out/))return s.welcome;
 if(id===s.notifications||id===s.sellerNotices||id===s.onboardNotices){
  if(has(/view offer|review bid/))return s.bidDetail;
  if(has(/view deal/))return s.activeDeals;
  if(has(/home/))return st.mode==='grower'?s.grower:s.buyer;
 }
 if(/switch trading mode/.test(t)){st.mode=st.mode==='grower'?'buyer':'grower';return st.mode==='grower'?s.grower:s.buyer}
 if(/inventory|stock/.test(t)){st.mode='grower';return s.inventory}
 if(/market|find produce|browse lots|search/.test(t)){st.mode='buyer';return s.market}
 if(/account|profile/.test(t))return s.account;
 if(/notification/.test(t))return s.notifications;
 if(/active deals|\bdeals\b/.test(t))return s.activeDeals;
 if(/\bhome\b/.test(t))return st.mode==='grower'?s.grower:s.buyer;
 if(/membership|subscribe/.test(t))return s.plans;
 if(/place bid|bid now|make.*bid/.test(t))return s.placeBid;
 if(/counter/.test(t))return s.counter;
 if(/payment|pay now/.test(t))return s.processing;
 return null
}
function attach(){
 try{const doc=frame.contentDocument;if(!doc||doc.documentElement.dataset.wired)return;doc.documentElement.dataset.wired='1';doc.addEventListener('error',function(event){const target=event.target;if(target?.tagName!=='IMG'||target.dataset.fallbackTried)return;target.dataset.fallbackTried='1';target.src=target.dataset.fallback||'../assets/vegetables-market.jpg'},true);if(typeof enhance==='function'&&enhance(doc))return;document.body.classList.remove('interactive-view');
  const polish=doc.createElement('style');polish.textContent=`button,[role=button],input,select,textarea{touch-action:manipulation}button,[role=button]{transition:background-color 120ms ease,color 120ms ease,box-shadow 120ms ease}button:active,[role=button]:active{filter:brightness(.92)}button:focus-visible,input:focus-visible,select:focus-visible,textarea:focus-visible,[role=button]:focus-visible{outline:3px solid #24558a;outline-offset:2px}button{min-height:48px}main{animation:agri-enter 260ms cubic-bezier(.2,0,0,1) both}@keyframes agri-enter{from{opacity:0;transform:translateY(6px)}to{opacity:1;transform:translateY(0)}}@media(prefers-reduced-motion:reduce){main{animation:none}button,[role=button]{transition:none}}`;doc.head.append(polish);
  if(st.id===s.welcome||st.id===s.ready){const container=doc.querySelector(st.id===s.welcome?'[data-purpose="mascot-display"] svg':'[data-purpose="mascot-illustration"] svg');if(container){const picture=doc.createElement('img');picture.src='../assets/tavi/'+(st.id===s.welcome?'tavi_the_welcoming_sprout_mascot.png':'tavi_celebrates_verification_success.png');picture.alt='';picture.width=192;picture.height=192;picture.style.cssText='width:min(192px,70%);height:192px;object-fit:contain';container.replaceWith(picture)}}
  if(st.id===s.intro){const section=doc.querySelector('[data-purpose="intro-section"]');if(section){const picture=doc.createElement('img');picture.src='../assets/tavi/tavi_s_onboarding_guide.png';picture.alt='';picture.width=88;picture.height=88;picture.style.cssText='width:88px;height:88px;object-fit:contain;float:right;margin:0 0 4px 12px';section.prepend(picture)}}
  renderTrade(doc);
  if(st.id===s.pref){const updateRole=()=>{doc.querySelectorAll('input[name="trade_role"]').forEach(input=>{const label=input.closest('label'),mark=label?.lastElementChild;if(!label||!mark)return;label.style.border=input.checked?'2px solid #16573c':'1px solid #d6d3d1';label.style.background=input.checked?'#e7f2eb':'white';mark.style.cssText='width:24px;height:24px;border-radius:50%;flex-shrink:0;display:grid;place-items:center;'+(input.checked?'background:#16573c;color:white':'background:white;border:1px solid #a8a29e');mark.innerHTML=input.checked?'✓':''})};doc.addEventListener('change',updateRole);updateRole()}
  if(st.id===s.ready){doc.querySelectorAll('p').forEach(el=>{if(el.textContent.includes('Trading preference ·'))el.textContent='Trading preference · '+(answers[s.pref]?.trade_role==='both'?'Buy and sell':st.mode==='grower'?'Sell produce':'Buy produce')})}
  if(st.id===s.language){const main=doc.querySelector('main')||doc.body;const note=doc.createElement('p');note.textContent='This preview is currently in English. Your language choice is a preference for future translations.';note.style.cssText='margin:12px 20px;color:#526158;font-size:14px';main.prepend(note)}
  if(st.id===s.pan){const heading=Array.from(doc.querySelectorAll('h3')).find(el=>el.textContent.includes('Upload Aadhaar'));if(heading)heading.textContent='Upload Aadhaar document (optional in this demo)';const section=doc.querySelector('[data-purpose="aadhaar-section"]'),upload=doc.querySelector('[data-purpose="aadhaar-upload-container"]');if(section&&upload){const intro=section.querySelector('p');if(intro)intro.textContent='Enter a fictional 12-digit number or upload a sample document. Both are optional in this demo.';const field=doc.createElement('div');field.className='flex flex-col';field.innerHTML='<label for="aadhaar-input" class="text-xs font-bold text-gray-800 mb-1.5">Aadhaar number (optional)</label><input id="aadhaar-input" name="aadhaar" type="text" inputmode="numeric" autocomplete="off" maxlength="12" placeholder="Enter 12-digit demo number" aria-describedby="aadhaar-hint" class="w-full px-4 py-3 bg-white border border-gray-300 rounded-xl text-base text-gray-900 font-medium"><p id="aadhaar-hint" class="text-xs text-gray-600 mt-1">Use fictional details only. No verification is performed.</p>';section.insertBefore(field,upload)}}
  const progress=Array.from(doc.querySelectorAll('span')).find(el=>/^step\s+\d+\s+of\s+8$/i.test(el.textContent.trim()));if(progress){const match=progress.textContent.match(/(\d+)/);let n=Number(match?.[1]);if(n>=7)n--;progress.textContent='Step '+n+' of 7';const bar=doc.querySelector('[role=progressbar]');if(bar){bar.setAttribute('aria-valuemax','7');bar.setAttribute('aria-valuenow',String(n));bar.style.width=(n/7*100)+'%'}else{const section=progress.closest('section')||progress.parentElement?.parentElement;const fill=section?.querySelector('[class*="h-full"]');if(fill)fill.style.width=(n/7*100)+'%'}}

  const saved=answers[st.id]||{};
  if(st.id===s.confirmPlan||st.id===s.success){doc.querySelectorAll('h3,p,span').forEach(function(el){if(el.children.length===0&&/^(Annual|Monthly) membership/i.test(el.textContent.trim()))el.textContent=el.textContent.replace(/^(Annual|Monthly)/i,st.plan||'Monthly')})}
  if(st.id===s.review){const spans=Array.from(doc.querySelectorAll('span'));const replaceAfter=function(label,value){const heading=spans.find(function(el){return el.textContent.trim()===label});if(heading&&heading.nextElementSibling)heading.nextElementSibling.textContent=value};const mobile=answers[s.mobile]?.['mobile-number'];if(mobile)replaceAfter('Mobile number','+91 ••••• •'+mobile.replace(/\D/g,'').slice(-4));const b=answers[s.business]||{};if(b['trading-name']||b['business-address'])replaceAfter('Business details',[b['trading-name']||'Konkan Orchard Trading',b['business-address']||'12 Market Lane, Ratnagiri',b['trading-area']||''].filter(Boolean).join(' · '));const pan=answers[s.pan]?.['pan-input'];const aadhaar=answers[s.pan]?.['aadhaar-input']?.replace(/\D/g,'');if(pan||aadhaar||st.aadhaarName)replaceAfter('Identity documents',(pan?pan.slice(0,5)+'••••'+pan.slice(-1):'PAN document attached')+' · '+(aadhaar?'Aadhaar •••• •••• '+aadhaar.slice(-4):st.aadhaarName?'Aadhaar document attached':'No Aadhaar attached'))}
  doc.querySelectorAll('input:not([type=file]),textarea,select').forEach(function(input,index){const key=input.id||input.name||String(index);if(Object.prototype.hasOwnProperty.call(saved,key)){if(input.type==='radio'||input.type==='checkbox')input.checked=saved[key]===input.value;else input.value=saved[key]}});
  if(st.id===s.pref)doc.querySelector('input[name=trade_role]:checked')?.dispatchEvent(new doc.defaultView.Event('change',{bubbles:true}));
  if(st.id===s.placeBid&&st.showOwnBid){const qty=doc.getElementById('quantity-input'),rate=doc.getElementById('price-input');if(qty&&rate){qty.value=trade.quantity;rate.value=trade.rate;qty.dispatchEvent(new doc.defaultView.Event('input',{bubbles:true}));rate.dispatchEvent(new doc.defaultView.Event('input',{bubbles:true}))}}
  if(st.id===s.withdraw&&st.showOwnBid){const main=doc.querySelector('main');if(main)main.innerHTML='<div style="padding:24px 20px;font-family:system-ui"><h2 style="font-size:22px;font-weight:700">Withdraw bid?</h2><p>Fresh Nashik Tomatoes · '+fmt(trade.quantity)+' kg at ₹'+fmt(trade.rate)+' / kg</p><p>This removes your demo bid from the negotiation.</p><div style="display:grid;gap:10px;margin-top:24px"><button type="button" style="min-height:48px;border:0;border-radius:12px;background:#a52a31;color:white;font-weight:700">Confirm withdrawal</button><button type="button" style="min-height:48px;border:1px solid #005b3f;border-radius:12px;background:white;color:#005b3f;font-weight:700">Keep bid active</button></div></div>'}
  doc.addEventListener('input',function(e){const input=e.target;if(!input.matches('input:not([type=file]),textarea,select'))return;const fields=Array.from(doc.querySelectorAll('input:not([type=file]),textarea,select'));const key=input.id||input.name||String(fields.indexOf(input));answers[st.id]??={};if(input.type!=='radio'&&input.type!=='checkbox')answers[st.id][key]=input.value});
  doc.addEventListener('change',function(e){const input=e.target;if(!input.matches('input,textarea,select'))return;const fields=Array.from(doc.querySelectorAll('input:not([type=file]),textarea,select'));const key=input.id||input.name||String(fields.indexOf(input));answers[st.id]??={};if(input.type!=='file')answers[st.id][key]=(input.type==='radio'||input.type==='checkbox')?(input.checked?input.value:null):input.value;if(st.id===s.pan&&input.type==='file'){const file=input.files?.[0];if(file&&(file.size>10*1024*1024||!(/\.(pdf|jpe?g|png)$/i).test(file.name))){input.value='';const status=doc.getElementById(input.id+'-status');if(status)status.textContent='No file selected';feedback(doc,'Choose a PDF, JPG or PNG file under 10 MB.');return}if(input.id==='aadhaar-upload')st.aadhaarName=file?.name||'';if(input.id==='pan-upload')st.panName=file?.name||''}if(st.id===s.pref&&input.name==='trade_role')st.mode=input.value==='grower'?'grower':'buyer';});
  doc.addEventListener('click',function(e){const c=e.target.closest('button,a,[role="button"],[role="radio"],input[type="radio"],input[type="submit"]');if(!c)return;const label=c.getAttribute('aria-label')||c.title||c.innerText||c.value||'',path=c.closest('[data-path]')?.getAttribute('data-path')||'',target=action(label,path);
   if(/^(go )?back$|^cancel$/i.test(label.trim())){e.preventDefault();e.stopImmediatePropagation();back();return}
   if(st.id===s.otp&&/resend code/i.test(label)){e.preventDefault();feedback(doc,'Demo code: 123456. No message was sent.');return}
   if(st.id===s.business&&/current location/i.test(label)){e.preventDefault();feedback(doc,'For this demo, enter your trading area manually.');return}
   if(st.id===s.otp&&/verify code/i.test(label)){const input=doc.getElementById('verification-code');if(!input||input.value.replace(/\D/g,'')!=='123456'){e.preventDefault();feedback(doc,'Enter the demo code 123456 to continue.');input?.focus();return}}
   if(st.id===s.mobile&&/send code/i.test(label)){const input=doc.getElementById('mobile-number');if(!input||input.value.replace(/\D/g,'').length!==10){e.preventDefault();feedback(doc,'Enter a 10-digit mobile number.');input?.focus();return}}
   if(st.id===s.pan&&/^continue$/i.test(label.trim())){const aadhaar=doc.getElementById('aadhaar-input');if(aadhaar&&aadhaar.value.trim()&&!/^\d{12}$/.test(aadhaar.value.trim())){e.preventDefault();feedback(doc,'Enter a 12-digit demo Aadhaar number, or leave it blank.');aadhaar.focus();return}const input=doc.getElementById('pan-input');if((!input||!(/^[A-Z]{5}[0-9]{4}[A-Z]$/).test(input.value.toUpperCase()))&&!st.panName){e.preventDefault();feedback(doc,'Enter a demo PAN such as ABCDE0000A or choose a PAN file.');input?.focus();return}}
   if(st.id===s.activeBids&&/view status/i.test(label)){st.showOwnBid=true;trade.showOwnBid=true;saveTrade()}
   if(st.id===s.activeBids&&/review.*respond/i.test(label)){st.showOwnBid=false;trade.showOwnBid=false;saveTrade()}
   if(st.id===s.placeBid&&target===s.bidReview){const q=Number(doc.getElementById('quantity-input')?.value),rate=Number(doc.getElementById('price-input')?.value);if(!Number.isFinite(q)||q<=0||q>trade.remaining||!Number.isFinite(rate)||rate<=0){e.preventDefault();e.stopImmediatePropagation();feedback(doc,'Enter a positive rate and a quantity within available stock.');return}trade.quantity=q;trade.rate=rate;trade.accepted=false;trade.stock=trade.remaining;trade.status='draft';saveTrade()}
   if(st.id===s.bidReview&&target===s.activeBids){trade.status='open';saveTrade()}
   if(st.id===s.withdraw&&target===s.activeBids&&st.showOwnBid){trade.status='withdrawn';saveTrade()}
   if(st.id===s.confirm&&target===s.activeBids&&trade.status==='open'){trade.status='withdrawn';saveTrade()}
   if(st.id===s.offer&&target===s.deal){if(!trade.accepted){if(trade.quantity>trade.remaining){e.preventDefault();e.stopImmediatePropagation();feedback(doc,'The available stock has changed. Review the quantity before accepting.');return}trade.stock=trade.remaining;trade.remaining-=trade.quantity;trade.accepted=true;trade.status='accepted';saveTrade()}}
   if(st.id===s.review&&/^edit$/i.test(label.trim())){e.preventDefault();const buttons=Array.from(doc.querySelectorAll('button')).filter(function(b){return b.textContent.trim()==='Edit'});st.returnReview=true;go([s.mobile,s.business,s.pan][buttons.indexOf(c)]||s.pan,st.flow);return}
   if(st.id===s.role&&c.matches('[role="radio"]')){e.preventDefault();st.mode=c.id==='role-grower'?'grower':'buyer';doc.querySelectorAll('[role="radio"]').forEach(function(card){const active=card===c;card.setAttribute('aria-checked',String(active));card.style.borderColor=active?'#18543c':'#9ca3af';card.style.background=active?'#e2ede6':'white'});const button=Array.from(doc.querySelectorAll('button')).find(function(b){return /continue as/i.test(b.textContent)});if(button)button.textContent='Continue as '+(st.mode==='grower'?'Grower':'Buyer');return}
   if(st.id===s.confirmPlan&&c.matches('[data-purpose^="payment-option-"]')){e.preventDefault();doc.querySelectorAll('[data-purpose^="payment-option-"]').forEach(function(button){const active=button===c;button.style.background=active?'#18543c':'#e5ebe6';button.style.color=active?'white':'#17251e';button.setAttribute('aria-pressed',String(active))});return}
   if(st.id===s.business&&/^continue$/i.test(label.trim())){const fields=['trading-name','business-address','pin-code'].map(function(id){return doc.getElementById(id)});const bad=fields.find(function(input){return !input||!input.value.trim()})||(!/^\d{6}$/.test(fields[2].value.trim())?fields[2]:null);if(bad){e.preventDefault();feedback(doc,'Enter your trading name, address and a 6-digit PIN code.');bad.focus();return}}
   if(st.id===s.plans&&c.matches('[data-purpose^="plan-card-"]')){e.preventDefault();doc.querySelectorAll('[data-purpose^="plan-card-"][role="button"]').forEach(function(card){card.setAttribute('aria-pressed',String(card===c));card.style.borderColor=card===c?'#184d3b':'#e4e8e5';card.style.borderWidth=card===c?'2px':'1px'});st.plan=c.dataset.purpose.includes('annual')?'Annual':'Monthly';return}
   if(target){e.preventDefault();e.stopImmediatePropagation();if(st.returnReview&&((st.id===s.business&&target===s.pan)||(st.id===s.pan&&target===s.review))){st.returnReview=false;go(s.review,st.flow)}else go(target,st.id===s.role?(st.mode==='grower'?'grower':'buyer'):st.flow)}
   else if(c.type==='submit'){e.preventDefault();next()}
  },true);
  doc.addEventListener('submit',function(e){e.preventDefault();next()},true)
 }catch(e){}
}
frame.addEventListener('load',function(){attach();frame.style.visibility='visible'});
 $('open').addEventListener('click',function(){$('picker').showModal()});$('done').addEventListener('click',function(){$('picker').close()});
 $('back').addEventListener('click',back);
 $('next').addEventListener('click',next);
 $('search').addEventListener('input',function(e){const q=e.target.value.trim().toLowerCase();document.querySelectorAll('.item').forEach(function(b){b.hidden=!b.textContent.toLowerCase().includes(q)});document.querySelectorAll('.group').forEach(function(d){if(q&&d.querySelector('.item:not([hidden])'))d.open=true})});
 $('fullscreen').addEventListener('click',function(){if(document.fullscreenElement)document.exitFullscreen();else $('app').requestFullscreen()});
document.addEventListener('fullscreenchange',function(){$('fullscreen').textContent=document.fullscreenElement?'⛶ Exit full screen':'⛶ Full screen'});
addEventListener('popstate',function(e){const id=e.state?.id||location.hash.slice(1)||flows[0].steps[0];go(byId.has(id)?id:flows[0].steps[0],e.state?.flow||st.flow,false)});
makePicker();const start=byId.has(location.hash.slice(1))?location.hash.slice(1):flows[0].steps[0];st.id=start;st.flow=journeys.find(function(f){return f.steps.includes(start)})?.id||flows[0].id;
if(location.protocol==='file:')$('gallery').href='../public/index.html';else $('gallery').href='./gallery.html';draw();
