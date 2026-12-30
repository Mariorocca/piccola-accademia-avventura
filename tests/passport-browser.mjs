import assert from 'node:assert/strict';
import {answerInBrowser} from './answer-browser-helper.mjs';
import {isWritten} from '../src/answer.js';
import {chromium} from 'playwright';
const launchOptions={...(process.env.CHROMIUM_PATH?{executablePath:process.env.CHROMIUM_PATH}:{}),headless:true};
const base=process.env.TEST_URL||'http://127.0.0.1:4179/';
if(!base.startsWith('http://127.0.0.1:')&&!base.startsWith('http://localhost:'))throw Error('Local fixture only');
const browser=await chromium.launch(launchOptions);
try{
 const page=await browser.newPage({viewport:{width:390,height:844},isMobile:true,hasTouch:true});
 await page.addInitScript(()=>{if(!localStorage.getItem('piccola-accademia-v1'))localStorage.setItem('piccola-accademia-v1',JSON.stringify({completed:{matematica:{stars:3,best:90}},rounds:{matematica:3},attempts:[],guidePaused:true}));});
 await page.goto(base);await page.getByRole('button',{name:'ETHAN',exact:true}).click();
 await page.locator('.academy-tutorial[open]').waitFor();
 assert.equal(await page.evaluate(()=>document.querySelector('.academy-tutorial').scrollWidth>document.querySelector('.academy-tutorial').clientWidth+1),false);
 if(process.env.SCREENSHOT_DIR)await page.screenshot({path:process.env.SCREENSHOT_DIR+'/passport-tutorial.png'});
 await page.getByRole('button',{name:'Salta tutorial'}).click();
 const state=()=>page.evaluate(()=>JSON.parse(localStorage.getItem('piccola-accademia-v1')));
 assert.equal((await state()).passportUnlocked.length,5);
 assert.equal(await page.locator('.map-place:not(.locked)').count(),5);
 assert.equal(await page.locator('.passport-stamp.earned').count(),1);
 assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth+1),false);
 if(process.env.SCREENSHOT_DIR)await page.locator('.passport-panel').screenshot({path:process.env.SCREENSHOT_DIR+'/passport-panel.png'});
 await page.reload();await page.getByRole('button',{name:'ETHAN',exact:true}).click();assert.equal(await page.locator('.academy-tutorial[open]').count(),0);assert.equal((await state()).passportUnlocked.length,5);
 await page.getByRole('button',{name:'Biblioteca Incantata',exact:true}).click();await page.locator('.level-card.facile').click();
 const draft=(await state()).drafts.italiano;
 for(let i=0;i<10;i++){await answerInBrowser(page,draft.questions[i]);await page.getByRole('button',{name:i===9?'Termina missione ✨':'Avanti →',exact:true}).click()}
 assert.equal((await state()).passportUnlocked.length,6);assert.equal((await state()).attempts.at(-1).unlockedIsland,'scienze');
 await page.locator('.cr7-celebration-dismiss').click();await page.getByRole('button',{name:'Torna all’arcipelago',exact:true}).click();assert.equal(await page.locator('.map-place:not(.locked)').count(),6);
 assert.equal(await page.locator('.passport-stamp.earned').count(),2);
 console.log('PASS phone: existing 3-star legacy opens 5 islands, one stamp preserved, first new subject opens sixth, no overflow, tutorial only once.');
}finally{await browser.close()}
