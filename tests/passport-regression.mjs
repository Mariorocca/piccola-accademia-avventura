import assert from 'node:assert/strict';
import {ISLAND_IDS,START_ISLANDS,hasStamp,stampIds,normalizePassport,passportAfterMission} from '../src/passport.js';
const fresh=()=>({completed:{},drafts:{},passportUnlocked:[...START_ISLANDS]});
function finish(data,id,pct){
 const won=pct>=70;
 const result=passportAfterMission(data,id,won);
 const previous=data.completed[id]||{stars:0,best:0};
 return {result,data:{...data,passportUnlocked:result.passportUnlocked,completed:{...data.completed,[id]:{stars:previous.stars+(won?1:0),best:Math.max(previous.best,pct)}}}};
}
let data=fresh();
assert.deepEqual(normalizePassport(data),START_ISLANDS);
assert.equal(stampIds(data).length,0);
let failed=finish(data,'matematica',60);
assert.equal(failed.result.newStamp,false);assert.deepEqual(failed.data.passportUnlocked,START_ISLANDS);
data=finish(failed.data,'matematica',70).data;
assert.equal(stampIds(data).length,1);assert.deepEqual(data.passportUnlocked,ISLAND_IDS.slice(0,3));
for(let i=0;i<12;i++){const repeat=finish(data,'matematica',90);assert.equal(repeat.result.newStamp,false);assert.deepEqual(repeat.data.passportUnlocked,ISLAND_IDS.slice(0,3));data=repeat.data;}
for(const id of ISLAND_IDS.slice(1)){
 assert.ok(normalizePassport(data).includes(id));
 const before=data.passportUnlocked.length;
 const next=finish(data,id,70);assert.equal(next.result.newStamp,true);
 assert.equal(next.data.passportUnlocked.length,Math.min(7,before+1));data=next.data;
}
assert.deepEqual(stampIds(data),ISLAND_IDS);
const legacy={completed:{matematica:{stars:5,best:90}},drafts:{inglese:{questions:[]}}};
assert.deepEqual(normalizePassport(legacy),ISLAND_IDS);assert.equal(stampIds(legacy).length,1);
assert.equal(passportAfterMission({...legacy,passportUnlocked:normalizePassport(legacy)},'matematica',true).unlockedIsland,null);
const saved={completed:{matematica:{stars:5,best:90}},passportUnlocked:ISLAND_IDS.slice(0,3)};
assert.deepEqual(normalizePassport(saved),ISLAND_IDS.slice(0,3));
assert.equal(hasStamp({completed:{italiano:{stars:0,best:60}}},'italiano'),false);
console.log('Passport: clean start, 60% no stamp, 70% first stamp, repeat stars no unlock, every subject unlock, legacy preservation, no remigration.');
