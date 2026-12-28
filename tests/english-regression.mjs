import assert from 'node:assert/strict';
import {ENGLISH_WORDS,generateEnglishQuestions,englishLesson} from '../src/english.js';
import {readFile} from 'node:fs/promises';
assert.equal(ENGLISH_WORDS.length,32);
for(const w of ENGLISH_WORDS){
 assert.ok(w.en&&w.it&&w.medium&&w.mediumIt&&w.hard&&w.hardIt);
 if(w.visual.kind==='photo'){assert.ok((await readFile(new URL('../public'+w.visual.src,import.meta.url))).length>1000)}
}
for(const level of ['facile','medio','difficile']){
 let previous=[];
 for(let i=0;i<60;i++){
   const questions=generateEnglishQuestions(level,i,previous),lesson=englishLesson(questions);
   assert.equal(questions.length,10);assert.equal(lesson.length,5);
   assert.equal(new Set(questions.map(q=>q.q)).size,10);
   assert.ok(questions.every(q=>q.visual&&q.extraHints.length===3&&q.a.length===3&&new Set(q.a).size===3&&q.a[q.ok]===q.correct));
   for(const q of questions){
    const w=lesson.find(x=>x.id===q.wordId);
    const expected=level==='medio'?[w.medium,w.mediumIt]:level==='difficile'?[w.hard,w.hardIt]:[w.en,w.it];
    assert.equal(q.correct,expected[q.answerLanguage==='en'?0:1]);
   }
   assert.ok(questions.every(q=>!previous.some(p=>p.wordId===q.wordId)));
   previous=questions;
 }
}
console.log('180 English sheets: 1,800 questions, 5 lesson words each, visual supports, no adjacent repeat.');
