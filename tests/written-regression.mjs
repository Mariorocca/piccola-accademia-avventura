import assert from 'node:assert/strict';
import {isWritten,answerCorrect,answerPresent,correctAnswer,normalizeWritten,countAnswers,validQuestion} from '../src/answer.js';
import {writtenBanks,writtenCount} from '../src/written-bank.js';
const example={responseMode:'written',q:'Scrivi il giorno',correctText:'martedì',hint:'Leggi bene',inputKind:'text'};
assert.ok(validQuestion(example));assert.equal(answerCorrect(example,' MARTEDÌ '),true);assert.equal(answerCorrect(example,'martedi'),false);
assert.equal(answerCorrect({...example,ignoreAccent:true},'martedi'),true);
assert.equal(answerCorrect({...example,correctText:"l’acqua"},"L'ACQUA"),true);
assert.equal(answerCorrect({...example,correctText:'?'},'!'),false);
assert.equal(answerCorrect({...example,inputKind:'number',correctText:'3'},'003'),true);
assert.equal(answerCorrect({...example,inputKind:'number',correctText:'3'},'3 cm'),false);
assert.equal(answerCorrect({...example,correctText:'scuola',acceptedAnswers:['la scuola']},'La scuola'),true);
assert.equal(answerPresent(example,'   '),false);
assert.equal(answerPresent(example,0),false);
const old={q:'Una domanda',a:['a','b','c'],ok:1,hint:'Aiuto'};
assert.ok(validQuestion(old));assert.equal(answerCorrect(old,1),true);assert.equal(answerCorrect(old,'1'),false);assert.equal(countAnswers({questions:[old,example],answers:{0:1,1:' MARTEDÌ '}}),2);
let total=0;
for(const [s,levels] of Object.entries(writtenBanks)){
 for(const [level,items] of Object.entries(levels)){
  assert.ok(items.length>=writtenCount(s,level)*6);
  for(const q of items){assert.ok(isWritten(q)&&validQuestion(q));assert.ok(answerCorrect(q,correctAnswer(q)));assert.ok(!answerCorrect(q,''));if(q.inputKind==='number')assert.ok(/^\d+$/.test(q.correctText));total++;}
 }
}
console.log(total+' original written prompts; numeric, case, accent, punctuation, alternatives, old selection and mixed answer persistence verified.');
