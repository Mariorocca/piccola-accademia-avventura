import assert from 'node:assert/strict';
import {makeGame,familyKeys,ACTIVITIES,GAME_LENGTH,COLORS,cleanPreschool} from '../src/family-profiles.js';
import {MEMORY_THEMES,memoryDeck} from '../src/preschool-memory.js';
import {STORIES} from '../src/preschool-stories.js';
import {storageKeys,PRODUCTION_HOST} from '../src/storage-keys.js';
for(const host of ['',PRODUCTION_HOST]){
 const entries=['ethan','ryan','jason'].map(id=>familyKeys(id,host));
 assert.equal(new Set(entries.flatMap(p=>[p.progress,p.time])).size,6);
 assert.deepEqual(entries[0],storageKeys(host));
}
for(const id of ['ryan','jason'])for(const a of ACTIVITIES.filter(a=>!['memory','stories','drawing'].includes(a.id))){
 let prev;
 for(let i=0;i<100;i++){
  const game=makeGame(id,a.id,i);assert.deepEqual(game,makeGame(id,a.id,i));assert.equal(game.length,GAME_LENGTH);assert.equal(new Set(game.map(q=>q.id)).size,GAME_LENGTH);
  const values=game.map(q=>q.choices[q.ok].value);assert.equal(new Set(values).size,GAME_LENGTH);
  for(const q of game){assert.equal(q.choices.length,3);assert.equal(new Set(q.choices.map(x=>x.value)).size,3);assert.equal(q.choices[q.ok].value,a.id==='patterns'?q.cue.value[1]:q.cue.value);if(a.id==='numbers')assert.ok(q.cue.value>=1&&q.cue.value<=5);if(a.id==='colors')assert.ok(COLORS[q.cue.value]);}
  // Tests use the actual choices as well as target, not only identifiers.
  const signature=JSON.stringify(game.map(({cue,choices,ok})=>({cue,choices,ok})));assert.notEqual(signature,prev);prev=signature;
 }
}
for(const id of ['ryan','jason'])for(const theme of MEMORY_THEMES)for(let r=0;r<100;r++){
 const deck=memoryDeck(id,theme.id,r,6);assert.deepEqual(deck,memoryDeck(id,theme.id,r,6));assert.equal(deck.length,6);assert.equal(new Set(deck).size,3);for(const card of deck)assert.equal(deck.filter(x=>x===card).length,2);
}
for(const id of ['ryan','jason'])for(let r=0;r<STORIES.length;r++){const g=makeGame(id,'stories',r);assert.equal(g.length,5);for(const q of g){assert.ok(q.prompt);assert.equal(new Set(q.choices.map(x=>x.value)).size,3);assert.equal(q.choices[q.ok].value,STORIES[r].questions[g.indexOf(q)].answer)}}
assert.deepEqual(cleanPreschool({version:1,rounds:{colors:3,evil:100},drafts:{colors:{round:3,index:2,misses:1,solved:false}},attempts:[{activity:'colors',round:2,misses:0,date:'2026-12-30'}]}),{version:1,rounds:{colors:3},drafts:{colors:{round:3,index:2,misses:1,ready:false,solved:false,lastWrong:null}},attempts:[{activity:'colors',round:2,misses:0,date:'2026-12-30'}]});
console.log('PASS test/prod key isolation and 1,000 classic games, 1,000 Memory decks and all story questions: deterministic and valid.');
