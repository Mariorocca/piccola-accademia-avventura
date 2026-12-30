import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {isWritten,correctAnswer} from '../src/answer.js';
import {answerInBrowser} from './answer-browser-helper.mjs';
import {grade2Banks} from '../src/grade2.js';
const base=process.env.TEST_URL||'http://127.0.0.1:4179/';
if(!base.startsWith('http://127.0.0.1:')&&!base.startsWith('http://localhost:'))throw Error('Local fixture only');
const browser=await chromium.launch({...(process.env.CHROMIUM_PATH?{executablePath:process.env.CHROMIUM_PATH}:{}),headless:true});
try{
 const page=await browser.newPage({viewport:{width:1024,height:1366},hasTouch:true,isMobile:true});
 await page.addInitScript(()=>{if(!localStorage.getItem('piccola-accademia-v1'))localStorage.setItem('piccola-accademia-v1',JSON.stringify({tutorialSeen:true,parentPin:'8675'}));});
 await page.goto(base);await page.getByRole('button',{name:'ETHAN',exact:true}).click();
 const read=()=>page.evaluate(()=>JSON.parse(localStorage.getItem('piccola-accademia-v1')));
 const button=t=>page.getByRole('button',{name:t,exact:true});
 await button('Biblioteca Incantata').click();await page.locator('.level-card.medio').click();
 const draft=(await read()).drafts.italiano,written=draft.questions.map((q,i)=>isWritten(q)?i:-1).filter(i=>i>=0);
 assert.equal(written.length,4);const [first,wrong]=written;
 await button('Domanda '+(first+1)).click();
 assert.equal(await page.locator('.answer').count(),0);
 const field=page.getByRole('textbox',{name:'Risposta scritta'});
 assert.equal(await field.getAttribute('spellcheck'),'false');
 assert.equal(await field.getAttribute('autocomplete'),'off');
 await field.fill('abc');await field.fill('');
 if(first<9)assert.equal(await button('Avanti →').isEnabled(),false);
 await field.fill('  '+correctAnswer(draft.questions[first]).toLocaleUpperCase('it')+'  ');
 const before=(await read()).drafts.italiano;
 assert.equal(typeof before.answers[first],'string');
 if(process.env.SCREENSHOT_DIR)await page.screenshot({path:process.env.SCREENSHOT_DIR+'/written-italiano.png'});
 await page.reload();await page.getByRole('button',{name:'ETHAN',exact:true}).click();await button('Biblioteca Incantata').click();await button('Riprendi la missione →').click();
 assert.deepEqual((await read()).drafts.italiano,before);
 assert.equal(await field.inputValue(),before.answers[first]);
 const incorrect=[wrong,...draft.questions.map((q,i)=>!isWritten(q)?i:-1).filter(i=>i>=0).slice(0,2)];
 for(let i=0;i<10;i++){
  await button('Domanda '+(i+1)).click();
  if(i===first)continue;
  await answerInBrowser(page,draft.questions[i],!incorrect.includes(i));
 }
 await button('Termina missione ✨').click();
 assert.equal((await read()).attempts.at(-1).correct,7);assert.equal((await read()).attempts.at(-1).won,true);
 assert.equal(await page.locator('.cr7-celebration').count(),1);await page.locator('.cr7-celebration-dismiss').click();
 await button('📖 Soluzioni').click();
 assert.equal(await page.locator('.solution-option.correct').count(),10);assert.equal(await page.locator('.solution-option.wrong').count(),3);
 const wrongCard=page.locator('.solution-card').nth(wrong);
 assert.match(await wrongCard.locator('.wrong').innerText(),/risposta errata/);
 assert.ok((await wrongCard.locator('.correct').innerText()).includes(correctAnswer(draft.questions[wrong])));
 const rightCard=page.locator('.solution-card').nth(first);assert.equal(await rightCard.locator('.wrong').count(),0);
 await button('← Risultato').click();await button('Torna all’arcipelago').click();
 assert.equal(await page.locator('.animated-guide .guide-sprite').evaluate(el=>getComputedStyle(el).animationName),'none');
 await button('🔒 Genitori').click();await page.locator('input[aria-label="PIN genitori"]').fill('8675');await button('Entra').click();
 await page.getByRole('button',{name:'Vedi soluzioni'}).first().click();assert.match(await page.locator('.solution-card').nth(wrong).locator('.wrong').innerText(),/risposta errata/);
 assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth+1),false);
 console.log('PASS written Italian medium, hidden choices, clearing, uppercase/whitespace, exact draft resume, 7/10, written green/red answers and parent history, static CR7.');
 // A worksheet started before this update must remain exactly the same.
 const legacy=await browser.newPage({viewport:{width:390,height:844},isMobile:true,hasTouch:true});
 const old={questions:grade2Banks.italiano.facile.slice(0,10),answers:{0:0},hints:{},index:1,difficulty:'facile'};
 await legacy.addInitScript(d=>{if(!localStorage.getItem('piccola-accademia-v1'))localStorage.setItem('piccola-accademia-v1',JSON.stringify({tutorialSeen:true,drafts:{italiano:d}}));},old);
 await legacy.goto(base);await legacy.getByRole('button',{name:'ETHAN',exact:true}).click();await legacy.getByRole('button',{name:'Biblioteca Incantata',exact:true}).click();await legacy.getByRole('button',{name:'Riprendi la missione →',exact:true}).click();
 const oldRead=()=>legacy.evaluate(()=>JSON.parse(localStorage.getItem('piccola-accademia-v1')));
 assert.deepEqual((await oldRead()).drafts.italiano,old);
 for(let i=1;i<10;i++){await answerInBrowser(legacy,old.questions[i]);await legacy.getByRole('button',{name:i===9?'Termina missione ✨':'Avanti →',exact:true}).click();}
 assert.equal((await oldRead()).attempts.at(-1).correct,10);await legacy.locator('.cr7-celebration-dismiss').click();
 await legacy.getByRole('button',{name:'Nuova missione →',exact:true}).click();await legacy.locator('.level-card.facile').click();
 const next=(await oldRead()).drafts.italiano;assert.equal(next.questions.filter(isWritten).length,3);
 console.log('PASS legacy all-selection draft preserved, graded and then replaced with mixed next worksheet.');

}finally{await browser.close();}
