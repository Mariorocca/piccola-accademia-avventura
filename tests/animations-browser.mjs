import assert from 'node:assert/strict';
import {answerInBrowser} from './answer-browser-helper.mjs';
import {isWritten} from '../src/answer.js';
import {chromium} from 'playwright';
const base=process.env.TEST_URL||'http://127.0.0.1:4179/';
if(!base.startsWith('http://127.0.0.1:')&&!base.startsWith('http://localhost:'))throw Error('Local fixture only');
const browser=await chromium.launch({...(process.env.CHROMIUM_PATH?{executablePath:process.env.CHROMIUM_PATH}:{}),headless:true});
try {
 const page=await browser.newPage({viewport:{width:1024,height:1366},isMobile:true,hasTouch:true});
 await page.addInitScript(()=>{if(!localStorage.getItem('piccola-accademia-v1'))localStorage.setItem('piccola-accademia-v1',JSON.stringify({tutorialSeen:true,passportUnlocked:['matematica','italiano','logica','geometria','geografia','scienze','inglese']}));});
 await page.goto(base);await page.getByRole('button',{name:'ETHAN',exact:true}).click();
 assert.equal(await page.locator('.island-life').count(),7);
 assert.equal(await page.locator('.life-cave').count(),1);assert.equal(await page.locator('.life-sailing').count(),1);
 assert.equal(await page.locator('.island-life-layer').evaluate(el=>getComputedStyle(el).pointerEvents),'none');
 if(process.env.SCREENSHOT_DIR)await page.locator('.island-map').screenshot({path:process.env.SCREENSHOT_DIR+'/living-map.png'});
 await page.getByRole('button',{name:'Metti in pausa animazioni'}).click();assert.equal(await page.locator('.island-life-paused').count(),1);
 await page.getByRole('button',{name:'Riattiva animazioni'}).click();
 await page.getByRole('button',{name:'Castello dei Numeri',exact:true}).click();await page.locator('.level-card.facile').click();
 assert.equal(await page.locator('.island-life-layer,.cr7-celebration').count(),0);
 const state=()=>page.evaluate(()=>JSON.parse(localStorage.getItem('piccola-accademia-v1')));
 const draft=(await state()).drafts.matematica;
 for(let i=0;i<10;i++){
  await answerInBrowser(page,draft.questions[i]);
  if(!isWritten(draft.questions[i]))assert.equal(await page.locator('.answer.selected').evaluate(el=>getComputedStyle(el).backgroundColor),'rgb(229, 240, 251)');
  await page.getByRole('button',{name:i===9?'Termina missione ✨':'Avanti →',exact:true}).click();
 }
 assert.equal(await page.locator('.cr7-celebration').count(),1);
 await page.waitForTimeout(1550);
 assert.equal(await page.locator('.cr7-celebration-sprite.siu').evaluate(el=>getComputedStyle(el).backgroundImage.includes('cr7-siu.webp')),true);
 if(process.env.SCREENSHOT_DIR)await page.screenshot({path:process.env.SCREENSHOT_DIR+'/cr7-siu-screen.png'});
 await page.emulateMedia({reducedMotion:'reduce'});
 assert.equal(await page.locator('.cr7-celebration-sprite').evaluate(el=>getComputedStyle(el).animationName),'none');
 await page.locator('.cr7-celebration-dismiss').click();
 await page.getByRole('button',{name:'Torna all’arcipelago',exact:true}).click();
 assert.equal(await page.locator('.life-boat').evaluate(el=>getComputedStyle(el).animationName),'none');
 console.log('PASS 7 island vignettes, controls pointer-safe, pause, reduced-motion, calm blue quiz selections, visual silent celebration.');
}finally{await browser.close();}
