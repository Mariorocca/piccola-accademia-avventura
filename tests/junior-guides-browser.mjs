import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {makeGame,GAME_LENGTH,familyKeys} from '../src/family-profiles.js';
const base=process.env.TEST_URL||'http://127.0.0.1:4189/';
if(!/^http:\/\/(localhost|127\.0\.0\.1):/.test(base))throw Error('Local fixture only');
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||'/tmp/chromium',headless:true,args:['--no-sandbox']});
try{
 const p=await browser.newPage({viewport:{width:1024,height:1366},isMobile:true,hasTouch:true});let errors=0;p.on('pageerror',()=>errors++);
 await p.goto(base);
 for(const [id,name] of [['ryan','Taz'],['jason','Sam']]){
  await p.getByRole('button',{name:id.toUpperCase(),exact:true}).click();
  assert.equal(await p.locator('.junior-map img').getAttribute('src'),'/archipelago-'+id+'.webp');
  assert.equal(await p.locator('[data-game]').count(),7);
  await p.getByRole('button',{name:'Aiutami, '+name,exact:true}).click();assert.equal(await p.locator('.junior-helper.helping').count(),1);
  await p.screenshot({path:'/tmp/academy-new-map-'+id+'.png',fullPage:true});
  await p.locator('[data-game=colors]').click();
  await p.getByRole('button',{name:'Aiutami, '+name,exact:true}).click();
  assert.equal(await p.locator('.junior-helper.helping').count(),1);
  await p.waitForFunction(()=>document.querySelector('audio').currentTime>0);
  assert.equal(await p.locator('.little-cue').evaluate(el=>getComputedStyle(el).outlineWidth),'4px');
  await p.screenshot({path:'/tmp/academy-new-guide-'+id+'.png',fullPage:true});
  for(const [i,q] of makeGame(id,'colors',0).entries()){
   await p.locator('[data-choice]').nth(q.ok).click();
   await p.getByRole('button',{name:i===GAME_LENGTH-1?'⭐ Conquista la stella!':'Avanti ➜',exact:true}).click();
  }
  const celebration=p.locator('[data-celebration='+id+']');await celebration.waitFor();assert.equal(await celebration.getAttribute('data-phase'),'action');assert.equal(await p.locator('.junior-celebration-dialog[open]').count(),1);
  if(id==='ryan')assert.equal(await p.locator('.taz-tornado').count(),1);
  else{assert.equal(await p.locator('.sam-hose').count(),1);assert.equal(await p.locator('.sam-water').count(),1);assert.equal(await p.locator('.sam-flame').count(),1);assert.equal(await p.locator('.sam-foam span').count(),5);}
  await p.screenshot({path:'/tmp/academy-new-celebration-'+id+'.png',fullPage:true});
  await p.waitForFunction(()=>document.querySelector('[data-celebration]').dataset.phase==='done');
  if(id==='jason'){assert.equal(await p.locator('.sam-flame').count(),0);assert.equal(await p.locator('.sam-ok-arm').count(),1)}
  await p.screenshot({path:'/tmp/academy-new-done-'+id+'.png',fullPage:true});
  const state=await p.evaluate(k=>JSON.parse(localStorage.getItem(k)),familyKeys(id).progress);assert.equal(state.attempts.length,1);
  await p.locator('.junior-celebration-dismiss').click();await p.getByRole('button',{name:'🏠 Altri giochi'}).click();await p.locator('[data-game=memory]').click();await p.getByRole('button',{name:'Aiutami, '+name,exact:true}).click();assert.equal(await p.locator('.junior-helper.helping').count(),1);
  await p.locator('[data-memory-theme=heroes]').click();await p.getByRole('button',{name:'Aiutami, '+name,exact:true}).click();assert.equal(await p.locator('.junior-helper.helping').count(),1);
  await p.getByRole('button',{name:'Cambia bambino'}).click();
 }
 const phone=await browser.newPage({viewport:{width:320,height:800},isMobile:true,hasTouch:true,reducedMotion:'reduce'});await phone.goto(base);await phone.getByRole('button',{name:'JASON',exact:true}).click();
 assert.equal(await phone.evaluate(()=>document.documentElement.scrollWidth>innerWidth+1),false);
 const boxes=await phone.locator('.junior-island').evaluateAll(els=>els.map(el=>{const {left,right,top,bottom}=el.getBoundingClientRect();return {left,right,top,bottom}}));for(let i=0;i<boxes.length;i++)for(let j=i+1;j<boxes.length;j++){const a=boxes[i],b=boxes[j];assert.ok(a.right<=b.left||b.right<=a.left||a.bottom<=b.top||b.bottom<=a.top,'Island pins overlap');}
 await phone.screenshot({path:'/tmp/academy-new-mobile.png',fullPage:true});await phone.locator('[data-game=colors]').click();
 for(const [i,q] of makeGame('jason','colors',0).entries()){await phone.locator('[data-choice]').nth(q.ok).click();await phone.getByRole('button',{name:i===GAME_LENGTH-1?'⭐ Conquista la stella!':'Avanti ➜',exact:true}).click()}
 assert.equal(await phone.locator('[data-celebration]').getAttribute('data-phase'),'done');assert.equal(await phone.locator('.sam-flame').count(),0);
 assert.equal(await phone.evaluate(()=>document.documentElement.scrollWidth>innerWidth+1),false);
 assert.equal(errors,0);console.log('PASS personalized maps, compact nonoverlapping pins, Taz and Sam help + audio, both automatic celebrations, reduced motion, saved points, mobile and iPad.');
}finally{await browser.close()}
