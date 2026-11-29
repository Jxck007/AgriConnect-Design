const screens=JSON.parse(document.getElementById('screen-data').textContent).screens;
const byId=new Map(screens.map(function(x){return[x.id,x]}));
const pick=function(re){const x=screens.find(function(s){return re.test(s.title)});if(!x)throw Error('Missing screen '+re);return x.id};
const s={welcome:pick(/^01 - Welcome/),signin:pick(/^02 - Sign In/),language:pick(/^03 - Language/),role:pick(/^04 - Switch Role/),pref:pick(/^04 - Trading Preference/),intro:pick(/^05 - Trading Introduction/),mobile:pick(/^06 - Verify Mobile/),otp:pick(/^07 - Verify Code/),business:pick(/^10 - Business and Location/),pan:pick(/^11 - PAN & Aadhaar/),bank:pick(/^12 - Bank Details/),review:pick(/^13 - Review & Submit/),pending:pick(/^14 - Verification Pending/),ready:pick(/^15 - Account Ready/),buyer:pick(/^Buyer Home/),grower:pick(/^Grower Home/),market:pick(/^Find Produce/),filter:pick(/^Search, Filters/),listing:pick(/^Listing Detail/),lot:pick(/^Lot Details/),placeBid:pick(/^Place Bid$/),bidReview:pick(/^Bid Review$/),activeBids:pick(/^Active Bids$/),competing:pick(/^Competing Bids$/),bidDetail:pick(/^Bid Details/),editBid:pick(/^Edit Bid$/),inventory:pick(/^Inventory Management/),sellerInventory:pick(/^Seller Inventory/),add:pick(/^Add Produce/),media:pick(/^Listing Media/),publish:pick(/^Listing Review/),update:pick(/^Update Listing/),incoming:pick(/^Incoming Bids/),reviewBid:pick(/^Review Bid/),counter:pick(/^Send Counter Quote/),counterReview:pick(/^Counter Quote Review/),offer:pick(/^Offer Acceptance/),deal:pick(/^Deal Accepted -/),dealContacts:pick(/^Deal Accepted & Contacts/),unlocked:pick(/^Unlocked Contacts/),activeDeals:pick(/^Active Deals/),history:pick(/^Deals & Trade History/),tradeHistory:pick(/^Trade History/),historyDetail:pick(/^Deal History Detail/),confirm:pick(/^Confirm Decline/),cancelled:pick(/^Deal Cancelled/),plans:pick(/^01 - Membership Plans/),confirmPlan:pick(/^02 - Confirm Membership/),processing:pick(/^03 - Payment Processing/),failed:pick(/^04 - Payment Failed/),payPending:pick(/^05 - Payment Pending/),success:pick(/^06 - Payment Successful/),manage:pick(/^07 - Membership Management/),expired:pick(/^08 - Membership Expired/),account:pick(/^Seller Account & Profile/),profile:pick(/^05 - Profile/),prefs:pick(/^02 - Preferences/),appPrefs:pick(/^08 - App Preferences/),notifications:pick(/^Notifications$/),noticePrefs:pick(/^09 - Notification Preferences/),privacy:pick(/^11 - Privacy & Security/),legal:pick(/^12 - Legal Information/),about:pick(/^14 - About/),help:pick(/^15 - Help & Support/),support:pick(/^13 - Contact Support/),signout:pick(/^16 - Sign Out Confirmation/),verifyDetails:pick(/^06 - Verification Details/),unavailable:pick(/^08 - Verification Unavailable/),rejected:pick(/^17 - Verification Rejected/),correction:pick(/^16 - Identity Correction/),invalid:pick(/^09 - Invalid Code Recovery/),languagePrefs:pick(/^10 - Language/),sellerDeals:pick(/^Seller Deals & Payments/),sellerNotices:pick(/^Seller Notifications/),onboardNotices:pick(/^07 - Notifications/)};
const flows=[
{id:'onboarding',name:'Onboarding',steps:[s.welcome,s.signin,s.language,s.role,s.pref,s.intro,s.mobile,s.otp,s.business,s.pan,s.bank,s.review,s.pending,s.ready,s.buyer]},
{id:'buyer',name:'Buyer · Find & bid',steps:[s.buyer,s.market,s.filter,s.listing,s.lot,s.placeBid,s.bidReview,s.activeBids,s.competing,s.bidDetail,s.editBid,s.confirm,s.activeDeals,s.history]},
{id:'grower',name:'Grower · List & respond',steps:[s.grower,s.inventory,s.sellerInventory,s.add,s.media,s.publish,s.update,s.incoming,s.reviewBid,s.counter,s.counterReview,s.offer,s.deal,s.sellerDeals]},
{id:'deal',name:'Deal · Agree & connect',steps:[s.reviewBid,s.counter,s.counterReview,s.offer,s.deal,s.dealContacts,s.unlocked,s.activeDeals,s.tradeHistory,s.historyDetail,s.cancelled]},
{id:'membership',name:'Membership · Payment states',steps:[s.plans,s.confirmPlan,s.processing,s.success,s.manage,s.failed,s.payPending,s.expired]},
{id:'account',name:'Account & settings',steps:[s.account,s.profile,s.prefs,s.languagePrefs,s.appPrefs,s.noticePrefs,s.privacy,s.legal,s.about,s.help,s.support,s.signout]},
{id:'recovery',name:'Verification & recovery',steps:[s.mobile,s.otp,s.invalid,s.verifyDetails,s.unavailable,s.rejected,s.correction,s.review,s.pending]},
{id:'notifications',name:'Notifications',steps:[s.notifications,s.onboardNotices,s.sellerNotices,s.activeBids,s.incoming,s.activeDeals]}
].map(function(f){return Object.assign({},f,{steps:Array.from(new Set(f.steps))})});
const all={id:'all',name:'All screens',steps:screens.map(function(x){return x.id})},journeys=flows.concat(all),$=function(id){return document.getElementById(id)},frame=$('screen');
const st={flow:'onboarding',id:flows[0].steps[0],mode:'buyer',free:false,paid:false};
function flow(){return journeys.find(function(x){return x.id===st.flow})||flows[0]}
function screen(){return byId.get(st.id)||screens[0]}
function makePicker(){
 const root=$('lists');
 journeys.forEach(function(f){
  const d=document.createElement('details');d.className='group';d.dataset.flow=f.id;
  const summary=document.createElement('summary');summary.textContent=f.name;
  const items=document.createElement('div');items.className='items';
  f.steps.forEach(function(id){const x=byId.get(id);if(!x)return;const b=document.createElement('button');b.type='button';b.className='item';b.textContent=x.title.replace(/ - AgriConnect$/,'');b.dataset.screen=id;b.dataset.flow=f.id;b.addEventListener('click',function(){go(id,f.id);$('picker').close()});items.append(b)});
  d.append(summary,items);root.append(d)
 })
}
function draw(){
 const f=flow(),x=screen();let i=f.steps.indexOf(st.id);if(i<0)i=0;
 $('journey').textContent=f.name;$('title').textContent=x.title.replace(/ - AgriConnect$/,'');
 $('count').textContent=(i+1)+' / '+f.steps.length;$('bar').style.width=((i+1)/f.steps.length*100)+'%';
 $('back').disabled=i===0;$('next').textContent=i===f.steps.length-1?'Restart ↻':'Continue →';
 if(frame.dataset.id!==x.id){frame.dataset.id=x.id;frame.title=x.title;frame.srcdoc=x.html}
 document.querySelectorAll('.item').forEach(function(b){if(b.dataset.screen===st.id)b.setAttribute('aria-current','step');else b.removeAttribute('aria-current')});
 document.querySelectorAll('.group').forEach(function(d){d.open=d.dataset.flow===st.flow})
}
function go(id,flowId,push){
 if(!byId.has(id))return;
 st.flow=journeys.some(function(f){return f.id===flowId})?flowId:st.flow;st.id=id;
 if(st.flow==='grower')st.mode='grower';if(st.flow==='buyer')st.mode='buyer';if(id===s.success)st.paid=true;
 if(!flow().steps.includes(id))st.flow=id===s.buyer?'buyer':id===s.grower?'grower':'all';
 if(push!==false){try{history.pushState({id:st.id,flow:st.flow},'','#'+st.id)}catch(e){}}
 draw()
}
function next(){const f=flow(),i=f.steps.indexOf(st.id);if(i<0||i>=f.steps.length-1){go(f.steps[0],f.id);return}go(f.steps[i+1],f.id)}
function action(label,path){
 const t=(path+' '+label).toLowerCase().replace(/\s+/g,' ').trim(),id=st.id,roleChoice=id===s.role||id===s.ready;
 if(/get started|sign in|log in|create account/.test(t))return s.signin;
 if(/choose language|select language/.test(t))return s.language;
 if(id===s.plans&&/choose|select|monthly|annual|continue/.test(t))return s.confirmPlan;
 if(id===s.confirmPlan&&/confirm|continue|pay/.test(t))return s.processing;
 if(id===s.failed&&/retry|try again/.test(t))return s.processing;
 if(/grower|seller/.test(t)&&roleChoice){st.mode='grower';return s.grower}
 if(/buyer/.test(t)&&roleChoice){st.mode='buyer';return s.buyer}
 if(/\bhome\b/.test(t))return st.mode==='grower'?s.grower:s.buyer;
 if(/inventory|stock/.test(t))return s.inventory;
 if(/market|find produce|browse lots|search/.test(t))return s.market;
 if(/account|profile/.test(t))return s.account;
 if(/notification/.test(t))return s.notifications;
 if(/active deals|\bdeals\b/.test(t))return s.activeDeals;
 if(/membership|subscribe|unlock.*contact/.test(t)){if(/unlock.*contact/.test(t)&&!st.free){st.free=true;return s.unlocked}return s.plans}
 if(/place bid|bid now|make.*bid/.test(t))return s.placeBid;
 if(/counter/.test(t))return s.counter;
 if(/accept/.test(t))return id===s.counterReview?s.offer:s.deal;
 if(/withdraw|decline|cancel/.test(t))return s.confirm;
 if(/unlock|contact/.test(t))return st.paid?s.unlocked:s.dealContacts;
 if(/payment|pay now/.test(t))return s.processing;
 return null
}
function attach(){
 try{const doc=frame.contentDocument;if(!doc||doc.documentElement.dataset.wired)return;doc.documentElement.dataset.wired='1';
  doc.addEventListener('click',function(e){const c=e.target.closest('button,a,[role="button"],input[type="submit"]');if(!c)return;const label=c.getAttribute('aria-label')||c.title||c.innerText||c.value||'',path=c.closest('[data-path]')?.getAttribute('data-path')||'',target=action(label,path);
   if(target){e.preventDefault();go(target,st.id===s.role?(st.mode==='grower'?'grower':'buyer'):st.flow)}
   else if(/continue|next|submit|verify|save|review/i.test(label)){e.preventDefault();next()}
  },true);
  doc.addEventListener('submit',function(e){e.preventDefault();next()},true)
 }catch(e){}
}
frame.addEventListener('load',attach);
 $('open').addEventListener('click',function(){$('picker').showModal()});$('done').addEventListener('click',function(){$('picker').close()});
 $('back').addEventListener('click',function(){const f=flow(),i=f.steps.indexOf(st.id);if(i>0)go(f.steps[i-1],f.id)});
 $('next').addEventListener('click',next);
 $('search').addEventListener('input',function(e){const q=e.target.value.trim().toLowerCase();document.querySelectorAll('.item').forEach(function(b){b.hidden=!b.textContent.toLowerCase().includes(q)});document.querySelectorAll('.group').forEach(function(d){if(q&&d.querySelector('.item:not([hidden])'))d.open=true})});
 $('fullscreen').addEventListener('click',function(){if(document.fullscreenElement)document.exitFullscreen();else $('app').requestFullscreen()});
document.addEventListener('fullscreenchange',function(){$('fullscreen').textContent=document.fullscreenElement?'⛶ Exit full screen':'⛶ Full screen'});
addEventListener('popstate',function(e){const id=e.state?.id||location.hash.slice(1)||flows[0].steps[0];go(byId.has(id)?id:flows[0].steps[0],e.state?.flow||st.flow,false)});
makePicker();const start=byId.has(location.hash.slice(1))?location.hash.slice(1):flows[0].steps[0];st.id=start;st.flow=journeys.find(function(f){return f.steps.includes(start)})?.id||flows[0].id;
if(location.protocol==='file:')$('gallery').href='../public/index.html';else $('gallery').href='./gallery.html';draw();
