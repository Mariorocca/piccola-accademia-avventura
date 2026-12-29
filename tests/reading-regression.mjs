import assert from 'node:assert/strict';
import {stat} from 'node:fs/promises';
import {STORIES,generateReadingMission,readingStory} from '../src/reading.js';
import {validQuestion,answerCorrect,isWritten,correctAnswer} from '../src/answer.js';
assert.equal(STORIES.length,12);
assert.equal(new Set(STORIES.map(x=>x.id)).size,12);
for(const theme of ['Calcio','Automobili','Scoperte'])assert.equal(STORIES.filter(s=>s.theme===theme).length,4);
for(const s of STORIES){
 assert.equal(s.paragraphs.length,2);assert.ok(s.paragraphs.join(' ').split(/\s+/).length<120);
 assert.ok(s.source.startsWith('https://'));assert.ok((await stat(new URL('../public'+s.illustration,import.meta.url))).size>1000);
 for(const q of [...s.facts,...s.writes,...s.reasons]){assert.ok(validQuestion(q));assert.ok(answerCorrect(q,isWritten(q)?correctAnswer(q):q.ok));if(!isWritten(q))assert.equal(new Set(q.a).size,3);}
}
for(const level of ['facile','medio','difficile']){
 let history=[],prev=[],seen=new Set();
 for(let n=0;n<36;n++){
  const d=generateReadingMission(level,history);
  assert.equal(d.questions.length,10);assert.equal(d.readingStories.length,2);
  assert.ok(d.readingStories.every(s=>!prev.includes(s.id)));assert.equal(d.questions.filter(isWritten).length,level==='facile'?2:4);
  for(const story of d.readingStories){assert.equal(d.questions.filter(q=>q.storyId===story.id).length,5);if(n<6)assert.ok(!seen.has(story.id));seen.add(story.id);}
  assert.ok(d.questions.every(q=>readingStory(d,q)&&validQuestion(q)&&answerCorrect(q,isWritten(q)?correctAnswer(q):q.ok)));
  if(n===5)assert.equal(seen.size,12);
  history.push(d);prev=d.readingStories.map(s=>s.id);
 }
}
console.log('Reading: 12 sourced illustrated stories; 108 ten-question missions; all 12 read before cycling, no adjacent story repeat, valid mixed answers.');
