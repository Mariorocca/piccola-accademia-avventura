import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {makeGame,GAME_LENGTH,familyKeys} from '../src/family-profiles.js';
import {newBudget} from '../src/usage-time.js';

const base=process.env.TEST_URL||'http://127.0.0.1:4197/';
if(!/^http:\/\/(localhost|127\.0\.0\.1):/.test(base))throw Error('Local fixture only');
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||'/tmp/chromium',headless:true,args:['--no-sandbox']});
try{
 for(const [id,viewport,reducedMotion] of [
  ['ryan',{width:1024,height:1366},'no-preference'],
  ['jason',{width:1366,height:1024},'no-preference'],
  ['jason',{width:390,height:844},'reduce'],
  ['ryan',{width:740,height:400},'no-preference']
 ]){
  const p=await browser.newPage({viewport,isMobile:true,hasTouch:true,reducedMotion});const errors=[];p.on('pageerror',e=>errors.push(e.message));
  await p.goto(base);await p.getByRole('button',{name:id.toUpperCase(),exact:true}).click();await p.locator('[data-game=colors]').click();
  for(const [i,q] of makeGame(id,'colors',0).entries()){
   await p.locator('[data-choice]').nth(q.ok).click();
   await p.getByRole('button',{name:i===GAME_LENGTH-1?'⭐ Conquista la stella!':'Avanti ➜',exact:true}).click();
  }
  const modal=p.locator('.junior-celebration-dialog[open]');await modal.waitFor();
  const bounds=await modal.boundingBox();assert.ok(bounds.x>=0&&bounds.y>=0&&bounds.x+bounds.width<=viewport.width+1&&bounds.y+bounds.height<=viewport.height+1);
  assert.equal(await modal.evaluate(el=>el.matches(':modal')),true);
  const celebration=modal.locator('[data-celebration]');
  assert.equal(await celebration.getAttribute('data-phase'),reducedMotion==='reduce'?'done':'action');
  if(reducedMotion==='no-preference'){
   assert.equal(await modal.locator(id==='ryan'?'.taz-tornado':'.sam-hose').count(),1);
   if(id==='jason'){assert.equal(await modal.locator('.sam-water').count(),1);assert.equal(await modal.locator('.sam-flame').count(),1);}
   await p.screenshot({path:'/tmp/junior-popup-action-'+id+'-'+viewport.width+'.png'});
   await p.waitForFunction(()=>document.querySelector('[data-celebration]')?.dataset.phase==='done');
  }
  assert.equal(await modal.locator('.sam-flame').count(),0);
  if(id==='jason')assert.equal(await modal.locator('.sam-ok-arm').count(),1);
  assert.match(await modal.locator('.junior-celebration-call').innerText(),new RegExp(id,'i'));
  await p.screenshot({path:'/tmp/junior-popup-done-'+id+'-'+viewport.width+'.png'});
  if(viewport.width===1366){await modal.getByRole('button',{name:'Continua l’avventura →'}).click();}
  else if(reducedMotion==='reduce'){await p.keyboard.press('Escape');}
  else if(viewport.width===740){await p.evaluate(({key,budget})=>localStorage.setItem(key,JSON.stringify(budget)),{key:familyKeys(id).time,budget:{...newBudget(Date.now()),remaining:0}});await p.locator('.usage-dialog[open]').waitFor();assert.equal(await modal.count(),0);}
  await modal.waitFor({state:'detached',timeout:7000});assert.deepEqual(errors,[]);
  assert.equal(await p.evaluate(key=>JSON.parse(localStorage.getItem(key)).attempts.length,familyKeys(id).progress),1);
  await p.close();
 }
 console.log('PASS popup Taz tornado / Sam hose + water + OK, iPad portrait/landscape, short screen, reduced motion, timer lock, auto-dismiss, manual dismiss, focus, saved score.');
}finally{await browser.close();}
