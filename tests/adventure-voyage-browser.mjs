import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {ROUTES,port,voyagePath,routePosition} from '../src/voyage-route.js';
import {seasonAt} from '../src/season.js';
import {ISLAND_IDS} from '../src/passport.js';
import {newBudget} from '../src/usage-time.js';
for(const from of Object.keys(ROUTES))for(const to of Object.keys(ROUTES)){let path=voyagePath(from,to);assert.deepEqual(path[0],port(from));assert.deepEqual(path.at(-1),port(to));for(const t of [0,.25,.5,.75,1]){const p=routePosition(path,t);assert.ok(Number.isFinite(p.x)&&Number.isFinite(p.y)&&Number.isFinite(p.angle))}}
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||'/tmp/chromium',args:['--no-sandbox']});const base=process.env.TEST_URL||'http://127.0.0.1:4192/';
try{
 const p=await browser.newPage({viewport:{width:1024,height:1366},hasTouch:true,isMobile:true});const errors=[];p.on('pageerror',e=>errors.push(e.message));
 await p.addInitScript(ids=>{if(!localStorage.getItem('piccola-accademia-v1'))localStorage.setItem('piccola-accademia-v1',JSON.stringify({tutorialSeen:true,passportUnlocked:ids,completed:{matematica:{stars:1,best:80}},attempts:[],parentPin:'8675'}))},ISLAND_IDS);
 await p.goto(base);await p.getByRole('button',{name:'ETHAN',exact:true}).click();await p.locator('.adventure-ship').waitFor();assert.equal(await p.locator('.map-place').count(),7);assert.equal(await p.locator('.seasonal-map-layer[data-season='+seasonAt()+']').count(),1);await p.screenshot({path:'/tmp/voyage-map-ipad.png',fullPage:true});
 const subjects=['Castello dei Numeri','Biblioteca Incantata','Grotta degli Enigmi','Isola delle Forme','Monte delle Mappe','Foresta delle Scoperte','Porto delle Lingue'];
 const prior=await p.evaluate(()=>JSON.parse(localStorage.getItem('piccola-accademia-v1')));
 for(const [i,name] of subjects.entries()){
  await p.getByRole('button',{name,exact:true}).click();await p.locator('.voyage-track').waitFor();const before=await p.locator('.adventure-ship').evaluate(e=>[e.style.left,e.style.top]);await p.waitForTimeout(300);const after=await p.locator('.adventure-ship').evaluate(e=>[e.style.left,e.style.top]);assert.notDeepEqual(after,before);
  await p.locator('.arrival-cinematic[open]').waitFor();assert.match(await p.locator('.arrival-text h2').innerText(),new RegExp(name,'i'));assert.equal(await p.locator('.arrival-camera .seasonal-map-layer[data-season='+seasonAt()+']').count(),1);
  if(i===0){await p.waitForTimeout(1400);await p.screenshot({path:'/tmp/voyage-cinematic-ipad.png'});await p.getByRole('button',{name:'Salta filmato ›'}).click();}
  else if(i===1){await p.locator('.level-panel').waitFor({timeout:6000});}
  else await p.getByRole('button',{name:'Inizia l’esplorazione →'}).click();
  await p.locator('.level-panel').waitFor();assert.match(await p.locator('.level-banner .eyebrow').innerText(),new RegExp(name,'i'));await p.getByRole('button',{name:'← Torna all’arcipelago'}).click();assert.equal(await p.locator('.adventure-ship').count(),1);
 }
 const next=await p.evaluate(()=>JSON.parse(localStorage.getItem('piccola-accademia-v1')));assert.deepEqual(next.completed,prior.completed);assert.deepEqual(next.attempts,prior.attempts);assert.deepEqual(next.passportUnlocked,prior.passportUnlocked);assert.deepEqual(next.drafts,prior.drafts);
 // Force timer expiry while sailing; no arrival or view bypass.
 await p.getByRole('button',{name:subjects[0],exact:true}).click();await p.locator('.voyage-track').waitFor();await p.evaluate(v=>localStorage.setItem('piccola-accademia-time-v1',JSON.stringify(v)),{...newBudget(Date.now()),remaining:0});await p.locator('.usage-dialog[open]').waitFor();assert.equal(await p.locator('.arrival-cinematic').count(),0);assert.equal(await p.locator('.level-panel').count(),0);assert.equal(await p.locator('.voyage-track').count(),0);assert.deepEqual(errors,[]);
 await p.close();
 const mobile=await browser.newPage({viewport:{width:390,height:844},isMobile:true,hasTouch:true,reducedMotion:'reduce'});await mobile.goto(base);await mobile.getByRole('button',{name:'ETHAN',exact:true}).click();await mobile.getByRole('button',{name:'Salta tutorial',exact:true}).click();await mobile.locator('.map-place.locked').first().click();assert.equal(await mobile.locator('.arrival-cinematic').count(),0);await mobile.getByRole('button',{name:'Castello dei Numeri',exact:true}).click();await mobile.locator('.arrival-cinematic[open]').waitFor();assert.equal(await mobile.locator('.arrival-camera').evaluate(e=>getComputedStyle(e).animationName),'none');await mobile.locator('.level-panel').waitFor();assert.equal(await mobile.evaluate(()=>document.documentElement.scrollWidth>innerWidth+1),false);await mobile.close();
 console.log('PASS seven island routes, individual cinematic, skip and auto finish, winter layers, no progress mutation, timer expiry, locked islands and mobile reduced motion.');
}finally{await browser.close()}
