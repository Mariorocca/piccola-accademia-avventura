import assert from 'node:assert/strict';
import {answerInBrowser} from './answer-browser-helper.mjs';
import {isWritten} from '../src/answer.js';
import {readFile} from 'node:fs/promises';
import {chromium} from 'playwright';
const browser=await chromium.launch({...(process.env.CHROMIUM_PATH?{executablePath:process.env.CHROMIUM_PATH}:{}),headless:true});
const local=process.env.TEST_URL||'http://127.0.0.1:4179/';
if(!local.startsWith('http://127.0.0.1:')&&!local.startsWith('http://localhost:'))throw Error('Il collaudo usa soltanto una pagina locale isolata, non i dati reali di Ethan.');
try{
 const page=await browser.newPage({viewport:{width:1024,height:1366},hasTouch:true,isMobile:true,acceptDownloads:true});
 await page.addInitScript(()=>{if(!localStorage.getItem('piccola-accademia-v1'))localStorage.setItem('piccola-accademia-v1',JSON.stringify({parentPin:'8675',guideVoice:true}));window.__plays=[];const play=HTMLMediaElement.prototype.play;HTMLMediaElement.prototype.play=function(){let p=play.call(this);p.then(()=>window.__plays.push(this.currentSrc||this.src)).catch(()=>{});return p};});
 await page.goto(local);await page.getByRole('button',{name:'ETHAN',exact:true}).click();
 const state=()=>page.evaluate(()=>JSON.parse(localStorage.getItem('piccola-accademia-v1')));
 const button=(t)=>page.getByRole('button',{name:t,exact:true});
 const names=[['matematica','Castello dei Numeri'],['italiano','Biblioteca Incantata'],['logica','Grotta degli Enigmi'],['geometria','Isola delle Forme'],['geografia','Monte delle Mappe'],['scienze','Foresta delle Scoperte'],['inglese','Porto delle Lingue']];
 await page.getByRole('dialog').waitFor();
 assert.equal(await page.locator('.academy-tutorial[open]').count(),1);
 await page.locator('.tutorial-map-demo button').first().click();assert.equal(await page.locator('.tutorial-map-demo button.chosen').count(),1);
 await button('Avanti →').click();assert.match(await page.locator('#tutorial-heading').innerText(),/passaporto/);
 await button('Avanti →').click();await page.locator('.tutorial-level-demo button').last().click();assert.match(await page.locator('.tutorial-example').innerText(),/21 punti/);
 await button('Avanti →').click();await page.getByRole('button',{name:'💡 Prova il pulsante Aiuto'}).click();assert.match(await page.locator('.tutorial-example').innerText(),/Leggi con calma/);
 await button('Avanti →').click();await button('2').click();assert.equal(await button('Inizia l’avventura! →').isEnabled(),false);await button('3').click();await button('Inizia l’avventura! →').click();
 assert.equal((await state()).tutorialSeen,true);assert.equal((await state()).attempts.length,0);assert.equal((await state()).passportUnlocked.length,2);
 await page.reload();await page.getByRole('button',{name:'ETHAN',exact:true}).click();assert.equal(await page.locator('.academy-tutorial[open]').count(),0);
 await page.getByRole('button',{name:'Rivedi le regole'}).click();await page.getByRole('button',{name:'Salta tutorial'}).click();
 assert.equal(await page.locator('.academy-tutorial[open]').count(),0);
 await button('🔊 Prime parole inglesi').click();assert.match(await page.locator('.study-words').innerText(),/rabbit/);await button('🔊 Ascolta la parola').click();
 await page.waitForFunction(()=>window.__plays.some(x=>x.includes('/english/audio/rabbit-word.mp3')),{},{timeout:10000});
 await button('Prossima parola →').click();assert.match(await page.locator('.study-words').innerText(),/dog/);await button('🔊 Ascolta la parola').click();
 await page.waitForFunction(()=>window.__plays.some(x=>x.includes('/english/audio/dog-word.mp3')),{},{timeout:10000});
 await button('Prossima parola →').click();await button('Torna all’arcipelago').click();
 assert.equal((await state()).attempts.length,0);assert.equal(Object.keys((await state()).drafts).length,0);assert.equal((await state()).passportUnlocked.length,2);
 console.log('PASS first tutorial, practice error/correct, no points, replay, and early English rabbit/dog audio with no progress mutation.');
  assert.equal(await page.locator('.map-place:not(.locked)').count(),2);assert.equal(await page.locator('.adventure-ship').count(),1);assert.match(await page.locator('[data-testid=usage-time]').innerText(),/^19:|^20:/);
 assert.equal(await page.locator('.guide-listen, [aria-label="Attiva voce virtuale"],[aria-label="Disattiva voce virtuale"]').count(),0);assert.equal(await page.locator('.animated-guide .guide-sprite').evaluate(el=>getComputedStyle(el).animationName),'none');
 assert.equal(await page.locator('[aria-label="Metti in pausa animazioni"]').count(),1);
 await page.locator('.map-place.locked').first().click();assert.match(await page.locator('.guide-dialog p').innerText(),/si apre/);
 assert.equal(Object.keys((await state()).drafts).length,0);
 let total=0,stars=0,attempts=0;const earned=new Set();
 for(const [id,label] of names){
  for(const [level,mult,score] of [['facile',1,8],['medio',2,9],['difficile',3,id==='matematica'?6:7]]){
   await button(label).click();await page.locator('.arrival-cinematic[open]').waitFor();await page.getByRole('button',{name:'Salta filmato ›'}).click();await page.locator('.level-card').first().waitFor();assert.equal(await page.locator('.level-card').count(),3);await page.locator('.level-card.'+level).click();
   if(id==='inglese'){
    assert.equal(await page.locator('.english-study-card').count(),1);
    await button('🔊 Ascolta la parola').click();
    await page.waitForFunction(()=>window.__plays.some(x=>x.includes('/english/audio/')&&x.endsWith('.mp3')),{},{timeout:10000});
    for(let i=0;i<4;i++)await button('Prossima parola →').click();await button('Inizia le 10 domande ✨').click();
   }else assert.equal(await page.locator('.listen-button, .listen-options').count(),0);
   assert.equal(await page.locator('.island-life-layer').count(),0);const draft=(await state()).drafts[id];assert.equal(draft.questions.length,10);assert.equal(draft.difficulty,level);if(id==='italiano')assert.equal(draft.questions.filter(isWritten).length,level==='facile'?3:4);if(id!=='inglese')assert.ok(new Set(draft.questions.map(q=>q.kind)).size>=3);
   if(id==='matematica'&&level==='facile'){
    await answerInBrowser(page,draft.questions[0]);await page.locator('.hint-link').click();await page.locator('.hint-link').click();await page.locator('.hint-link').click();
    assert.equal((await state()).drafts[id].hints[0],2);
    await button('Avanti →').click();const saved=(await state()).drafts[id];await page.reload();await page.getByRole('button',{name:'ETHAN',exact:true}).click();await button(label).click();await button('Riprendi la missione →').click();assert.deepEqual((await state()).drafts[id],saved);await button('← Indietro').click();
   }
   if(id==='inglese'&&level==='facile'){
    for(let j=0;j<5;j++)await page.locator('.hint-link').click();assert.equal((await state()).drafts[id].hints[0],4);
    await answerInBrowser(page,draft.questions[0]);const saved=(await state()).drafts[id];await button('📖 Ripassa le 5 parole').click();await button('Torna agli esercizi').click();assert.equal((await state()).drafts[id].answers[0],saved.answers[0]);
   }
   for(let i=0;i<10;i++){
    const q=(await state()).drafts[id].questions[i];await answerInBrowser(page,q,i<score);await button(i===9?'Termina missione ✨':'Avanti →').click();
   }
   const s=await state();attempts++;total+=score*mult;const first=score>=7&&!earned.has(id);if(score>=7){stars++;earned.add(id);}assert.equal(s.attempts.at(-1).newStamp,first);assert.equal(await page.locator('.passport-celebration').count(),first?1:0);
   assert.equal(s.attempts.length,attempts);assert.equal(s.attempts.at(-1).correct,score);assert.equal(s.attempts.at(-1).points,score*mult);assert.equal(s.attempts.at(-1).won,score>=7);assert.equal(s.drafts[id],undefined);
   assert.equal(Object.values(s.completed).reduce((n,v)=>n+v.stars,0),stars);
   if(score>=7){
    await page.locator('.cr7-celebration').waitFor();
    if(total>=300&&id==='inglese'&&level==='medio'){
     assert.equal(await page.locator('.cr7-celebration-sprite.bicycle').count(),1);
     await page.locator('.cr7-celebration-sprite.siu').waitFor();
    }
    assert.match(await page.locator('.cr7-celebration-call').innerText(),/SIUUUUU/);
    if(id==='matematica'&&level==='facile'){await page.locator('.cr7-celebration').waitFor({state:'detached',timeout:8000});}
    else await page.locator('.cr7-celebration-dismiss').click();
   }else assert.equal(await page.locator('.cr7-celebration').count(),0);
   await button('📖 Soluzioni').click();assert.equal(await page.locator('.solution-option.correct').count(),10);assert.equal(await page.locator('.solution-option.wrong').count(),10-score);
   await button('← Risultato').click();await button('Torna all’arcipelago').click();
   assert.equal(await page.locator('.map-place:not(.locked)').count(),Math.min(7,2+earned.size));assert.equal(await page.locator('.adventure-ship').count(),1);
   console.log('PASS',id,level,score,'correct',total,'pt',stars,'stars');
  }
 }
 assert.equal(attempts,21);assert.equal(total,326);assert.equal(stars,20);assert.equal(earned.size,7);assert.equal(await page.locator('.passport-stamp.earned').count(),7);assert.equal(await page.locator('.island-life.life-sailing').count(),1);assert.equal(await page.locator('.island-life.life-cave').count(),1);
 await page.locator('.progress-pill').click();assert.match(await page.locator('.point-total').innerText(),/326/);assert.match(await page.locator('.journey h2').innerText(),/Traguardo conquistato/);assert.equal(await page.locator('.learner-island').count(),7);
 // Parent history and backup.
 await button('🔒 Genitori').click();await page.locator('input[aria-label="PIN genitori"]').fill('8675');await button('Entra').click();assert.match(await page.locator('.parent-dashboard h1').innerText(),/Diario/);
 await page.getByRole('button',{name:'Vedi soluzioni'}).first().click();assert.equal(await page.locator('.solution-option.correct').count(),10);await button('← Torna al diario').click();
 await page.locator('summary').click();const dl=page.waitForEvent('download');await button('Esporta progressi').click();const download=await dl,path=await download.path();const payload=JSON.parse(await readFile(path,'utf8'));assert.equal(payload.data.attempts.length,21);assert.equal(payload.data.parentPin,undefined);assert.equal(payload.data.attempts.reduce((n,a)=>n+a.points,0),326);
 const fresh=await browser.newPage({viewport:{width:390,height:844},isMobile:true,hasTouch:true});await fresh.addInitScript(()=>{if(!localStorage.getItem('piccola-accademia-v1'))localStorage.setItem('piccola-accademia-v1',JSON.stringify({parentPin:'8675'}))});await fresh.goto(local);await fresh.getByRole('button',{name:'ETHAN',exact:true}).click();await fresh.getByRole('button',{name:'Salta tutorial'}).click();
 assert.equal(await fresh.locator('.map-place:not(.locked)').count(),2);await fresh.getByRole('button',{name:'🔒 Genitori',exact:true}).click();await fresh.locator('input[aria-label="PIN genitori"]').fill('8675');await fresh.getByRole('button',{name:'Entra',exact:true}).click();await fresh.locator('summary').click();await fresh.locator('input[type=file]').setInputFiles(path);
 await fresh.getByText('Backup ripristinato.',{exact:true}).waitFor();const restored=await fresh.evaluate(()=>JSON.parse(localStorage.getItem('piccola-accademia-v1')));assert.equal(restored.attempts.length,21);assert.equal(restored.parentPin,'8675');assert.equal(restored.passportUnlocked.length,7);
 fresh.once('dialog',d=>d.accept());await fresh.getByRole('button',{name:'Azzera i progressi',exact:true}).click();await fresh.getByRole('button',{name:'Salta tutorial'}).click();assert.equal(await fresh.locator('.map-place:not(.locked)').count(),2);assert.equal((await fresh.evaluate(()=>JSON.parse(localStorage.getItem('piccola-accademia-v1')))).attempts.length,0);
 assert.equal(await fresh.evaluate(()=>document.documentElement.scrollWidth>innerWidth+1),false);
 // Exercise the production UI's actual history input, after a clean reset.
 const tap=t=>fresh.getByRole('button',{name:t,exact:true}).click();
 const read=()=>fresh.evaluate(()=>JSON.parse(localStorage.getItem('piccola-accademia-v1')));
 const seen=new Set();
 for(let round=0;round<6;round++){
  await tap('Biblioteca Incantata');await fresh.locator('.level-card.facile').click();
  const draft=(await read()).drafts.italiano;
  assert.equal(draft.questions.length,10);
  for(const q of draft.questions){assert.ok(!seen.has(q.q),'UI repeated a prompt before exhausting the bank');seen.add(q.q);}
  for(let i=0;i<10;i++){await answerInBrowser(fresh,draft.questions[i]);await tap(i===9?'Termina missione ✨':'Avanti →');}
  await fresh.locator('.cr7-celebration-dismiss').click();await tap('Torna all’arcipelago');
 }
 assert.equal(seen.size,60);assert.equal((await read()).passportUnlocked.length,3);
 await tap('Biblioteca Incantata');await fresh.locator('.level-card.medio').click();
 const next=(await read()).drafts.italiano.questions;
 assert.ok(next.every(q=>!seen.has(q.q)),'UI ignored earlier level history');
 console.log('PASS: six successive fresh Italian worksheets through the actual UI, one island unlock only, then change level without repeats.');

 console.log('PASS: all 21 combinations, 210 questions, threshold and stars/points, unlock, trophy, solution colors, drafts, parent diary, export/import/reset, MP3 playback, no guide voice, phone layout.');
}finally{await browser.close()}
