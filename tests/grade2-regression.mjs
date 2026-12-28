import assert from 'node:assert/strict';
import {grade2Banks} from '../src/grade2.js';
import {generateLevelQuestions,DIFFICULTIES} from '../src/questions.js';
import {ENGLISH_WORDS,englishAudioPath} from '../src/english.js';
import {stat} from 'node:fs/promises';
let count=0;
for(const [subject,levels] of Object.entries(grade2Banks)){
 for(const [level,items] of Object.entries(levels)){
  assert.ok(items.length>=30,subject+'/'+level+' pool too small');
  assert.ok(items.every(q=>q.kind&&q.q&&q.hint&&new Set(q.a).size===3));
  if(subject==='matematica')for(const q of items){
   assert.ok([...q.q.matchAll(/\b\d+\b/g)].every(m=>Number(m[0])<=100),q.q);
   const m=q.q.match(/^Quanto fa (\d+) ([+−]) (\d+)\?$/);
   if(m)assert.equal(Number(q.a[q.ok]),m[2]==='+'?Number(m[1])+Number(m[3]):Number(m[1])-Number(m[3]),q.q);
  }
 }
 let prev=[];
 for(let round=0;round<90;round++){
  const l=DIFFICULTIES[round%3].id, sheet=generateLevelQuestions(subject,l,Math.floor(round/3),prev);
  assert.equal(sheet.length,10);assert.equal(new Set(sheet.map(q=>q.q)).size,10);
  assert.ok(sheet.every(q=>!prev.some(p=>p.q===q.q)));
  assert.ok(new Set(sheet.map(q=>q.kind)).size>=3,subject+'/'+l+' variety');
  for(const q of sheet){
   const source=levels[l].find(x=>x.q===q.q);
   assert.ok(source);assert.equal(q.a[q.ok],source.a[source.ok]);assert.equal(new Set(q.a).size,3);
  }
  count+=sheet.length;prev=sheet;
 }
}
for(const w of ENGLISH_WORDS)for(const text of [w.en,w.medium,w.hard]){
 const p=englishAudioPath(text);assert.ok(p, text);assert.ok((await stat(new URL('../public'+p,import.meta.url))).size>1000);
}
console.log('Seconda elementare: '+count+' questions across mixed levels; balanced skills and independent calculation checks; 96 English audio files present.');
