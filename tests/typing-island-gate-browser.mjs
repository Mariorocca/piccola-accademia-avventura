import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {ISLAND_IDS} from '../src/passport.js';
import {TYPING_LESSONS} from '../src/typing-course.js';
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||'/tmp/chromium',args:['--no-sandbox']});
const base=process.env.TEST_URL||'http://127.0.0.1:4198/';
const key='piccola-accademia-v1',courseKey=key+'-typing-v1';
try{
 const p=await browser.newPage({viewport:{width:1366,height:1024},reducedMotion:'reduce',hasTouch:true,isMobile:true});const errs=[];p.on('pageerror',e=>errs.push(e.message));
 await p.addInitScript(({key,ids})=>{if(!localStorage.getItem(key))localStorage.setItem(key,JSON.stringify({tutorialSeen:true,parentPin:'8675',passportUnlocked:ids,completed:{matematica:{stars:3,best:90}}}))},{key,ids:ISLAND_IDS});
 await p.goto(base);await p.getByRole('button',{name:'ETHAN',exact:true}).click();const marker=p.locator('[data-typing-island]');
 await marker.waitFor();assert.match(await marker.getAttribute('aria-label'),/bloccata/);assert.equal(await p.locator('.map-place:not(.locked)').count(),7);
 await marker.click();assert.match(await p.locator('.guide-dialog').innerText(),/Area genitori/);assert.equal(await p.locator('.typing-panel').count(),0);assert.equal(await p.locator('.arrival-cinematic').count(),0);
 const parent=async()=>{await p.getByRole('button',{name:'🔒 Genitori',exact:true}).click();await p.locator('input[aria-label="PIN genitori"]').fill('8675');await p.getByRole('button',{name:'Entra',exact:true}).click();await p.locator('.typing-parent-setting').waitFor()};
 await p.getByRole('button',{name:'🔒 Genitori',exact:true}).click();await p.locator('input[aria-label="PIN genitori"]').fill('0000');await p.getByRole('button',{name:'Entra',exact:true}).click();assert.equal(await p.locator('.typing-parent-setting').count(),0);
 await p.locator('input[aria-label="PIN genitori"]').fill('8675');await p.getByRole('button',{name:'Entra',exact:true}).click();await p.getByRole('button',{name:'Sblocca Dattilografia',exact:true}).click();assert.equal(await p.evaluate(k=>JSON.parse(localStorage.getItem(k)).typingEnabled,key),true);
 await p.getByRole('button',{name:'← Torna all’arcipelago',exact:true}).click();assert.match(await marker.getAttribute('aria-label'),/Isola della Dattilografia/);
 await marker.click();await p.locator('.typing-panel').waitFor();assert.equal(await p.locator('.typing-lesson-card').count(),12);await p.locator('.typing-lesson-card').first().click();await p.locator('.typing-exercise').waitFor();await p.keyboard.press(TYPING_LESSONS[0].lines[0][0]);assert.equal(await p.locator('.typing-letter-done').count(),1);
 await p.getByRole('button',{name:'← Torna al percorso',exact:true}).click();await p.getByRole('button',{name:'← Torna alle isole',exact:true}).click();await parent();await p.getByRole('button',{name:'Blocca Dattilografia',exact:true}).click();await p.getByRole('button',{name:'← Torna all’arcipelago',exact:true}).click();assert.match(await marker.getAttribute('aria-label'),/bloccata/);await marker.click();assert.equal(await p.locator('.typing-panel').count(),0);
 const saved=await p.evaluate(({key,courseKey})=>({main:JSON.parse(localStorage.getItem(key)),typing:JSON.parse(localStorage.getItem(courseKey))}),{key,courseKey});assert.equal(saved.main.completed.matematica.stars,3);assert.equal(saved.main.passportUnlocked.length,7);assert.equal(saved.main.attempts.length,0);assert.ok(saved.typing.drafts[0].pos===1);
 await p.reload();await p.getByRole('button',{name:'ETHAN',exact:true}).click();assert.match(await marker.getAttribute('aria-label'),/bloccata/);await parent();await p.getByRole('button',{name:'Sblocca Dattilografia',exact:true}).click();await p.getByRole('button',{name:'← Torna all’arcipelago',exact:true}).click();await marker.click();await p.locator('.typing-panel').waitFor();await p.locator('.typing-lesson-card').first().click();assert.equal(await p.locator('.typing-letter-done').count(),1);assert.deepEqual(errs,[]);await p.screenshot({path:'/tmp/typing-integrated-ipad.png',fullPage:true});await p.close();
 console.log('PASS typing island starts locked even with 7 stamps/unlocks, wrong PIN denies, correct enables, physical keyboard, separate storage, relock and restore.');
}finally{await browser.close()}
