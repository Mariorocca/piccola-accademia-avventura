import assert from 'node:assert/strict';
import {TYPING_LESSONS,LAYOUTS,keyboardRows,hintFor,emptyTyping,cloneTyping,lessonUnlocked,freshDraft,acceptedCount,accuracy,lessonDone,applyTypingKey,REQUIRED_ACCURACY} from '../src/typing-course.js';
assert.equal(TYPING_LESSONS.length,12);
assert.equal(REQUIRED_ACCURACY,90);
assert.equal(hintFor('z','ch').finger,'ri');
assert.equal(hintFor('z','it').finger,'lp');
assert.equal(hintFor('y','ch').finger,'lp');
assert.equal(hintFor('y','it').finger,'ri');
assert.equal(hintFor('A','ch').shift,'shift-right');
assert.equal(hintFor('J','ch').shift,'shift-left');
assert.equal(hintFor(' ','ch').secondary,'rt');
assert.equal(hintFor('1','ch').finger,'lp');
assert.equal(hintFor('0','it').finger,'rp');
const introduced=['fj','dksl','agh ','erui','to','qwp','cmvn','xbzy','', 'ABCDEFGHIJKLMNOPQRSTUVWXYZ.,','0123456789',''];
let learned='';
for(const [index,lesson] of TYPING_LESSONS.entries()){
 learned+=introduced[index];
 assert.equal(lesson.lines.length,3);
 for(const k of lesson.lines.join('')){
  assert.ok(learned.includes(k),`Lesson ${index+1} uses the not-yet-introduced ${k}`);
  for(const layout of Object.keys(LAYOUTS))assert.ok(hintFor(k,layout));
 }
}
let state=emptyTyping();assert.equal(lessonUnlocked(state,0),true);assert.equal(lessonUnlocked(state,1),false);
state={...state,drafts:{0:freshDraft()}};
const missed=applyTypingKey(state,0,'x');assert.equal(missed.kind,'wrong');assert.equal(missed.state.drafts[0].pos,0);assert.equal(missed.state.drafts[0].errors,1);
state=missed.state;
assert.equal(applyTypingKey(state,1,'d').kind,'ignored');
for(let i=0;i<30;i++)state=applyTypingKey(state,0,'x').state;
for(const c of TYPING_LESSONS[0].lines.join(''))state=applyTypingKey(state,0,c).state;
assert.equal(lessonDone(TYPING_LESSONS[0],state.drafts[0]),true);
assert.ok(accuracy(TYPING_LESSONS[0],state.drafts[0])<90);assert.equal(lessonUnlocked(state,1),false);
state={...state,drafts:{0:freshDraft()}};
for(const c of TYPING_LESSONS[0].lines[0].slice(0,2))state=applyTypingKey(state,0,c).state;
state=cloneTyping(JSON.parse(JSON.stringify(state)));
assert.equal(state.drafts[0].pos,2);assert.equal(acceptedCount(TYPING_LESSONS[0],state.drafts[0]),2);
for(const c of TYPING_LESSONS[0].lines.join('').slice(2))state=applyTypingKey(state,0,c).state;
assert.equal(state.passed[0],100);
for(let i=1;i<TYPING_LESSONS.length;i++){
 assert.ok(lessonUnlocked(state,i));
 state={...state,drafts:{...state.drafts,[i]:freshDraft()}};
 for(const c of TYPING_LESSONS[i].lines.join(''))state=applyTypingKey(state,i,c).state;
 assert.equal(state.passed[i],100);
}
assert.equal(Object.keys(state.passed).length,12);
assert.equal(lessonUnlocked(state,12),false);
const restored=cloneTyping(JSON.parse(JSON.stringify(state)));
assert.deepEqual(restored,state);
assert.deepEqual(cloneTyping({version:1,passed:{11:100,0:88},drafts:{11:{line:0,pos:0,errors:0}},layout:'bad'}),emptyTyping());
assert.deepEqual(cloneTyping({version:1,passed:{0:90,2:100},drafts:{1:{line:0,pos:900,errors:0}}}).passed,{0:90});
assert.equal(accuracy(TYPING_LESSONS[0],freshDraft()),100);
console.log('PASS: gradual 12-lesson typing curriculum, QWERTZ/QWERTY, all ten fingers, shift, error correction, accuracy gate, saved/reloaded progress and invalid data defense.');
