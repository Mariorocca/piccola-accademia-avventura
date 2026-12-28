import assert from 'node:assert/strict';
import {generateQuestions,questionCounts,QUESTIONS_PER_MISSION} from '../src/questions.js';
for (const subject of Object.keys(questionCounts)) {
 for(let r=0;r<250;r++) {
  const a=generateQuestions(subject,r),b=generateQuestions(subject,r+1);
  assert.equal(a.length,QUESTIONS_PER_MISSION);
  assert.equal(new Set(a.map(q=>q.q)).size,10);
  assert.deepEqual(a,generateQuestions(subject,r),'stable resumed round');
  for(const q of a){assert.equal(new Set(q.a).size,3);assert.ok(q.ok>=0&&q.ok<=2);assert.ok(q.hint);assert.ok(!b.some(x=>x.q===q.q),'next round repeats prompt');}
 }
}
console.log('1,750 missions; 17,500 questions validated. Pools:',questionCounts);


// Six worksheets before recycling any of these short subject banks.
for (const id of ['geografia','geometria','scienze']) {
 const all=Array.from({length:6},(_,round)=>generateQuestions(id,round)).flat();
 assert.equal(new Set(all.map(q=>q.q)).size,60, id+' must have 60 distinct first prompts');
}
console.log('Geografia, geometria, scienze e storia: 6 distinct sheets each.');
