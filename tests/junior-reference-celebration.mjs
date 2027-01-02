import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {makeGame,GAME_LENGTH,familyKeys} from '../src/family-profiles.js';
const base=process.env.TEST_URL||'http://127.0.0.1:4197/';
const key=process.env.TEST_PORTRAIT_KEY;
if(!/^http:\/\/(localhost|127\.0\.0\.1):/.test(base)||!key)throw Error('Local authorized reference fixture only');
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||'/tmp/chromium',headless:true,args:['--no-sandbox']});
try{
 for(const [id,viewport] of [['ryan',{width:1024,height:1366}],['jason',{width:1366,height:1024}],['jason',{width:390,height:844}]]){
  const p=await browser.newPage({viewport,isMobile:true,hasTouch:true});
  const errs=[];p.on('pageerror',e=>errs.push(e.message));
  await p.goto(base+'#portrait='+key);await p.getByRole('button',{name:id.toUpperCase(),exact:true}).click();await p.locator('.junior-helper .junior-reference-character image').waitFor();
  await p.locator('[data-game=colors]').click();
  for(const [i,q] of makeGame(id,'colors',0).entries()){await p.locator('[data-choice]').nth(q.ok).click();await p.getByRole('button',{name:i===GAME_LENGTH-1?'⭐ Conquista la stella!':'Avanti ➜',exact:true}).click();}
  const modal=p.locator('.junior-celebration-dialog[open]');await modal.waitFor();const ref=modal.locator('[data-reference-action='+id+']');await ref.waitFor();
  assert.ok((await ref.locator('image').first().getAttribute('href')).startsWith('blob:'));
  const stage=modal.locator('[data-celebration]');assert.equal(await stage.getAttribute('data-phase'),'action');
  if(id==='ryan')assert.equal(await ref.locator('.ref-taz-vortex').count(),1);else {assert.equal(await ref.locator('.sam-hose').count(),1);assert.equal(await ref.locator('.sam-water-flow').count(),1);}
  await p.waitForTimeout(250);
  await p.screenshot({path:'/tmp/reference-popup-start-'+id+'-'+viewport.width+'.png'});
  await p.waitForTimeout(350);
  await p.screenshot({path:'/tmp/reference-popup-action-'+id+'-'+viewport.width+'.png'});
  await p.waitForFunction(()=>document.querySelector('[data-celebration]')?.dataset.phase==='done');
  await p.waitForTimeout(500);
  assert.ok((await ref.locator('image').first().getAttribute('href')).startsWith('blob:'));
  if(id==='jason'){assert.equal(await ref.locator('.sam-ok-arm').count(),1);assert.equal(await ref.locator('.sam-flame-svg').count(),0);}
  assert.match(await modal.locator('.junior-celebration-call').innerText(),new RegExp(id,'i'));
  await p.screenshot({path:'/tmp/reference-popup-done-'+id+'-'+viewport.width+'.png'});
  await modal.locator('.junior-celebration-dismiss').click();assert.equal(await modal.count(),0);
  assert.equal(await p.evaluate(k=>JSON.parse(localStorage.getItem(k)).attempts.length,familyKeys(id).progress),1);
  assert.deepEqual(errs,[]);await p.close();
 }
 console.log('PASS actual encrypted reference imagery in action + final poses, Taz tornado, Sam water + gesture, three viewports, no page errors, saved progress.');
}finally{await browser.close();}
