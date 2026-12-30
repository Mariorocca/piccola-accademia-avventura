import assert from 'node:assert/strict';
import {answerInBrowser} from './answer-browser-helper.mjs';
import {isWritten} from '../src/answer.js';
import {chromium} from 'playwright';
import {newBudget,TIME_KEY} from '../src/usage-time.js';
const base=process.env.TEST_URL||'http://127.0.0.1:4179/';
if(!base.startsWith('http://127.0.0.1:')&&!base.startsWith('http://localhost:'))throw Error('Local fixture only');
const browser=await chromium.launch({...(process.env.CHROMIUM_PATH?{executablePath:process.env.CHROMIUM_PATH}:{}),headless:true});
try{
 const context=await browser.newContext({viewport:{width:390,height:844},isMobile:true,hasTouch:true});
 const page=await context.newPage();
 await page.addInitScript(()=>{if(!localStorage.getItem('piccola-accademia-v1'))localStorage.setItem('piccola-accademia-v1',JSON.stringify({parentPin:'8675',tutorialSeen:true}));});
 const timer=()=>page.evaluate(k=>JSON.parse(localStorage.getItem(k)),TIME_KEY);
 const account=()=>page.evaluate(()=>JSON.parse(localStorage.getItem('piccola-accademia-v1')));
 await page.goto(base);await page.getByRole('button',{name:'ETHAN',exact:true}).click();
 assert.match(await page.locator('[data-testid=usage-time]').innerText(),/^20:00|^19:59/);
 await page.waitForTimeout(1200);const before=(await timer()).remaining;assert.ok(before<1200000);
 await page.reload();await page.getByRole('button',{name:'ETHAN',exact:true}).click();assert.ok((await timer()).remaining<=before);
 await page.getByRole('button',{name:'Castello dei Numeri',exact:true}).click();await page.locator('.level-card.facile').click();
 const draft=(await account()).drafts.matematica;await answerInBrowser(page,draft.questions[0]);await page.getByRole('button',{name:'Avanti →',exact:true}).click();
 const saved=(await account()).drafts.matematica;
 // Isolated short-time fixture represents the last seconds of the daily allowance.
 const budget={...newBudget(Date.now()),remaining:1450};
 await page.evaluate(({k,v})=>localStorage.setItem(k,JSON.stringify(v)),{k:TIME_KEY,v:budget});
 await page.locator('.usage-dialog[open]').waitFor({timeout:9000});
 assert.equal(await page.locator('[data-testid=usage-time]').innerText(),'00:00');
 assert.deepEqual((await account()).drafts.matematica,saved);
 await page.keyboard.press('Escape');assert.equal(await page.locator('.usage-dialog[open]').count(),1);
 assert.equal(await page.locator('.usage-extension-options button').count(),0);
 if(process.env.SCREENSHOT_DIR)await page.screenshot({path:process.env.SCREENSHOT_DIR+'/usage-lock.png'});
 await page.reload();await page.getByRole('button',{name:'ETHAN',exact:true}).click();await page.locator('.usage-dialog[open]').waitFor();assert.equal(await page.locator('[data-testid=usage-time]').innerText(),'00:00');
 const second=await context.newPage();await second.goto(base);await second.getByRole('button',{name:'ETHAN',exact:true}).click();await second.locator('.usage-dialog[open]').waitFor();assert.equal(await second.locator('[data-testid=usage-time]').innerText(),'00:00');await second.close();
 const input=page.getByRole('textbox',{name:'PIN genitori per il tempo'}); // password inputs have no textbox role in some engines
 const field=page.locator('#usage-parent-pin');await field.fill('0000');await page.getByRole('button',{name:'Conferma PIN'}).click();
 assert.match(await page.getByRole('alert').innerText(),/non corretto/);assert.equal(await page.locator('.usage-extension-options button').count(),0);
 await field.fill('8675');await page.getByRole('button',{name:'Conferma PIN'}).click();assert.deepEqual(await page.locator('.usage-extension-options button').allTextContents(),['+5 minuti','+10 minuti','+15 minuti']);
 await page.getByRole('button',{name:'+5 minuti',exact:true}).click();await page.locator('.usage-dialog[open]').waitFor({state:'detached'});const added=(await timer()).remaining;assert.ok(added>295000&&added<=300000);
 await page.getByRole('button',{name:'Castello dei Numeri',exact:true}).click();await page.getByRole('button',{name:'Riprendi la missione →',exact:true}).click();assert.deepEqual((await account()).drafts.matematica,saved);
 // Extend before expiry through the timer, same parent PIN each time.
 await page.locator('.usage-clock').click();assert.equal(await page.locator('.usage-extension-options button').count(),0);
 await field.fill('8675');await page.getByRole('button',{name:'Conferma PIN'}).click();await page.getByRole('button',{name:'+10 minuti',exact:true}).click();assert.ok((await timer()).remaining>885000);
 await page.locator('.usage-clock').click();await field.fill('8675');await page.getByRole('button',{name:'Conferma PIN'}).click();await page.getByRole('button',{name:'+15 minuti',exact:true}).click();assert.ok((await timer()).remaining>1780000);
 assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth+1),false);
 console.log('PASS live timer starts 20:00, ticks, same-day refresh and second-tab lock, PIN wrong rejected, 5/10/15 granted, current draft preserved, phone no overflow.');
}finally{await browser.close()}
