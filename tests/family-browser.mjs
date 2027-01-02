import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {makeGame,familyKeys,ACTIVITIES,GAME_LENGTH} from '../src/family-profiles.js';
import {MEMORY_THEMES,memoryDeck} from '../src/preschool-memory.js';
import {newBudget} from '../src/usage-time.js';
const base=process.env.TEST_URL||'http://127.0.0.1:4179/';
if(!/^http:\/\/(localhost|127\.0\.0\.1):/.test(base))throw Error('Local fixture only');
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||'/usr/bin/chromium',headless:true,args:['--no-sandbox']});
try{
 const context=await browser.newContext({viewport:{width:1024,height:1366},isMobile:true,hasTouch:true});
 const p=await context.newPage(),errors=[];p.on('pageerror',e=>errors.push(e.message));
 const old={parentPin:'8675',tutorialSeen:true,completed:{matematica:{best:90,stars:3}},attempts:[{subjectId:'matematica',subject:'Matematica',correct:9,total:10,difficulty:'facile'}],rounds:{matematica:1}};
 await p.addInitScript(o=>{if(!localStorage.getItem('piccola-accademia-v1'))localStorage.setItem('piccola-accademia-v1',JSON.stringify(o))},old);
 const select=id=>p.getByRole('button',{name:id.toUpperCase(),exact:true}).click();
 const data=id=>p.evaluate(k=>JSON.parse(localStorage.getItem(k)),familyKeys(id).progress);
 const budget=id=>p.evaluate(k=>JSON.parse(localStorage.getItem(k)),familyKeys(id).time);
 const back=()=>p.getByRole('button',{name:'Cambia bambino',exact:true}).click();
 await p.goto(base);assert.equal(await p.locator('.family-card').count(),3);
 assert.deepEqual(await data('ethan'),old);assert.equal(await budget('ethan'),null);
 await select('ethan');await p.locator('.map-place').first().waitFor();assert.equal((await data('ethan')).completed.matematica.stars,3);assert.equal(await p.locator('.map-place').count(),7);
 await p.getByRole('button',{name:'Biblioteca Incantata',exact:true}).click();await p.locator('.level-card.facile').click();const ethanDraft=(await data('ethan')).drafts.italiano;assert.equal(ethanDraft.questions.length,10);
 await back();const oldEthan=await data('ethan');await select('ryan');await p.locator('[data-profile=ryan] .little-game').first().waitFor();assert.deepEqual((await data('ryan')).attempts,[]);
 await p.locator('[data-game=colors]').click();let q=makeGame('ryan','colors',0)[0];await p.locator('[data-choice]').nth((q.ok+1)%3).click();assert.match(await p.locator('.little-feedback').innerText(),/Riprova/);await p.locator('[data-choice]').nth(q.ok).click();assert.match(await p.locator('.little-feedback').innerText(),/Bravissimo/);await p.getByRole('button',{name:'Avanti ➜'}).click();assert.equal((await data('ryan')).drafts.colors.index,1);
 await back();await select('jason');assert.equal((await data('jason')).attempts.length,0);assert.equal(Object.keys((await data('jason')).drafts).length,0);assert.deepEqual(await data('ethan'),oldEthan);assert.equal(await budget('jason')===null,false);
 // Each sibling completes each skill. Ryan has a saved draft; resume it.
 for(const id of ['jason','ryan']){
  if(id==='ryan'){await back();await select(id)}
  for(const a of ACTIVITIES){
   await p.locator('[data-game='+a.id+']').click();
   if(a.id==='drawing'){await p.locator('[data-drawing]').first().click();const canvas=p.locator('[data-drawing-canvas]');const b=await canvas.boundingBox();await p.mouse.click(b.x+b.width/2,b.y+b.height/2);await p.getByRole('button',{name:'✓ Finito!'}).click();if(await p.locator('.junior-celebration-dialog[open]').count())await p.locator('.junior-celebration-dismiss').click();await p.getByRole('button',{name:'🏠 Altri giochi'}).click();continue;}
   if(a.id==='memory'){
    await p.locator('[data-memory-theme=heroes]').click();
    let d=(await data(id)).drafts.memory, deck=memoryDeck(id,d.theme,d.round,d.size??6,d.variant??0);
    const first=deck[0], wrong=deck.findIndex(x=>x!==first);
    await p.locator('[data-memory-card="0"]').click();await p.locator('[data-memory-card="'+wrong+'"]').click();await p.waitForTimeout(1200);assert.equal((await data(id)).drafts.memory.misses,1);
    for(const card of new Set(deck)){const positions=deck.map((x,i)=>x===card?i:-1).filter(i=>i>=0);for(const i of positions)await p.locator('[data-memory-card="'+i+'"]').click()}
    assert.equal(await p.locator('.memory-card.matched').count(),d.size??6);await p.getByRole('button',{name:'⭐ Conquista la stella!'}).click();
    if(await p.locator('.junior-celebration-dialog[open]').count())await p.locator('.junior-celebration-dismiss').click();await p.getByRole('button',{name:'🏠 Altri giochi'}).click();continue;
   }
   let d=(await data(id)).drafts[a.id];const game=makeGame(id,a.id,d.round);
   if(a.id==='stories'){await p.getByRole('button',{name:'Ascolta la fiaba'}).click();await p.waitForFunction(()=>[...document.querySelectorAll('audio')].some(a=>a.currentTime>0));await p.getByRole('button',{name:'▶ Giochiamo!'}).click();}
   for(let i=d.index;i<GAME_LENGTH;i++){
    assert.equal(await p.locator('[data-choice]').count(),3);
    await p.locator('[data-choice]').nth(game[i].ok).click();
    await p.getByRole('button',{name:i===GAME_LENGTH-1?'⭐ Conquista la stella!':'Avanti ➜',exact:true}).click();
   }
   assert.match(await p.locator('.little-done h1').innerText(),new RegExp(id,'i'));
   if(await p.locator('.junior-celebration-dialog[open]').count())await p.locator('.junior-celebration-dismiss').click();await p.getByRole('button',{name:'🏠 Altri giochi'}).click();
  }
  const d=await data(id);assert.equal(d.attempts.length,7);assert.equal(Object.keys(d.drafts).length,0);
 }
 assert.equal((await data('ryan')).attempts.find(a=>a.activity==='colors').misses,1);assert.equal((await data('jason')).attempts.find(a=>a.activity==='colors').misses,0);
 await p.reload();await p.locator('.family-card').first().waitFor();assert.equal(await p.locator('.family-card').count(),3);await select('ryan');assert.equal((await data('ryan')).attempts.length,7);
 await p.locator('[data-game=patterns]').click();const before=(await data('ryan')).drafts.patterns;assert.equal(before.round,1);await p.reload();await select('ryan');await p.locator('[data-game=patterns]').click();assert.deepEqual((await data('ryan')).drafts.patterns,before);
 // Forced expiry, then switch profile without resetting Ryan.
 await p.evaluate(({k,v})=>localStorage.setItem(k,JSON.stringify(v)),{k:familyKeys('ryan').time,v:{...newBudget(Date.now()),remaining:0}});
 await p.locator('.usage-dialog[open]').waitFor();await p.locator('.usage-dialog').getByRole('button',{name:'🏠 Cambia bambino'}).click();await select('jason');assert.equal(await p.locator('.usage-dialog[open]').count(),0);assert.ok((await budget('jason')).remaining>0);
 await back();await select('ryan');await p.locator('.usage-dialog[open]').waitFor();assert.equal(await p.locator('[data-testid=usage-time]').innerText(),'00:00');
 await p.locator('#usage-parent-pin').fill('0000');await p.getByRole('button',{name:'Conferma PIN'}).click();assert.match(await p.locator('.usage-error').innerText(),/non corretto/);await p.locator('#usage-parent-pin').fill('8675');await p.getByRole('button',{name:'Conferma PIN'}).click();await p.getByRole('button',{name:'+5 minuti',exact:true}).click();assert.ok((await budget('ryan')).remaining>295000);
 await p.getByRole('button',{name:'Genitori',exact:true}).click();await p.getByLabel('PIN genitori',{exact:true}).fill('8675');await p.getByRole('button',{name:'Entra',exact:true}).click();assert.match(await p.locator('.little-parent h1').innerText(),/Ryan/);assert.equal(await p.locator('.parent-row').count(),7);
 assert.deepEqual(await data('ethan'),oldEthan);
 for(const width of [390,320]){
  const phone=await browser.newPage({viewport:{width,height:844},isMobile:true,hasTouch:true});await phone.goto(base);await phone.locator('.family-card').first().waitFor();
  assert.equal(await phone.evaluate(()=>document.documentElement.scrollWidth>innerWidth+1),false);
  await phone.getByRole('button',{name:'JASON',exact:true}).click();await phone.locator('[data-game=numbers]').click();
  assert.equal(await phone.evaluate(()=>document.documentElement.scrollWidth>innerWidth+1),false);await phone.close();
 }
 assert.deepEqual(errors,[]);
 console.log('PASS 3 profiles, 14 completed junior games, saved drafts, no cross-profile progress/timer bleed, expiry/parent renewal, 320/390px and iPad viewport.');
}finally{await browser.close()}
