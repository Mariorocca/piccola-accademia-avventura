import assert from 'node:assert/strict';
import {newBudget,normalizeBudget,tickBudget,extendBudget,timeLabel,DAILY_MS,dayKey} from '../src/usage-time.js';
const start=Date.parse('2026-12-28T08:00:00Z');
let s=newBudget(start);
assert.equal(timeLabel(s.remaining),'20:00');
s=tickBudget(s,start,'a',true);
s=tickBudget(s,start+1000,'a',true);
assert.equal(s.remaining,DAILY_MS-1000);
const other=tickBudget(s,start+1300,'b',true);assert.deepEqual(other,s); // second visible tab doesn't double count
s=tickBudget(s,start+1500,'a',false);assert.equal(s.owner,null);assert.equal(s.remaining,DAILY_MS-1500);
s=tickBudget(s,start+600000,'a',false);assert.equal(s.remaining,DAILY_MS-1500); // background time not charged
s=tickBudget(s,start+600000,'b',true);
s=tickBudget(s,start+601000,'b',true);assert.equal(s.remaining,DAILY_MS-2500);
s=tickBudget(s,start+602000,'b',false);
s=normalizeBudget(s,start+602100);assert.equal(s.remaining,DAILY_MS-3500); // reopen same day
s={...s,remaining:1000};s=tickBudget(s,start+603000,'b',true);s=tickBudget(s,start+604000,'b',true);assert.equal(s.remaining,0);
for(const n of [5,10,15]){const extended=extendBudget(s,start+604000,'b',true,n);assert.equal(extended.remaining,n*60000);}
assert.throws(()=>extendBudget(s,start+604000,'b',true,20));
assert.equal(normalizeBudget(s,start+605000).remaining,0);
assert.equal(normalizeBudget(s,start+86400000).remaining,DAILY_MS);
assert.equal(normalizeBudget(undefined,start).remaining,0);
assert.equal(dayKey(Date.parse('2026-12-28T23:00:01Z')),'2026-12-29');
console.log('Usage timer: 20min, foreground only, two tabs, reload, expiry, 5/10/15 extensions, Ticino day rollover and invalid state fail closed.');
