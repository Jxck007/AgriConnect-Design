export function tradeModel() {
  const hour=3600000, day=24*hour;
  const fresh=()=>({
    role:'Buyer',verified:false,returning:false,language:'English',free:true,wallet:0,plan:null,planEnds:0,
    profile:'Konkan Orchard Trading',lots:[
      {id:'M01',name:'Alphonso mangoes',region:'Ratnagiri',stock:500,ask:55,photo:0,notes:'Whole fruit, packed in ventilated crates.'},
      {id:'T02',name:'Nashik tomatoes',region:'Nashik',stock:800,ask:22,photo:1,notes:'Firm red tomatoes, sorted and crated.'}],
    bids:[{id:'B02',lot:'M01',number:'02',quantity:100,rate:49,status:'open',by:'Buyer',at:Date.now()},
      {id:'B03',lot:'M01',number:'03',quantity:100,rate:47,status:'open',by:'Buyer',at:Date.now()}],
    transactions:[],alerts:[],deals:[],route:'buyer-home', filters:{query:'',category:'All produce',minimum:0}
  });
  const get=(s,id)=>s.bids.find(b=>b.id===id);
  const lot=(s,id)=>s.lots.find(l=>l.id===id);
  const active=(b,now=Date.now())=>!!b&&['open','countered'].includes(b.status)&&now<b.at+12*hour;
  const eligible=(s,now=Date.now())=>(s.free&&!s.deals.some(d=>!d.unlocked))||Boolean(s.plan&&s.planEnds>now);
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
    if(!eligible(s,now))throw Error('A subscription is required for this connection.');
    l.stock-=b.quantity;b.status='accepted';
    const d={id:b.id,lot:l.id,quantity:b.quantity,rate:b.rate,at:now,unlocked:false,confirmedAt:now+2500,remaining:l.stock};
    s.deals.push(d);return d;
  }
  function unlock(s,d,now=Date.now()){
    if(d.unlocked)return true;
    if(now<d.confirmedAt)return false;
    if(s.free)s.free=false;
    d.unlocked=true;return true;
  }
  function credit(s,amount,now=Date.now()){
    if(!Number.isFinite(amount)||amount<=0)throw Error('Enter a valid recharge amount.');
    s.wallet+=amount;s.transactions.unshift({label:'Wallet recharge',amount,at:now});
  }
  function subscribe(s,choice,now=Date.now()){
    const year=choice.startsWith('Annual'), amount=year?6000:600;
    if(s.wallet<amount)throw Error('Add funds to continue with this plan.');
    s.wallet-=amount;s.plan=year?'Annual':'Monthly';s.planEnds=now+(year?365:30)*day;
    s.transactions.unshift({label:s.plan+' subscription',amount:-amount,at:now});
  }
  return {fresh,get,lot,active,eligible,bid,edit,withdraw,counter,accept,unlock,credit,subscribe,expiry:12*hour};
}
