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

// Natural Italian articles in non-language subjects are accepted, but not
// impossible articles (nor misspellings in Italian orthography).
for(const level of ['facile','medio','difficile']){
 const places=writtenBanks.geografia[level];
 const school=places.find(q=>q.correctText==='scuola');
 assert.ok(school);
 assert.equal(answerCorrect(school,'la scuola'),true);
 assert.equal(answerCorrect(school,'il scuola'),false);
 assert.equal(answerCorrect(school,"l'scuola"),false);
 for(const season of ['primavera','estate','autunno','inverno']){
  const q=writtenBanks.scienze[level].find(q=>q.correctText===season);
  assert.ok(q);
  assert.equal(answerCorrect(q,season==='primavera'?'la primavera':"l'"+season),true);
  assert.equal(answerCorrect(q,season==='primavera'?"l'primavera":'la '+season),false);
 }
}
console.log('Natural and invalid articles checked in geography and science at all levels.');
