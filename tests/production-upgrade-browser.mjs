import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {readFile} from 'node:fs/promises';
import {resolve,extname} from 'node:path';
import {PRODUCTION_HOST,storageKeys} from '../src/storage-keys.js';
import {dayKey,DAILY_MS} from '../src/usage-time.js';
import {familyKeys} from '../src/family-profiles.js';
import {generateLevelQuestions} from '../src/questions.js';
import {isWritten,correctAnswer} from '../src/answer.js';

// Synthetic active-production save only. Every URL is intercepted and served
// from the local candidate build; never visit the real production website.
const dist=resolve('dist'),prod=storageKeys(PRODUCTION_HOST);
const types={'.html':'text/html','.js':'application/javascript','.css':'text/css','.webp':'image/webp','.png':'image/png','.mp3':'audio/mpeg','.bin':'application/octet-stream','.svg':'image/svg+xml'};
const questions=generateLevelQuestions('italiano','medio',1);
const index=questions.findIndex(isWritten);assert.ok(index>=0);
const answer=correctAnswer(questions[index]),draft={questions,answers:{[index]:answer},hints:{},index,difficulty:'medio'};
const old={completed:{matematica:{stars:1,best:90}},rounds:{matematica:1},attempts:[{subjectId:'matematica',subject:'Matematica',correct:9,total:10,points:9,pct:90,won:true,difficulty:'facile',date:'2026-12-30T12:00:00Z'}],drafts:{italiano:draft},rewards:[{text:'Premio di prova',date:'2026-12-30T12:00:00Z'}],passportUnlocked:['matematica','italiano','logica'],tutorialSeen:true,parentPin:'8675',nickname:'Ethan'};
const usedBudget={day:dayKey(Date.now()),remaining:400000,owner:null,at:null};
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||'/tmp/chromium',headless:true,args:['--no-sandbox']});
try{
 const context=await browser.newContext({viewport:{width:1024,height:1366},isMobile:true,hasTouch:true});
 await context.route('**/*',async route=>{
  const url=new URL(route.request().url());
  if(url.hostname!==PRODUCTION_HOST||url.pathname.startsWith('/api/'))return route.abort();
  const file=resolve(dist,'.'+(url.pathname==='/'?'/index.html':url.pathname));
  if(!file.startsWith(dist+'/'))return route.abort();
  try{return route.fulfill({status:200,contentType:types[extname(file)]||'application/octet-stream',body:await readFile(file)});}catch{return route.fulfill({status:404,body:''});}
 });
 await context.addInitScript(({prod,old,usedBudget})=>{
  if(localStorage.getItem(prod.progress)===null)localStorage.setItem(prod.progress,JSON.stringify(old));
  if(localStorage.getItem(prod.time)===null)localStorage.setItem(prod.time,JSON.stringify(usedBudget));
 },{prod,old,usedBudget});
 const page=await context.newPage(),read=key=>page.evaluate(k=>JSON.parse(localStorage.getItem(k)),key);
 await page.goto('https://'+PRODUCTION_HOST+'/');
 await page.getByRole('button',{name:'ETHAN',exact:true}).click();
 await page.getByRole('button',{name:'Biblioteca Incantata',exact:true}).waitFor();
 async function verifyProgress(){
  const present=await read(prod.progress);for(const field of ['attempts','completed','drafts','parentPin','rounds','rewards','tutorialSeen','passportUnlocked'])assert.deepEqual(present[field],old[field],field+' changed by rollout');
  const time=await read(prod.time);assert.equal(time.day,usedBudget.day);
  assert.ok(time.remaining>0&&time.remaining<=usedBudget.remaining,'Daily timer was replaced or increased');
  return time.remaining;
 }
 const initial=await verifyProgress();
 assert.equal(await page.locator('.academy-tutorial[open]').count(),0);
 await page.getByRole('button',{name:'Biblioteca Incantata',exact:true}).click();await page.getByRole('button',{name:'Riprendi la missione →',exact:true}).click();
 assert.equal(await page.getByRole('textbox',{name:'Risposta scritta'}).inputValue(),answer);
 assert.deepEqual((await read(prod.progress)).drafts.italiano,draft);
 await page.reload();await page.getByRole('button',{name:'ETHAN',exact:true}).click();
 const afterReload=await verifyProgress();assert.ok(afterReload<=initial);
 await page.getByRole('button',{name:'Biblioteca Incantata',exact:true}).click();await page.getByRole('button',{name:'Riprendi la missione →',exact:true}).click();
 assert.equal(await page.getByRole('textbox',{name:'Risposta scritta'}).inputValue(),answer);
 await page.getByRole('button',{name:'🔒 Genitori',exact:true}).click();await page.getByLabel('PIN genitori').fill('8675');await page.getByRole('button',{name:'Entra',exact:true}).click();await page.getByRole('heading',{name:'Diario dell’esploratore'}).waitFor();
 await page.getByRole('button',{name:'Cambia bambino'}).click();
 const beforeJuniors=await read(prod.time);
 for(const id of ['ryan','jason']){
  await page.getByRole('button',{name:id.toUpperCase(),exact:true}).click();await page.locator('.little-stars').waitFor();
  const k=familyKeys(id,PRODUCTION_HOST),p=await read(k.progress),t=await read(k.time);
  assert.equal(p.attempts.length,0);assert.deepEqual(p.drafts,{});assert.ok(t.remaining>DAILY_MS-5000&&t.remaining<=DAILY_MS);
  await page.getByRole('button',{name:'Cambia bambino'}).click();
 }
 assert.deepEqual(await read(prod.time),beforeJuniors,'Junior profiles modified Ethan timer');
 await page.getByRole('button',{name:'ETHAN',exact:true}).click();
 await verifyProgress();
 console.log('PASS active production upgrade: completed mission, written draft, custom PIN, partly used timer, reload/resume, zero junior state and isolated timers.');
 await context.close();
} finally{await browser.close();}
