import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {isWritten} from '../src/answer.js';
import {answerInBrowser} from './answer-browser-helper.mjs';
const base=process.env.TEST_URL||'http://127.0.0.1:4179/';
if(!base.startsWith('http://127.0.0.1:')&&!base.startsWith('http://localhost:'))throw Error('Local fixture only');
const browser=await chromium.launch({...(process.env.CHROMIUM_PATH?{executablePath:process.env.CHROMIUM_PATH}:{}),headless:true});
try{
 const page=await browser.newPage({viewport:{width:1024,height:1366},hasTouch:true,isMobile:true});
 await page.addInitScript(()=>{if(!localStorage.getItem('piccola-accademia-v1'))localStorage.setItem('piccola-accademia-v1',JSON.stringify({tutorialSeen:true,parentPin:'8675'}));});
 await page.goto(base);await page.getByRole('button',{name:'ETHAN',exact:true}).click();
 const read=()=>page.evaluate(()=>JSON.parse(localStorage.getItem('piccola-accademia-v1'))),button=t=>page.getByRole('button',{name:t,exact:true});
 const toItalian=()=>button('Biblioteca Incantata').click();
 // The ordinary worksheet remains independently resumable.
 await toItalian();await page.locator('.level-card.facile').click();let normal=(await read()).drafts.italiano;
 await answerInBrowser(page,normal.questions[0]);await button('Avanti →').click();normal=(await read()).drafts.italiano;
 await button('← Torna all’arcipelago (salva automaticamente)').click();
 let allStories=new Set();
 for(const [level,score] of [['facile',7],['medio',8],['difficile',6]]){
  await toItalian();await page.getByRole('button',{name:/^📖 Lettura/}).click();
  await page.locator('.level-card.'+level).click();let d=(await read()).drafts['italiano-lettura'];
  assert.equal(d.questions.length,10);assert.equal(d.readingStories.length,2);assert.equal(d.questions.filter(isWritten).length,level==='facile'?2:4);
  assert.deepEqual((await read()).drafts.italiano,normal);
  assert.equal(await page.locator('.reading-panel').count(),1);assert.equal(await page.locator('.answer,.written-answer').count(),0);
  assert.equal(await page.locator('.reading-story img').evaluate(img=>img.complete&&img.naturalWidth>0),true);
  assert.equal(await page.locator('.reading-copy>p:not(.eyebrow)').count(),2);
  if(level==='facile'&&process.env.SCREENSHOT_DIR)await page.screenshot({path:process.env.SCREENSHOT_DIR+'/reading-ipad.png'});
  for(const story of d.readingStories){assert.ok(!allStories.has(story.id));allStories.add(story.id);}
  await button('Ho letto, iniziamo! →').click();
  assert.equal(await page.locator('.reading-reference').count(),1);
  await page.locator('.reading-reference summary').click();assert.equal(await page.locator('.reading-reference[open] .reading-story').count(),1);await page.locator('.reading-reference summary').click();
  for(let i=0;i<10;i++){
   if(i===5){assert.equal(await page.locator('.reading-panel').count(),1);await button('Ho letto, iniziamo! →').click();}
   await answerInBrowser(page,d.questions[i],i<score);
   if(i===3&&level==='facile'){
    const saved=(await read()).drafts['italiano-lettura'];await page.reload();await page.getByRole('button',{name:'ETHAN',exact:true}).click();await toItalian();await page.getByRole('button',{name:/^📖 Lettura/}).click();await button('Riprendi la missione →').click();
    assert.deepEqual((await read()).drafts['italiano-lettura'],saved);
   }
   await button(i===9?'Termina missione ✨':'Avanti →').click();
  }
  const result=(await read()).attempts.at(-1);assert.equal(result.mode,'reading');assert.equal(result.subjectId,'italiano');assert.equal(result.correct,score);assert.equal(result.won,score>=7);assert.equal(result.readingStories.length,2);assert.deepEqual((await read()).drafts.italiano,normal);
  if(score>=7)await page.locator('.cr7-celebration-dismiss').click();
  await button('📖 Soluzioni').click();assert.equal(await page.locator('.solution-option.correct').count(),10);assert.equal(await page.locator('.solution-option.wrong').count(),10-score);assert.equal(await page.locator('.solution-card .reading-reference').count(),2);
  await button('← Risultato').click();await button('Torna all’arcipelago').click();
 }
 assert.equal(allStories.size,6);const states=await read();assert.equal(states.completed.italiano.stars,2);assert.equal(states.passportUnlocked.length,3);
 await button('🔒 Genitori').click();await page.locator('input[aria-label="PIN genitori"]').fill('8675');await button('Entra').click();assert.equal(await page.getByText('Italiano · Lettura',{exact:false}).count()>=3,true);
 await page.getByRole('button',{name:'Vedi soluzioni'}).first().click();assert.equal(await page.locator('.solution-card .reading-reference').count(),2);
 assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth+1),false);
 // Phone layout and independent regular draft preserved.
 const phone=await browser.newPage({viewport:{width:390,height:844},hasTouch:true,isMobile:true});
 await phone.addInitScript(()=>{if(!localStorage.getItem('piccola-accademia-v1'))localStorage.setItem('piccola-accademia-v1',JSON.stringify({tutorialSeen:true}));});await phone.goto(base);await phone.getByRole('button',{name:'ETHAN',exact:true}).click();
 await phone.getByRole('button',{name:'Biblioteca Incantata',exact:true}).click();await phone.getByRole('button',{name:/^📖 Lettura/}).click();await phone.locator('.level-card.facile').click();
 assert.equal(await phone.evaluate(()=>document.documentElement.scrollWidth>innerWidth+1),false);
 if(process.env.SCREENSHOT_DIR)await phone.screenshot({path:process.env.SCREENSHOT_DIR+'/reading-phone.png',fullPage:true});
 console.log('PASS reading 3 difficulty levels, 6 stories, 30 answers, original exercise draft separate, reload, solutions, history, points/stamps, images, tablet and phone.');
}finally{await browser.close();}
