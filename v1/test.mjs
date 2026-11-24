import {strict as assert} from 'node:assert';
import {tradeModel} from './trade-model.mjs';
import {catalog,parent} from './catalog.mjs';
const model=tradeModel();
const s=model.fresh(), start=1700000000000;
assert.equal(Object.keys(catalog).length,38);
for(const step of Object.values(catalog)){
  for(const to of [step.primary?.[1],step.secondary?.[1],...(step.items??[]).map(i=>i[2])].filter(Boolean)){
    assert.ok(to.startsWith('@')||catalog[to],to);
  }
}
for(const next of Object.values(parent))assert.ok(next.startsWith('@')||catalog[next],next);
const b=model.bid(s,'M01',100,48,start);
model.edit(s,b,100,48,start+5);
model.counter(b,'Grower',50,start+50);
assert.throws(()=>model.edit(s,b,50,49,start+51),/no longer/);
assert.throws(()=>model.withdraw(b,start+51),/no longer/);
assert.throws(()=>model.accept(s,b,'Grower',start+51),/no longer/);
const d=model.accept(s,b,'Buyer',start+1000);
assert.equal(s.lots[0].stock,400);
assert.equal(d.quantity*d.rate,5000);
assert.equal(model.unlock(s,d,start+1100),false);
assert.equal(model.unlock(s,d,d.confirmedAt),true);
assert.equal(model.unlock(s,d,d.confirmedAt),true);
assert.equal(s.free,false);
assert.throws(()=>model.accept(s,b,'Buyer',start+1100),/no longer/);
const b2=model.bid(s,'M01',100,51,start+1200);
assert.throws(()=>model.accept(s,b2,'Grower',start+1400),/subscription/);
assert.throws(()=>model.subscribe(s,'Monthly',start+1400),/Add funds/);
model.credit(s,600,start+1400);model.subscribe(s,'Monthly',start+1500);
assert.equal(s.wallet,0);
assert.equal(s.transactions.length,2);
const d2=model.accept(s,b2,'Grower',start+1600);
assert.equal(d2.remaining,300);
assert.equal(model.eligible(s,s.planEnds+1),false);
assert.equal(d.unlocked,true);
const b3=model.bid(s,'M01',100,50,start+1700);
s.lots[0].stock=80;
assert.throws(()=>model.accept(s,b3,'Grower',start+1800),/Stock has changed/);
assert.equal(s.lots[0].stock,80);
assert.equal(model.active(b3,b3.at+model.expiry),false);
assert.throws(()=>model.counter(b3,'Grower',51,b3.at+model.expiry),/no longer/);
assert.throws(()=>model.bid(s,'M01',100,0),/valid rate/);
const open=model.bid(s,'M01',10,50,start+1900);
model.withdraw(open,start+2000);
assert.equal(open.status,'withdrawn');
console.log('Passed route, expiry, role, edit, withdrawal, counter, stock, contacts, wallet and subscription assertions.');
