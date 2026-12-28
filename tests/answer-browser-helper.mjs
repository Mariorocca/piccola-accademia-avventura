import assert from 'node:assert/strict';
import {answerCorrect,correctAnswer,isWritten} from '../src/answer.js';
export async function answerInBrowser(page,q,correct=true){
 if(isWritten(q)){
  assert.equal(await page.locator('.answer').count(),0,'written prompts must not reveal the alternatives');
  const value=correct?correctAnswer(q):(q.inputKind==='number'?'9999':'risposta errata');
  assert.equal(answerCorrect(q,value),correct);
  await page.getByRole('textbox',{name:'Risposta scritta'}).fill(value);
 }else{
  assert.equal(await page.locator('.written-answer').count(),0);
  await page.locator('.answer').nth(correct?q.ok:(q.ok+1)%3).click();
 }
}
