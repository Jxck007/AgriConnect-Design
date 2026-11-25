export function tradeModel() {
  const hour=3600000;
  const fresh=()=>({
    role:'Buyer',verified:false,returning:false,language:'English',free:true,subscription:null,
    profile:'Konkan Orchard Trading',lots:[
      {id:'M01',name:'Alphonso mangoes',region:'Ratnagiri',stock:500,ask:55,photo:0,notes:'Whole fruit, packed in ventilated crates.'},
      {id:'T02',name:'Nashik tomatoes',region:'Nashik',stock:800,ask:22,photo:1,notes:'Firm red tomatoes, sorted and crated.'}],
    bids:[{id:'B02',lot:'M01',number:'02',quantity:100,rate:49,status:'open',by:'Buyer',at:Date.now()},
      {id:'B03',lot:'M01',number:'03',quantity:100,rate:47,status:'open',by:'Buyer',at:Date.now()}],
    alerts:[],deals:[],route:'buyer-home', filters:{query:'',category:'All produce',minimum:0}
  });
  const get=(s,id)=>s.bids.find(b=>b.id===id);
  const lot=(s,id)=>s.lots.find(l=>l.id===id);
  const active=(b,now=Date.now())=>!!b&&['open','countered'].includes(b.status)&&now<b.at+12*hour;
  const eligible=(s,now=Date.now())=>s.free||(s.subscription?.status==='active'&&(!s.subscription.expiresAt||s.subscription.expiresAt>now));
  function bid(s,lotId,quantity,rate,now=Date.now()){
    const l=lot(s,lotId);
    if(!l||!Number.isInteger(quantity)||quantity<1||quantity>l.stock||!Number.isFinite(rate)||rate<=0)throw Error('Enter a valid rate and a quantity within available stock.');
    const b={id:'B'+crypto.randomUUID(),lot:lotId,number:'01',quantity,rate,status:'open',by:'Buyer',at:now,history:[{by:'Buyer',rate,at:now}]};
    s.bids.push(b);return b;
  }
  function edit(s,b,quantity,rate,now=Date.now()){
    if(!active(b,now)||b.status!=='open')throw Error('This bid can no longer be edited.');
    if(!Number.isInteger(quantity)||quantity<1||quantity>lot(s,b.lot).stock||!Number.isFinite(rate)||rate<=0)throw Error('Check the rate and available stock.');
    b.quantity=quantity;b.rate=rate;b.history?.push({by:'Buyer',rate,at:now});
  }
  function withdraw(b,now=Date.now()){
    if(!active(b,now)||b.status!=='open')throw Error('This bid can no longer be withdrawn.');
    b.status='withdrawn';
  }
  function counter(b,role,rate,now=Date.now()){
    if(!active(b,now)||b.by===role)throw Error('This quote is no longer actionable.');
    if(!Number.isFinite(rate)||rate<=0)throw Error('Enter a valid counter rate.');
    b.status='countered';b.by=role;b.rate=rate;(b.history??=[]).push({by:role,rate,at:now});
  }
  function accept(s,b,role,now=Date.now()){
    if(!active(b,now)||b.by===role)throw Error('This bid is no longer actionable.');
    const l=lot(s,b.lot);
    if(b.quantity>l.stock)throw Error('Stock has changed. The requested quantity is no longer available.');
    l.stock-=b.quantity;b.status='accepted';
    const d={id:b.id,lot:l.id,quantity:b.quantity,rate:b.rate,at:now,unlocked:false,confirmedAt:now+2500,remaining:l.stock};
    s.deals.push(d);return d;
  }
  function unlock(s,d,now=Date.now()){
    if(d.unlocked)return true;
    if(now<d.confirmedAt)return false;
    if(!eligible(s,now))throw Error('A subscription is required to unlock another contact.');
    if(s.free)s.free=false;
    d.unlocked=true;return true;
  }
  function subscribe(s,choice,now=Date.now()){
    if(!['Monthly Membership','Annual Membership'].includes(choice))throw Error('Choose a membership plan.');
    s.subscription={status:'active',plan:choice,billingPeriod:choice.startsWith('Monthly')?'Monthly':'Annual',activatedAt:now,expiresAt:null};
  }
  function startPayment(s,plan,outcome='success',now=Date.now()){
    if(!['Monthly Membership','Annual Membership'].includes(plan))throw Error('Choose a membership plan.');
    if(!['success','failure','pending'].includes(outcome))throw Error('Invalid simulated payment outcome.');
    if(['processing','pending'].includes(s.payment?.status))throw Error('A payment is already awaiting confirmation.');
    s.payment={status:'processing',plan,outcome,startedAt:now,due:now+800};
  }
  function completePayment(s,now=Date.now()){
    if(s.payment?.status!=='processing')throw Error('There is no payment awaiting confirmation.');
    if(s.payment.outcome==='success'){
      subscribe(s,s.payment.plan,now);s.payment.status='success';
    }else if(s.payment.outcome==='failure'){
      s.payment.status='failure';s.payment.reason='The provider returned an unsuccessful payment status.';
    }else s.payment.status='pending';
    return s.payment.status;
  }
  function checkPayment(s,now=Date.now()){
    if(s.payment?.status!=='pending')throw Error('There is no pending payment to check.');
    s.payment.status='processing';s.payment.outcome='success';s.payment.due=now+800;
  }
  return {fresh,get,lot,active,eligible,bid,edit,withdraw,counter,accept,unlock,subscribe,startPayment,completePayment,checkPayment,expiry:12*hour};
}
