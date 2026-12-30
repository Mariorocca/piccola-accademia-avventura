import assert from 'node:assert/strict';
import {validQuestion,answerCorrect,correctAnswer,isWritten} from '../src/answer.js';
import {writtenCount} from '../src/written-bank.js';
import {generateQuestions,questionCounts,QUESTIONS_PER_MISSION,generateLevelQuestions,levelQuestionCounts,DIFFICULTIES} from '../src/questions.js';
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


// Legacy engine safety check; active grade-2 engine is covered in grade2-regression.mjs.
for (const id of ['geografia','geometria','scienze']) {
 const all=Array.from({length:6},(_,round)=>generateQuestions(id,round)).flat();
 assert.equal(new Set(all.map(q=>q.q)).size,60, id+' must have 60 distinct first prompts');
}
console.log('Legacy engine: 6 distinct sheets in Geografia, Geometria and Scienze.');

for (const [subject,levels] of Object.entries(levelQuestionCounts)) {
 for (const level of DIFFICULTIES) {
  assert.ok(levels[level.id]>=20);
  let prior=[];
  for(let round=0;round<50;round++){
   const sheet=generateLevelQuestions(subject,level.id,round,prior);
   assert.equal(sheet.length,10);assert.equal(new Set(sheet.map(x=>x.q)).size,10);
   assert.deepEqual(sheet,generateLevelQuestions(subject,level.id,round,prior));
   assert.ok(sheet.every(q=>validQuestion(q)&&answerCorrect(q,isWritten(q)?correctAnswer(q):q.ok)));assert.equal(sheet.filter(isWritten).length,writtenCount(subject,level.id));
   assert.ok(sheet.every(q=>!prior.some(p=>p.q===q.q)));
   prior=sheet;
  }
 }
}
console.log('1,050 additional level sheets / 10,500 questions; all 21 subject/level pools checked:',levelQuestionCounts);

await import('./english-regression.mjs');

await import('./grade2-regression.mjs');

await import('./passport-regression.mjs');

await import('./usage-regression.mjs');

await import('./written-regression.mjs');

await import('./storage-regression.mjs');

await import('./reading-regression.mjs');

await import('./family-regression.mjs');
