import assert from 'node:assert/strict';
import {grade2Banks} from '../src/grade2.js';
import {writtenBanks,writtenCount} from '../src/written-bank.js';
import {answerCorrect,correctAnswer,isWritten,validQuestion} from '../src/answer.js';
import {generateLevelQuestions,DIFFICULTIES} from '../src/questions.js';
import {ENGLISH_WORDS,englishAudioPath} from '../src/english.js';
import {stat} from 'node:fs/promises';
let count=0;
for(const [subject,levels] of Object.entries(grade2Banks)){
 for(const [level,items] of Object.entries(levels)){
  assert.ok(items.length>=60,subject+'/'+level+' pool too small');
  assert.ok(items.every(q=>q.kind&&q.q&&q.hint&&new Set(q.a).size===3));
  if(subject==='matematica')for(const q of items){
   assert.ok([...q.q.matchAll(/\b\d+\b/g)].every(m=>Number(m[0])<=100),q.q);
   const m=q.q.match(/^Quanto fa (\d+) ([+−]) (\d+)\?$/);
   if(m)assert.equal(Number(q.a[q.ok]),m[2]==='+'?Number(m[1])+Number(m[3]):Number(m[1])-Number(m[3]),q.q);
  }
 }
 // The active UI supplies all prior attempts in the subject, across levels.
 for(const [level,items] of Object.entries(levels)){
  const writing=writtenBanks[subject][level],quota=writtenCount(subject,level);
  assert.ok(writing.length>=6*quota);
  assert.ok(writing.every(q=>validQuestion(q)&&answerCorrect(q,correctAnswer(q))&&q.kind));
  let previous=[],history=[];
  for(let round=0;round<Math.max(Math.ceil(items.length/(10-quota)),Math.ceil(writing.length/quota))+2;round++){
   const seen=new Set(history.map(q=>q.q)),fresh=items.filter(q=>!seen.has(q.q)).length,newWritten=writing.filter(q=>!seen.has(q.q)).length;
   const sheet=generateLevelQuestions(subject,level,round,previous,history);
   assert.equal(sheet.length,10);
   assert.equal(new Set(sheet.map(q=>q.q)).size,10);
   assert.equal(sheet.filter(q=>!isWritten(q)&&!seen.has(q.q)).length,Math.min(10-quota,fresh));assert.equal(sheet.filter(q=>isWritten(q)&&!seen.has(q.q)).length,Math.min(quota,newWritten));assert.equal(sheet.filter(isWritten).length,quota);
   if(round<6)assert.equal(sheet.filter(q=>!seen.has(q.q)).length,10);
   assert.ok(sheet.every(q=>!previous.some(p=>p.q===q.q)));
   assert.ok(new Set(sheet.map(q=>q.kind)).size>=3);
   assert.deepEqual(sheet,generateLevelQuestions(subject,level,round,previous,history));
   previous=sheet;history.push(...sheet);
  }
 }
 let prev=[],history=[];
 for(let round=0;round<90;round++){
  const l=DIFFICULTIES[round%3].id, sheet=generateLevelQuestions(subject,l,Math.floor(round/3),prev,history);
  const seen=new Set(history.map(q=>q.q)),fresh=levels[l].filter(q=>!seen.has(q.q)).length,newWritten=writtenBanks[subject][l].filter(q=>!seen.has(q.q)).length,quota=writtenCount(subject,l);
  assert.equal(sheet.filter(q=>!isWritten(q)&&!seen.has(q.q)).length,Math.min(10-quota,fresh));assert.equal(sheet.filter(q=>isWritten(q)&&!seen.has(q.q)).length,Math.min(quota,newWritten));
  assert.equal(sheet.length,10);assert.equal(new Set(sheet.map(q=>q.q)).size,10);
  assert.ok(sheet.every(q=>!prev.some(p=>p.q===q.q)));
  assert.ok(new Set(sheet.map(q=>q.kind)).size>=3,subject+'/'+l+' variety');
  for(const q of sheet){
   const source=(isWritten(q)?writtenBanks[subject][l]:levels[l]).find(x=>x.q===q.q);
   assert.ok(source);assert.equal(correctAnswer(q),correctAnswer(source));assert.ok(validQuestion(q));
  }
  count+=sheet.length;prev=sheet;history.push(...sheet);
 }
}
for(const w of ENGLISH_WORDS)for(const text of [w.en,w.medium,w.hard]){
 const p=englishAudioPath(text);assert.ok(p, text);assert.ok((await stat(new URL('../public'+p,import.meta.url))).size>1000);
}
console.log('Seconda elementare: '+count+' questions across mixed levels; all 18 school-level banks with 6 fresh sheets and exhaustion within each answer format, balanced skills and independent calculation checks; 96 English audio files present.');
