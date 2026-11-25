import {strict as assert} from 'node:assert';
import {tradeModel} from './trade-model.mjs';
import {catalog,parent} from './catalog.mjs';
const model=tradeModel();
const s=model.fresh(), start=1700000000000;
assert.equal(Object.keys(catalog).length,40);
for(const step of Object.values(catalog)){
  for(const to of [step.primary?.[1],step.secondary?.[1],...(step.items??[]).map(i=>i[2])].filter(Boolean)){
    assert.ok(to.startsWith('@')||catalog[to],to);
  }
}
for(const next of Object.values(parent))assert.ok(next.startsWith('@')||catalog[next],next);
assert.equal(s.free,true);
assert.equal(model.eligible(s,start),true);
assert.equal('wallet'in s,false);

const b=model.bid(s,'M01',100,48,start);
model.edit(s,b,100,48,start+5);
model.counter(b,'Grower',50,start+50);
assert.throws(()=>model.edit(s,b,50,49,start+51),/no longer/);
assert.throws(()=>model.withdraw(b,start+51),/no longer/);
const d=model.accept(s,b,'Buyer',start+1000);
assert.equal(s.lots[0].stock,400);
assert.equal(d.quantity*d.rate,5000);
assert.equal(model.unlock(s,d,start+1100),false);
assert.equal(model.unlock(s,d,d.confirmedAt),true);
assert.equal(s.free,false);
assert.equal(model.unlock(s,d,d.confirmedAt),true);

const b2=model.bid(s,'M01',100,51,start+4000);
const d2=model.accept(s,b2,'Grower',start+4200);
assert.equal(d2.remaining,300);
assert.equal(model.eligible(s,start+4300),false);
assert.throws(()=>model.unlock(s,d2,d2.confirmedAt),/subscription/);

model.startPayment(s,'Monthly Membership','pending',start+5000);
assert.equal(s.subscription,null,'membership must remain inactive during processing');
assert.equal(model.completePayment(s,start+5800),'pending');
assert.equal(s.subscription,null,'pending payment must not activate membership');
assert.throws(()=>model.startPayment(s,'Annual Membership','success',start+5900),/awaiting confirmation/);
model.checkPayment(s,start+6000);
assert.equal(s.payment.status,'processing');
assert.equal(s.subscription,null,'status check is not success until confirmed');
assert.equal(model.completePayment(s,start+6800),'success');
assert.equal(s.subscription.plan,'Monthly Membership');
assert.equal(s.subscription.billingPeriod,'Monthly');
assert.equal(model.eligible(s,start+6900),true);
assert.equal(model.unlock(s,d2,d2.confirmedAt),true);

const failed=model.fresh();
failed.free=false;
model.startPayment(failed,'Annual Membership','failure',start+7000);
assert.equal(failed.subscription,null);
assert.equal(model.completePayment(failed,start+7800),'failure');
assert.equal(failed.subscription,null,'failed payment must not activate membership');
assert.equal(failed.payment.plan,'Annual Membership','retry context preserves selected plan');
model.startPayment(failed,failed.payment.plan,'success',start+8000);
assert.equal(failed.subscription,null);
assert.equal(model.completePayment(failed,start+8800),'success');
assert.equal(failed.subscription.billingPeriod,'Annual');
assert.equal(model.unlock(failed,{unlocked:false,confirmedAt:start+9000},start+8999),false);

const conflict=model.fresh();
const b3=model.bid(conflict,'M01',100,50,start+9000);
conflict.lots[0].stock=80;
assert.throws(()=>model.accept(conflict,b3,'Grower',start+9100),/Stock has changed/);
assert.equal(conflict.lots[0].stock,80);
assert.equal(model.active(b3,b3.at+model.expiry),false);
assert.throws(()=>model.counter(b3,'Grower',51,b3.at+model.expiry),/no longer/);
assert.throws(()=>model.bid(conflict,'M01',100,0),/valid rate/);
const open=model.bid(conflict,'M01',10,50,start+11000);
model.withdraw(open,start+12000);
assert.equal(open.status,'withdrawn');

console.log('Passed route, trade, one-free-unlock, subscription, payment success/failure/retry/pending, and duplicate-payment assertions.');
