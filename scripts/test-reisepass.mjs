import assert from 'node:assert/strict';
import '../uebernachten/reisepass/bonus.js';
const stay = (id,count,direct=true,spend=false) => ({id,count,direct,spend});
const calc = (...items) => globalThis.calculatePass(items,['a','b','c','d']);
const base = [stay('a',3),stay('a',1),stay('b',2)];
assert.equal(calc().balance,0);
assert.equal(calc(...base).balance,20);
assert.equal(calc(...base).nights,6);
assert.equal(calc(...base).visited.size,2);
assert.equal(calc(stay('a',12)).balance,40);
const tour = ['a','b','c','d'].map(id=>stay(id,2,false));
assert.equal(calc(...tour,...tour).balance,10);
assert.equal(calc(...tour).nights,0);
assert.equal(calc(...tour,stay('a',2,true,true)).balance,0);
assert.equal(calc(...base,...tour,stay('b',4,true,true)).balance,30);
assert.equal(calc(...base,stay('c',2,true,true)).balance,0);
for (const item of [stay('e',2),stay('a',0),stay('a',1.5),stay('a',31),stay('a',2,false,true),stay('b',1,true,true)]) {
  assert.throws(()=>calc(...base,item));
}
assert.throws(()=>calc(stay('a',5,true,true)));
assert.throws(()=>calc(...base,stay('b',2,true,true),stay('c',2,true,true)));
console.log('Reisepass tests passed');
