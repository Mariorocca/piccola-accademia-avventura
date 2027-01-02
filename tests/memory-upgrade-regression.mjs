import assert from 'node:assert/strict';
import {MEMORY_THEMES,memoryDeck,CARD_NAMES,MEMORY_SIZES} from '../src/preschool-memory.js';
import {cleanPreschool} from '../src/family-profiles.js';
const legacyRandom=seed=>{let s=seed>>>0;return ()=>{s=(Math.imul(s,1664525)+1013904223)>>>0;return s/4294967296}};
const hash=s=>[...s].reduce((h,c)=>Math.imul(h^c.charCodeAt(0),16777619),2166136261)>>>0;
function shuffle(a,r){const b=[...a];for(let i=b.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[b[i],b[j]]=[b[j],b[i]];}return b;}
assert.deepEqual(MEMORY_SIZES,[12,18]);
assert.equal(MEMORY_THEMES.find(t=>t.id==='stitch').title,'Fiabe');
assert.ok(MEMORY_THEMES.find(t=>t.id==='stitch').cards.length>=20);
for (const profile of ['ryan','jason']) for (const theme of MEMORY_THEMES) for(let round=0;round<50;round++){
 const r=legacyRandom(hash(profile+'-'+theme.id+'-'+round));
 const oldDeck=shuffle(shuffle(theme.cards.slice(0,5),r).slice(0,3).flatMap(x=>[x,x]),r);
 assert.deepEqual(memoryDeck(profile,theme.id,round,6,123),oldDeck);
 for(const size of MEMORY_SIZES){
  const variant=round+600;
  const deck=memoryDeck(profile,theme.id,round,size,variant);
  assert.equal(deck.length,size);assert.equal(new Set(deck).size,size/2);
  assert.deepEqual(deck,memoryDeck(profile,theme.id,round,size,variant));
  assert.ok(new Set(deck).size===size/2&&deck.every(c=>CARD_NAMES[c]));
  assert.ok([...new Set(deck)].every(c=>deck.filter(d=>d===c).length===2));
  if(theme.id==='rescue')for(const staff of ['officer','firefighter','nurse'])assert.ok(deck.includes(staff));
  assert.notDeepEqual(deck,memoryDeck(profile,theme.id,round,size,variant+1));
  if(theme.id==='stitch')assert.notDeepEqual([...new Set(deck)].sort(),[...new Set(memoryDeck(profile,theme.id,round,size,variant+1))].sort());
  const matched=deck.flatMap((v,i)=>v===deck[0]?[i]:[]);
  const saved={version:1,rounds:{memory:round},attempts:[],drafts:{memory:{round,theme:theme.id,size,variant,matched,misses:2}}};
  assert.deepEqual(cleanPreschool(saved,profile).drafts.memory,saved.drafts.memory);
 }
 const legacy={version:1,rounds:{memory:round},attempts:[],drafts:{memory:{round,theme:theme.id,matched:oldDeck.flatMap((v,i)=>v===oldDeck[0]?[i]:[]),misses:1}}};
 assert.deepEqual(cleanPreschool(legacy,profile).drafts.memory,legacy.drafts.memory);
}
for(const size of [0,7,9,24])assert.throws(()=>memoryDeck('ryan','rescue',1,size));
console.log('PASS 1000 varied expanded decks + 500 exact legacy decks; all pairs, rescue staff, Fiabe rotation and draft validation.');
