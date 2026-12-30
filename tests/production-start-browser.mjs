import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {readFile} from 'node:fs/promises';
import {resolve,extname} from 'node:path';
import {storageKeys,PRODUCTION_HOST,LEGACY_PROGRESS_KEY,LEGACY_TIME_KEY} from '../src/storage-keys.js';
import {dayKey} from '../src/usage-time.js';
import {grade2Banks} from '../src/grade2.js';
import {isWritten,correctAnswer} from '../src/answer.js';

// Test the built app at the exact production hostname inside an isolated
// Chromium context. Every request is fulfilled from local dist, NEVER live.
const TEST_HOST='piccola-accademia-avventura-git-jarvis-acade-48eed8-gend-lamone.vercel.app';
const dist=resolve('dist'),types={'.html':'text/html','.js':'application/javascript','.css':'text/css','.webp':'image/webp','.png':'image/png','.mp3':'audio/mpeg','.bin':'application/octet-stream','.svg':'image/svg+xml'};
const browser=await chromium.launch({...(process.env.CHROMIUM_PATH?{executablePath:process.env.CHROMIUM_PATH}:{}),headless:true});
async function fixture(host,seed){
 const context=await browser.newContext({viewport:{width:1024,height:1366},isMobile:true,hasTouch:true});
 await context.route('**/*',async route=>{
  const url=new URL(route.request().url());
  if(url.hostname!==host)return route.abort();
  const pathname=url.pathname==='/'?'/index.html':url.pathname;
  const file=resolve(dist,'.'+pathname);
  if(!file.startsWith(dist+'/'))return route.abort();
  try{return route.fulfill({status:200,contentType:types[extname(file)]||'application/octet-stream',body:await readFile(file)});}catch{return route.fulfill({status:404,body:''});}
 });
 if(seed)await context.addInitScript(({progressKey,timeKey,oldProgress,oldTime})=>{
  if(localStorage.getItem(progressKey)===null)localStorage.setItem(progressKey,JSON.stringify(oldProgress));
  if(localStorage.getItem(timeKey)===null)localStorage.setItem(timeKey,JSON.stringify(oldTime));
 },seed);
 const page=await context.newPage();
 await page.goto('https://'+host+'/');await page.getByRole('button',{name:'ETHAN',exact:true}).click();
 return {context,page};
}
try{
 const old={completed:{matematica:{stars:3,best:90}},rounds:{matematica:3},attempts:[{subjectId:'matematica',subject:'Matematica',correct:9,total:10,points:9,difficulty:'facile'}],drafts:{italiano:{questions:grade2Banks.italiano.facile.slice(0,10),answers:{0:0},hints:{},index:1,difficulty:'facile'}},rewards:[{text:'vecchia ricompensa'}],tutorialSeen:true,parentPin:'8675'};
 const oldTime={day:dayKey(Date.now()),remaining:0,owner:null,at:null};
 const seed={progressKey:LEGACY_PROGRESS_KEY,timeKey:LEGACY_TIME_KEY,oldProgress:old,oldTime};
 const prod=storageKeys(PRODUCTION_HOST);
 for(const mode of ['fresh','returning']){
  const {context,page}=await fixture(PRODUCTION_HOST,mode==='returning'?seed:null);
  const read=key=>page.evaluate(k=>JSON.parse(localStorage.getItem(k)),key);
  await page.locator('.academy-tutorial[open]').waitFor();
  await page.waitForFunction(k=>localStorage.getItem(k)!==null,prod.progress);
  const initial=await read(prod.progress);
  assert.equal(initial.attempts.length,0);assert.deepEqual(initial.completed,{});assert.deepEqual(initial.rounds,{});assert.deepEqual(initial.drafts,{});assert.equal(initial.rewards.length,0);assert.equal(initial.tutorialSeen,false);
  assert.deepEqual(initial.passportUnlocked,['matematica','italiano']);
  assert.equal(await page.locator('.map-place:not(.locked)').count(),2);
  assert.match(await page.locator('.progress-pill').innerText(),/0.*0 pt/);
  assert.match(await page.locator('[data-testid=usage-time]').innerText(),/^(20:00|19:5[89])$/);
  if(mode==='returning'){assert.equal(initial.parentPin,'8675');assert.deepEqual(await read(LEGACY_PROGRESS_KEY),old);assert.deepEqual(await read(LEGACY_TIME_KEY),oldTime);}
  await page.getByRole('button',{name:'Salta tutorial'}).click();
  await page.getByRole('button',{name:'Biblioteca Incantata',exact:true}).click();await page.locator('.level-card.facile').click();
  const draft=(await read(prod.progress)).drafts.italiano,index=draft.questions.findIndex(isWritten);
  assert.ok(index>=0);
  await page.getByRole('button',{name:'Domanda '+(index+1),exact:true}).click();
  await page.getByRole('textbox',{name:'Risposta scritta'}).fill(correctAnswer(draft.questions[index]));
  const saved=(await read(prod.progress)).drafts.italiano;
  await page.reload();await page.getByRole('button',{name:'ETHAN',exact:true}).click();assert.equal(await page.locator('.academy-tutorial[open]').count(),0);
  await page.getByRole('button',{name:'Biblioteca Incantata',exact:true}).click();await page.getByRole('button',{name:'Riprendi la missione →',exact:true}).click();
  assert.deepEqual((await read(prod.progress)).drafts.italiano,saved);
  assert.equal(await page.getByRole('textbox',{name:'Risposta scritta'}).inputValue(),saved.answers[index]);
  if(mode==='returning'){assert.deepEqual(await read(LEGACY_PROGRESS_KEY),old);assert.deepEqual(await read(LEGACY_TIME_KEY),oldTime);}
  console.log('PASS production origin '+mode+': zero progress, tutorial, 20 minutes, typed draft saves and resumes, former data intact.');
  await context.close();
 }
 const {context,page}=await fixture(TEST_HOST,seed);
 await page.locator('.usage-dialog[open]').waitFor();
 const preserved=await page.evaluate(k=>JSON.parse(localStorage.getItem(k)),LEGACY_PROGRESS_KEY);
 assert.equal(preserved.completed.matematica.stars,3);assert.equal(preserved.attempts.length,1);assert.deepEqual(preserved.drafts.italiano,old.drafts.italiano);
 assert.equal(await page.locator('.map-place:not(.locked)').count(),5);
 assert.equal(await page.locator('[data-testid=usage-time]').innerText(),'00:00');
 console.log('PASS TEST origin: former stars, draft, islands and exhausted timer retained.');
 await context.close();
}finally{await browser.close();}
